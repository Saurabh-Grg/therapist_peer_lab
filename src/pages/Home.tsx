import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Heart, Users, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';

const features = [
  {
    icon: Shield,
    title: 'Confidential & Safe',
    description: 'Your privacy is paramount. All sessions are strictly confidential in a safe, judgment-free environment.',
  },
  {
    icon: Heart,
    title: 'Compassionate Care',
    description: 'Warm, empathetic support tailored to your unique needs and personal growth journey.',
  },
  {
    icon: Users,
    title: 'Evidence-Based',
    description: 'Utilizing proven therapeutic approaches including CBT, DBT, and mindfulness techniques.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Convenient appointment times to fit your busy lifestyle, including virtual sessions.',
  },
];

const specializations = [
  'Anxiety & Stress Management',
  'Depression & Mood Disorders',
  'Relationship Issues',
  'Trauma & PTSD',
  'Life Transitions',
  'Self-Esteem & Identity',
];

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-subtle" />
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent text-accent-foreground text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-success mr-2" />
                Now Accepting New Clients
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-foreground">
                Your Journey to{' '}
                <span className="text-primary">Mental Wellness</span>{' '}
                Starts Here
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl">
                Compassionate, evidence-based psychotherapy to help you navigate life's challenges, 
                heal from past experiences, and build a fulfilling future.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-base">
                  <Link to="/book">
                    Book Your Appointment
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-base">
                  <Link to="/about">Learn More About Me</Link>
                </Button>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 rounded-full gradient-navy opacity-20 blur-3xl" />
                </div>
                <div className="absolute inset-8 rounded-xl bg-card shadow-2xl flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto rounded-full gradient-navy flex items-center justify-center mb-6">
                      <span className="text-4xl font-display font-bold text-primary-foreground">M</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">Dr. Sophia Pandey</h3>
                    <p className="text-muted-foreground text-sm">Licensed Psychotherapist</p>
                    <p className="text-muted-foreground text-sm">15+ Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">
              Why Choose MindWell Therapy?
            </h2>
            <p className="text-muted-foreground">
              A holistic approach to mental health that prioritizes your well-being and personal growth.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                Areas of Specialization
              </h2>
              <p className="text-muted-foreground mb-8">
                With over 15 years of experience, I specialize in helping adults overcome 
                a wide range of mental health challenges using proven therapeutic techniques.
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {specializations.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Button asChild variant="outline">
                  <Link to="/services">View All Services</Link>
                </Button>
              </div>
            </div>
            <div className="bg-muted rounded-2xl p-8 lg:p-12">
              <blockquote className="space-y-4">
                <p className="text-lg italic text-foreground">
                  "The goal of therapy is not to change who you are, but to help you become 
                  more fully yourself—to unlock your potential and find peace with your past."
                </p>
                <footer className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full gradient-navy flex items-center justify-center">
                    <span className="text-primary-foreground font-semibold">SM</span>
                  </div>
                  <div>
                    <cite className="not-italic font-semibold text-foreground">Dr. Sophia Pandey</cite>
                    <p className="text-sm text-muted-foreground">Licensed Psychotherapist</p>
                  </div>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-navy">
        <div className="container text-center">
          <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">
            Ready to Take the First Step?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Reaching out is often the hardest part. Let's work together to create 
            positive change in your life. Book your first appointment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="text-base">
              <Link to="/book">
                Book Appointment
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base bg-transparent text-primary-foreground border-primary-foreground/50 hover:bg-primary-foreground/10">
              <Link to="/faq">Have Questions?</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}