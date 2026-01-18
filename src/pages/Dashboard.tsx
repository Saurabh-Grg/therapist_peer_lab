import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { Calendar, Clock, Plus, X, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { Layout } from '@/components/layout/Layout';
import { supabase } from '@/integrations/supabase/client';

interface Appointment {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes: string | null;
  created_at: string;
}

const statusColors = {
  pending: 'bg-warning/10 text-warning border-warning/20',
  confirmed: 'bg-success/10 text-success border-success/20',
  completed: 'bg-muted text-muted-foreground',
  cancelled: 'bg-destructive/10 text-destructive border-destructive/20',
};

export default function Dashboard() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, isLoading: authLoading } = useAuth();

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
      return;
    }
    if (user) fetchAppointments();
  }, [user, authLoading, navigate]);

  const fetchAppointments = async () => {
    const { data, error } = await supabase
      .from('appointments')
      .select('*')
      .order('appointment_date', { ascending: true })
      .order('appointment_time', { ascending: true });

    if (error) {
      toast({ variant: 'destructive', title: 'Error', description: error.message });
    } else {
      setAppointments(data || []);
    }
    setIsLoading(false);
  };

  const cancelAppointment = async (id: string) => {
    const { error } = await supabase.from('appointments').update({ status: 'cancelled' }).eq('id', id);
    if (error) {
      toast({ variant: 'destructive', title: 'Error', description: error.message });
    } else {
      toast({ title: 'Appointment cancelled' });
      fetchAppointments();
    }
  };

  if (authLoading || isLoading) {
    return (
      <Layout>
        <div className="container py-12 flex justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      </Layout>
    );
  }

  const upcomingAppointments = appointments.filter(a => a.status !== 'cancelled' && a.status !== 'completed');
  const pastAppointments = appointments.filter(a => a.status === 'completed' || a.status === 'cancelled');

  return (
    <Layout>
      <div className="container py-12 max-w-4xl">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">My Appointments</h1>
            <p className="text-muted-foreground">Manage your therapy sessions</p>
          </div>
          <Button asChild>
            <Link to="/book"><Plus className="h-4 w-4 mr-2" />Book New</Link>
          </Button>
        </div>

        {upcomingAppointments.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="font-semibold text-foreground mb-2">No upcoming appointments</h3>
              <p className="text-muted-foreground mb-4">Book your first session to get started</p>
              <Button asChild><Link to="/book">Book Appointment</Link></Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4 mb-12">
            <h2 className="text-xl font-semibold">Upcoming</h2>
            {upcomingAppointments.map(apt => (
              <Card key={apt.id}>
                <CardContent className="flex items-center justify-between p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{format(parseISO(apt.appointment_date), 'EEEE, MMMM d, yyyy')}</p>
                      <p className="text-muted-foreground flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {format(parseISO(`2000-01-01T${apt.appointment_time}`), 'h:mm a')}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={statusColors[apt.status]}>{apt.status}</Badge>
                    {apt.status === 'pending' && (
                      <Button variant="ghost" size="icon" onClick={() => cancelAppointment(apt.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {pastAppointments.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-muted-foreground">Past Appointments</h2>
            {pastAppointments.slice(0, 5).map(apt => (
              <Card key={apt.id} className="opacity-60">
                <CardContent className="flex items-center justify-between p-4">
                  <div>
                    <p className="font-medium">{format(parseISO(apt.appointment_date), 'MMM d, yyyy')}</p>
                    <p className="text-sm text-muted-foreground">{format(parseISO(`2000-01-01T${apt.appointment_time}`), 'h:mm a')}</p>
                  </div>
                  <Badge className={statusColors[apt.status]}>{apt.status}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}