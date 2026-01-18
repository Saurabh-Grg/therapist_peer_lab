import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format, addDays, startOfDay, isBefore, isAfter, parseISO } from 'date-fns';
import { Calendar, Clock, Upload, Loader2, CheckCircle } from 'lucide-react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { Layout } from '@/components/layout/Layout';
import { supabase } from '@/integrations/supabase/client';

const bookingSchema = z.object({
  phone: z.string().min(10, 'Please enter a valid phone number').max(20),
  location: z.string().min(2, 'Please enter your location').max(200),
  profession: z.string().min(2, 'Please enter your profession').max(100),
  notes: z.string().max(500).optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

interface WorkingHours {
  day_of_week: number;
  start_time: string;
  end_time: string;
  is_available: boolean;
}

export default function Book() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [workingHours, setWorkingHours] = useState<WorkingHours[]>([]);
  const [blockedDates, setBlockedDates] = useState<string[]>([]);
  const [bookedSlots, setBookedSlots] = useState<{ date: string; time: string }[]>([]);
  const [sessionDuration, setSessionDuration] = useState(60);
  const [paymentFile, setPaymentFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { phone: '', location: '', profession: '', notes: '' },
  });

  useEffect(() => {
    if (!user) {
      navigate('/auth');
      return;
    }
    fetchData();
  }, [user, navigate]);

  const fetchData = async () => {
    const [hoursRes, blockedRes, settingsRes, appointmentsRes] = await Promise.all([
      supabase.from('working_hours').select('*'),
      supabase.from('blocked_dates').select('blocked_date'),
      supabase.from('session_settings').select('*').limit(1).maybeSingle(),
      supabase.from('appointments').select('appointment_date, appointment_time').neq('status', 'cancelled'),
    ]);

    if (hoursRes.data) setWorkingHours(hoursRes.data);
    if (blockedRes.data) setBlockedDates(blockedRes.data.map(d => d.blocked_date));
    if (settingsRes.data) setSessionDuration(settingsRes.data.session_duration_minutes);
    if (appointmentsRes.data) {
      setBookedSlots(appointmentsRes.data.map(a => ({ date: a.appointment_date, time: a.appointment_time })));
    }
  };

  const getAvailableSlots = (date: Date) => {
    const dayOfWeek = date.getDay();
    const hours = workingHours.find(h => h.day_of_week === dayOfWeek);
    if (!hours || !hours.is_available) return [];

    const slots: string[] = [];
    const [startH, startM] = hours.start_time.split(':').map(Number);
    const [endH, endM] = hours.end_time.split(':').map(Number);
    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;
    const dateStr = format(date, 'yyyy-MM-dd');

    for (let m = startMinutes; m + sessionDuration <= endMinutes; m += sessionDuration) {
      const h = Math.floor(m / 60);
      const min = m % 60;
      const timeStr = `${h.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}:00`;
      const isBooked = bookedSlots.some(s => s.date === dateStr && s.time === timeStr);
      if (!isBooked) slots.push(timeStr);
    }
    return slots;
  };

  const isDateDisabled = (date: Date) => {
    if (isBefore(date, startOfDay(new Date()))) return true;
    if (isAfter(date, addDays(new Date(), 60))) return true;
    if (blockedDates.includes(format(date, 'yyyy-MM-dd'))) return true;
    const dayOfWeek = date.getDay();
    const hours = workingHours.find(h => h.day_of_week === dayOfWeek);
    return !hours?.is_available;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.size <= 5 * 1024 * 1024) setPaymentFile(file);
    else toast({ variant: 'destructive', title: 'File too large', description: 'Max 5MB allowed.' });
  };

  const handleSubmit = async (data: BookingFormData) => {
    if (!selectedDate || !selectedTime || !paymentFile || !user) return;
    setIsLoading(true);

    try {
      const fileExt = paymentFile.name.split('.').pop();
      const filePath = `${user.id}/${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from('payment-screenshots').upload(filePath, paymentFile);
      if (uploadError) throw uploadError;

      const { data: urlData } = supabase.storage.from('payment-screenshots').getPublicUrl(filePath);

      await supabase.from('profiles').update({
        phone: data.phone,
        location: data.location,
        profession: data.profession,
      }).eq('user_id', user.id);

      const { error: appointmentError } = await supabase.from('appointments').insert({
        user_id: user.id,
        appointment_date: format(selectedDate, 'yyyy-MM-dd'),
        appointment_time: selectedTime,
        payment_screenshot_url: urlData.publicUrl,
        notes: data.notes || null,
      });

      if (appointmentError) throw appointmentError;

      toast({ title: 'Booking submitted!', description: 'Your appointment is pending confirmation.' });
      navigate('/dashboard');
    } catch (err: any) {
      toast({ variant: 'destructive', title: 'Error', description: err.message });
    } finally {
      setIsLoading(false);
    }
  };

  const availableSlots = selectedDate ? getAvailableSlots(selectedDate) : [];

  if (!user) return null;

  return (
    <Layout>
      <div className="container py-12 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">Book Your Appointment</h1>
          <p className="text-muted-foreground">Select a date and time that works for you</p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-4">
            {[1, 2, 3].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= s ? 'gradient-navy text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                  {step > s ? <CheckCircle className="h-4 w-4" /> : s}
                </div>
                {s < 3 && <div className={`w-12 h-0.5 ${step > s ? 'bg-primary' : 'bg-muted'}`} />}
              </div>
            ))}
          </div>
        </div>

        {step === 1 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Calendar className="h-5 w-5" /> Select Date & Time</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-6">
              <CalendarComponent mode="single" selected={selectedDate} onSelect={(d) => { setSelectedDate(d); setSelectedTime(null); }} disabled={isDateDisabled} className="rounded-md border" />
              <div>
                <h3 className="font-medium mb-4">Available Times</h3>
                {selectedDate ? (
                  availableSlots.length > 0 ? (
                    <div className="grid grid-cols-2 gap-2">
                      {availableSlots.map(slot => (
                        <Button key={slot} variant={selectedTime === slot ? 'default' : 'outline'} onClick={() => setSelectedTime(slot)} className="justify-start">
                          <Clock className="h-4 w-4 mr-2" />
                          {format(parseISO(`2000-01-01T${slot}`), 'h:mm a')}
                        </Button>
                      ))}
                    </div>
                  ) : <p className="text-muted-foreground">No available slots</p>
                ) : <p className="text-muted-foreground">Select a date to see times</p>}
              </div>
            </CardContent>
            <div className="p-6 pt-0">
              <Button onClick={() => setStep(2)} disabled={!selectedDate || !selectedTime} className="w-full">Continue</Button>
            </div>
          </Card>
        )}

        {step === 2 && (
          <Card>
            <CardHeader>
              <CardTitle>Your Information</CardTitle>
              <CardDescription>Please provide your details</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(() => setStep(3))} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input placeholder="(555) 123-4567" {...form.register('phone')} />
                    {form.formState.errors.phone && <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label>Profession</Label>
                    <Input placeholder="Your profession" {...form.register('profession')} />
                    {form.formState.errors.profession && <p className="text-sm text-destructive">{form.formState.errors.profession.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Input placeholder="City, State" {...form.register('location')} />
                  {form.formState.errors.location && <p className="text-sm text-destructive">{form.formState.errors.location.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label>Notes (Optional)</Label>
                  <Textarea placeholder="Anything you'd like me to know..." {...form.register('notes')} />
                </div>
                <div className="flex gap-4">
                  <Button type="button" variant="outline" onClick={() => setStep(1)}>Back</Button>
                  <Button type="submit" className="flex-1">Continue to Payment</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {step === 3 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Upload className="h-5 w-5" /> Payment Confirmation</CardTitle>
              <CardDescription>Upload your payment screenshot (Zelle or PayPal)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground mb-2">Appointment: {selectedDate && format(selectedDate, 'MMMM d, yyyy')} at {selectedTime && format(parseISO(`2000-01-01T${selectedTime}`), 'h:mm a')}</p>
                <p className="font-semibold text-foreground">Session Fee: $150</p>
              </div>
              <div className="space-y-4">
                <div className="border-2 border-dashed rounded-lg p-6 text-center">
                  <Input type="file" accept="image/*" onChange={handleFileChange} className="hidden" id="payment-upload" />
                  <label htmlFor="payment-upload" className="cursor-pointer">
                    {paymentFile ? (
                      <div className="flex items-center justify-center gap-2 text-success"><CheckCircle className="h-5 w-5" />{paymentFile.name}</div>
                    ) : (
                      <div><Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" /><p className="text-muted-foreground">Click to upload screenshot</p></div>
                    )}
                  </label>
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                  <Button onClick={form.handleSubmit(handleSubmit)} disabled={!paymentFile || isLoading} className="flex-1">
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Submit Booking
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}