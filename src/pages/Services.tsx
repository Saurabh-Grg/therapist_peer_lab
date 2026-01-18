import { Link } from 'react-router-dom';
import { Brain, Heart, Users, Sparkles, Shield, Clock, ArrowRight, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';

const services = [
  {
    icon: Brain,
    title: 'Anxiety & Stress Management',
    description: 'Learn effective coping strategies to manage anxiety, panic attacks, and chronic stress using CBT and mindfulness techniques.',
    details: ['Generalized Anxiety Disorder', 'Panic Disorder', 'Social Anxiety', 'Stress Management'],
  },
  {
    icon: Heart,
    title: 'Depression Treatment',
    description: 'Compassionate support for overcoming depression, regaining motivation, and rebuilding a fulfilling life.',
    details: ['Major Depression', 'Persistent Depressive Disorder', 'Seasonal Affective Disorder', 'Grief & Loss'],
  },
  {
    icon: Users,
    title: 'Relationship Counseling',
    description: 'Improve communication, resolve conflicts, and build healthier relationships with partners, family, and others.',
    details: ['Couples Therapy', 'Pre-marital Counseling', 'Family Dynamics', 'Interpersonal Skills'],
  },
  {
    icon: Shield,
    title: 'Trauma & PTSD',
    description: 'Specialized trauma therapy using EMDR and evidence-based approaches to process and heal from past experiences.',
    details: ['PTSD Treatment', 'Complex Trauma', 'Childhood Trauma', 'EMDR Therapy'],
  },
  {
    icon: Sparkles,
    title: 'Life Transitions',
    description: 'Navigate major life changes with support and guidance, from career shifts to major life decisions.',
    details: ['Career Transitions', 'Divorce & Separation', 'Empty Nest', 'Retirement Planning'],
  },
  {
    icon: Heart,
    title: 'Self-Esteem & Identity',
    description: 'Build confidence, establish healthy boundaries, and develop a stronger sense of self-worth.',
    details: ['Self-Esteem Building', 'Identity Exploration', 'Boundary Setting', 'Personal Growth'],
  },
];

const approaches = [
  {
    name: 'Cognitive Behavioral Therapy (CBT)',
    description: 'Identifies and changes negative thought patterns and behaviors that contribute to emotional distress.',
  },
  {
    name: 'Dialectical Behavior Therapy (DBT)',
    description: 'Combines CBT with mindfulness to help manage intense emotions and improve relationships.',
  },
  {
    name: 'EMDR Therapy',
    description: 'Eye Movement Desensitization and Reprocessing helps process traumatic memories and reduce their impact.',
  },
  {
    name: 'Mindfulness-Based Therapy',
    description: 'Incorporates meditation and awareness practices to reduce stress and increase present-moment focus.',
  },
];

export default function Services() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-display font-bold text-foreground mb-6">
              Therapy Services
            </h1>
            <p className="text-lg text-muted-foreground">
              Personalized, evidence-based therapy tailored to your unique needs. 
              I offer a range of specialized services to support your mental health journey.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Approaches */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">
              Treatment Approaches
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              I utilize a combination of evidence-based therapeutic approaches, 
              tailoring treatment to meet your specific needs and goals.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {approaches.map((approach, index) => (
              <div key={index} className="bg-card rounded-lg p-6 shadow-md">
                <h3 className="font-semibold text-foreground mb-2">{approach.name}</h3>
                <p className="text-sm text-muted-foreground">{approach.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Session Info */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                Session Information
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="text-center border-0 shadow-lg">
                <CardContent className="pt-6">
                  <Clock className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Session Duration</h3>
                  <p className="text-2xl font-bold text-primary mb-1">60 minutes</p>
                  <p className="text-sm text-muted-foreground">Individual therapy sessions</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-lg">
                <CardContent className="pt-6">
                  <DollarSign className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Session Fee</h3>
                  <p className="text-2xl font-bold text-primary mb-1">$150</p>
                  <p className="text-sm text-muted-foreground">Per session</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-lg">
                <CardContent className="pt-6">
                  <Users className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Session Format</h3>
                  <p className="text-2xl font-bold text-primary mb-1">In-Person</p>
                  <p className="text-sm text-muted-foreground">& Virtual available</p>
                </CardContent>
              </Card>
            </div>
            <div className="mt-8 bg-accent/50 rounded-lg p-6">
              <h3 className="font-semibold text-foreground mb-2">Payment Information</h3>
              <p className="text-muted-foreground text-sm">
                Payment is due at the time of booking. Accepted payment methods include Zelle and PayPal. 
                Please upload a screenshot of your payment confirmation when booking your appointment.
                A 24-hour cancellation policy applies. If you have questions about payment or insurance, 
                please don't hesitate to reach out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-navy">
        <div className="container text-center">
          <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">
            Ready to Start Your Healing Journey?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Take the first step toward positive change. Book your appointment today 
            and let's work together toward your mental wellness goals.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-base">
            <Link to="/book">
              Book Your Appointment
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}