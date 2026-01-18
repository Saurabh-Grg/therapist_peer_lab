import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { Calendar, List, Users, Clock, CheckCircle, XCircle, AlertCircle, Eye, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { Layout } from '@/components/layout/Layout';
import { supabase } from '@/integrations/supabase/client';

interface AppointmentWithProfile {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  payment_screenshot_url: string | null;
  notes: string | null;
  admin_notes: string | null;
  created_at: string;
  profiles: { full_name: string; email: string; phone: string | null; location: string | null; profession: string | null } | null;
}

const statusColors = {
  pending: 'bg-warning/10 text-warning',
  confirmed: 'bg-success/10 text-success',
  completed: 'bg-muted text-muted-foreground',
  cancelled: 'bg-destructive/10 text-destructive',
};

export default function Admin() {
  const [appointments, setAppointments] = useState<AppointmentWithProfile[]>([]);
  const [selectedAppointment, setSelectedAppointment] = useState<AppointmentWithProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({ pending: 0, today: 0, total: 0 });
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, isAdmin, isLoading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading) {
      if (!user) { navigate('/auth'); return; }
      if (!isAdmin) { navigate('/dashboard'); toast({ variant: 'destructive', title: 'Access denied' }); return; }
      fetchAppointments();
    }
  }, [user, isAdmin, authLoading, navigate]);

  const fetchAppointments = async () => {
    const { data, error } = await supabase
      .from('appointments')
      .select('*, profiles!appointments_user_id_fkey(full_name, email, phone, location, profession)')
      .order('appointment_date', { ascending: true })
      .order('appointment_time', { ascending: true });

    if (error) {
      toast({ variant: 'destructive', title: 'Error', description: error.message });
    } else {
      const typedData = data as AppointmentWithProfile[];
      setAppointments(typedData);
      const today = format(new Date(), 'yyyy-MM-dd');
      setStats({
        pending: typedData.filter(a => a.status === 'pending').length,
        today: typedData.filter(a => a.appointment_date === today && a.status !== 'cancelled').length,
        total: typedData.filter(a => a.status !== 'cancelled').length,
      });
    }
    setIsLoading(false);
  };

  const updateStatus = async (id: string, status: 'confirmed' | 'completed' | 'cancelled') => {
    const { error } = await supabase.from('appointments').update({ status }).eq('id', id);
    if (error) toast({ variant: 'destructive', title: 'Error', description: error.message });
    else { toast({ title: `Appointment ${status}` }); fetchAppointments(); setSelectedAppointment(null); }
  };

  if (authLoading || isLoading) {
    return <Layout><div className="container py-12 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" /></div></Layout>;
  }

  return (
    <Layout>
      <div className="container py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage appointments and settings</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card><CardContent className="pt-6"><div className="flex items-center gap-4"><AlertCircle className="h-8 w-8 text-warning" /><div><p className="text-2xl font-bold">{stats.pending}</p><p className="text-sm text-muted-foreground">Pending</p></div></div></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="flex items-center gap-4"><Calendar className="h-8 w-8 text-primary" /><div><p className="text-2xl font-bold">{stats.today}</p><p className="text-sm text-muted-foreground">Today</p></div></div></CardContent></Card>
          <Card><CardContent className="pt-6"><div className="flex items-center gap-4"><Users className="h-8 w-8 text-success" /><div><p className="text-2xl font-bold">{stats.total}</p><p className="text-sm text-muted-foreground">Total Active</p></div></div></CardContent></Card>
        </div>

        <Tabs defaultValue="list">
          <TabsList><TabsTrigger value="list"><List className="h-4 w-4 mr-2" />List View</TabsTrigger><TabsTrigger value="calendar"><Calendar className="h-4 w-4 mr-2" />Calendar View</TabsTrigger></TabsList>
          
          <TabsContent value="list" className="mt-6">
            <Card>
              <CardHeader><CardTitle>All Appointments</CardTitle></CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {appointments.map(apt => (
                    <div key={apt.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full gradient-navy flex items-center justify-center text-primary-foreground font-semibold">
                          {apt.profiles?.full_name?.charAt(0) || '?'}
                        </div>
                        <div>
                          <p className="font-medium">{apt.profiles?.full_name || 'Unknown'}</p>
                          <p className="text-sm text-muted-foreground">{format(parseISO(apt.appointment_date), 'MMM d, yyyy')} at {format(parseISO(`2000-01-01T${apt.appointment_time}`), 'h:mm a')}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={statusColors[apt.status]}>{apt.status}</Badge>
                        <Button variant="ghost" size="icon" onClick={() => setSelectedAppointment(apt)}><Eye className="h-4 w-4" /></Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="calendar" className="mt-6">
            <Card><CardContent className="pt-6"><p className="text-center text-muted-foreground py-12">Calendar view - appointments grouped by date</p></CardContent></Card>
          </TabsContent>
        </Tabs>

        <Dialog open={!!selectedAppointment} onOpenChange={() => setSelectedAppointment(null)}>
          <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle>Appointment Details</DialogTitle></DialogHeader>
            {selectedAppointment && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><p className="text-muted-foreground">Name</p><p className="font-medium">{selectedAppointment.profiles?.full_name}</p></div>
                  <div><p className="text-muted-foreground">Email</p><p className="font-medium">{selectedAppointment.profiles?.email}</p></div>
                  <div><p className="text-muted-foreground">Phone</p><p className="font-medium">{selectedAppointment.profiles?.phone || '-'}</p></div>
                  <div><p className="text-muted-foreground">Location</p><p className="font-medium">{selectedAppointment.profiles?.location || '-'}</p></div>
                  <div><p className="text-muted-foreground">Profession</p><p className="font-medium">{selectedAppointment.profiles?.profession || '-'}</p></div>
                  <div><p className="text-muted-foreground">Date/Time</p><p className="font-medium">{format(parseISO(selectedAppointment.appointment_date), 'MMM d, yyyy')} {format(parseISO(`2000-01-01T${selectedAppointment.appointment_time}`), 'h:mm a')}</p></div>
                </div>
                {selectedAppointment.notes && <div><p className="text-muted-foreground text-sm">Notes</p><p>{selectedAppointment.notes}</p></div>}
                {selectedAppointment.payment_screenshot_url && (
                  <div><p className="text-muted-foreground text-sm mb-2">Payment Screenshot</p>
                    <a href={selectedAppointment.payment_screenshot_url} target="_blank" rel="noopener noreferrer" className="text-primary underline">View Screenshot</a>
                  </div>
                )}
                <div className="flex gap-2 pt-4">
                  {selectedAppointment.status === 'pending' && <Button onClick={() => updateStatus(selectedAppointment.id, 'confirmed')} className="flex-1"><CheckCircle className="h-4 w-4 mr-2" />Confirm</Button>}
                  {selectedAppointment.status === 'confirmed' && <Button onClick={() => updateStatus(selectedAppointment.id, 'completed')} className="flex-1">Mark Complete</Button>}
                  {selectedAppointment.status !== 'cancelled' && selectedAppointment.status !== 'completed' && (
                    <Button variant="destructive" onClick={() => updateStatus(selectedAppointment.id, 'cancelled')}><XCircle className="h-4 w-4 mr-2" />Cancel</Button>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}