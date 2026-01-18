import { Link } from 'react-router-dom';
import { GraduationCap, Award, Building2, Heart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';

const credentials = [
  'Ph.D. in Clinical Psychology - Columbia University',
  'Licensed Clinical Psychologist - New York State',
  'Certified Cognitive Behavioral Therapist (CBT)',
  'EMDR Certified Therapist',
  'Dialectical Behavior Therapy (DBT) Trained',
];

const affiliations = [
  'American Psychological Association (APA)',
  'New York State Psychological Association',
  'Association for Behavioral and Cognitive Therapies',
  'International Society for Traumatic Stress Studies',
];

const timeline = [
  {
    year: '2008',
    title: 'Columbia University',
    description: 'Completed Ph.D. in Clinical Psychology with a focus on anxiety disorders and trauma.',
  },
  {
    year: '2009-2012',
    title: 'Mount Sinai Hospital',
    description: 'Post-doctoral fellowship specializing in PTSD and complex trauma treatment.',
  },
  {
    year: '2012-2018',
    title: 'Private Practice Associate',
    description: 'Worked alongside senior clinicians, developing expertise in mood disorders and relationship therapy.',
  },
  {
    year: '2018-Present',
    title: 'MindWell Therapy',
    description: 'Founded independent practice dedicated to providing accessible, compassionate mental health care.',
  },
];

export default function About() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h1 className="text-4xl font-display font-bold text-foreground mb-6">
                About Dr. Sophia Pandey
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                As a licensed psychotherapist with over 15 years of experience, I am deeply committed 
                to helping individuals navigate life's challenges and discover their inner strength.
              </p>
              <p className="text-muted-foreground mb-6">
                My approach combines warmth and empathy with evidence-based techniques, creating a 
                safe space where healing and growth can flourish. I believe that everyone deserves 
                access to quality mental health care, and I strive to make therapy a collaborative, 
                empowering experience.
              </p>
              <p className="text-muted-foreground">
                Whether you're dealing with anxiety, depression, relationship issues, or life 
                transitions, I'm here to support you on your journey toward wellness and 
                self-discovery.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-primary/10 to-accent overflow-hidden">
                <div className="h-full flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full gradient-navy flex items-center justify-center">
                    <span className="text-6xl font-display font-bold text-primary-foreground">SM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Education & Credentials */}
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center">
                    <GraduationCap className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h2 className="text-xl font-display font-semibold">Education & Credentials</h2>
                </div>
                <ul className="space-y-3">
                  {credentials.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Award className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Professional Affiliations */}
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h2 className="text-xl font-display font-semibold">Professional Affiliations</h2>
                </div>
                <ul className="space-y-3">
                  {affiliations.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Heart className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Therapy Philosophy */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold text-foreground mb-6">
              My Therapeutic Philosophy
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              I believe therapy is a collaborative journey. My role is not to give you answers, 
              but to help you discover them within yourself. Together, we'll explore your thoughts, 
              feelings, and behaviors in a safe, non-judgmental space.
            </p>
            <p className="text-muted-foreground mb-6">
              I integrate various evidence-based approaches—including Cognitive Behavioral Therapy (CBT), 
              Dialectical Behavior Therapy (DBT), EMDR, and mindfulness techniques—tailoring treatment 
              to your unique needs and goals.
            </p>
            <p className="text-muted-foreground">
              Change is possible. Healing is possible. And you don't have to do it alone.
            </p>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="py-20">
        <div className="container">
          <h2 className="text-3xl font-display font-bold text-foreground text-center mb-12">
            Professional Journey
          </h2>
          <div className="max-w-2xl mx-auto">
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full gradient-navy flex items-center justify-center text-primary-foreground font-semibold text-sm">
                      {item.year.slice(-2)}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-border mt-2" />
                    )}
                  </div>
                  <div className="pb-8">
                    <p className="text-sm text-primary font-medium mb-1">{item.year}</p>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-navy">
        <div className="container text-center">
          <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">
            Let's Begin Your Journey
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            I'd be honored to be part of your healing journey. Reach out today to schedule 
            your first appointment.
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