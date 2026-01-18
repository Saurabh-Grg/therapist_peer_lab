import { Link } from 'react-router-dom';
import { BookOpen, Phone, ExternalLink, Heart, Brain, Shield, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layout } from '@/components/layout/Layout';

const crisisResources = [
  {
    name: 'National Suicide Prevention Lifeline',
    phone: '988',
    description: '24/7, free and confidential support for people in distress.',
  },
  {
    name: 'Crisis Text Line',
    phone: 'Text HOME to 741741',
    description: 'Free, 24/7 support via text message.',
  },
  {
    name: 'SAMHSA National Helpline',
    phone: '1-800-662-4357',
    description: '24/7 treatment referral and information service.',
  },
];

const articles = [
  {
    icon: Brain,
    title: 'Understanding Anxiety',
    description: 'Learn about the different types of anxiety disorders and healthy coping strategies.',
    topics: ['Symptoms recognition', 'Breathing techniques', 'Cognitive strategies', 'When to seek help'],
  },
  {
    icon: Heart,
    title: 'Managing Depression',
    description: 'Practical tips for managing depression symptoms in daily life.',
    topics: ['Self-care routines', 'Social connection', 'Activity scheduling', 'Thought journaling'],
  },
  {
    icon: Shield,
    title: 'Building Resilience',
    description: 'Develop mental strength to cope with life\'s challenges.',
    topics: ['Stress management', 'Positive thinking', 'Problem-solving', 'Self-compassion'],
  },
];

const externalResources = [
  {
    name: 'National Alliance on Mental Illness (NAMI)',
    url: 'https://www.nami.org',
    description: 'Education, support groups, and advocacy for mental health.',
  },
  {
    name: 'Mental Health America',
    url: 'https://www.mhanational.org',
    description: 'Screening tools, information, and community resources.',
  },
  {
    name: 'Psychology Today',
    url: 'https://www.psychologytoday.com',
    description: 'Articles, therapist finder, and mental health information.',
  },
  {
    name: 'Anxiety and Depression Association of America',
    url: 'https://adaa.org',
    description: 'Resources specifically for anxiety and depression.',
  },
];

const selfCareTips = [
  'Practice deep breathing for 5 minutes daily',
  'Maintain a consistent sleep schedule',
  'Move your body—even a short walk helps',
  'Limit news and social media consumption',
  'Connect with supportive people regularly',
  'Write down three things you\'re grateful for',
  'Set boundaries around work and personal time',
  'Take breaks throughout the day',
];

export default function Resources() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto rounded-full gradient-navy flex items-center justify-center mb-6">
              <BookOpen className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-6">
              Mental Health Resources
            </h1>
            <p className="text-lg text-muted-foreground">
              Helpful resources, articles, and crisis information to support your mental health journey—
              whether or not you're currently in therapy.
            </p>
          </div>
        </div>
      </section>

      {/* Crisis Resources */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-8 mb-12">
              <div className="flex items-center gap-3 mb-4">
                <Phone className="h-6 w-6 text-destructive" />
                <h2 className="text-2xl font-display font-semibold text-foreground">
                  Crisis Resources
                </h2>
              </div>
              <p className="text-muted-foreground mb-6">
                If you or someone you know is in crisis or experiencing thoughts of suicide, 
                please reach out to one of these resources immediately.
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                {crisisResources.map((resource, index) => (
                  <div key={index} className="bg-card rounded-lg p-4 shadow-sm">
                    <h3 className="font-semibold text-foreground text-sm mb-1">{resource.name}</h3>
                    <p className="text-primary font-bold mb-2">{resource.phone}</p>
                    <p className="text-xs text-muted-foreground">{resource.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Articles */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">
              Understanding Mental Health
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Educational resources to help you understand common mental health challenges 
              and learn practical coping strategies.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {articles.map((article, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg gradient-navy flex items-center justify-center mb-4">
                    <article.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{article.title}</CardTitle>
                  <CardDescription>{article.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {article.topics.map((topic, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Self-Care Tips */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                Daily Self-Care Tips
              </h2>
              <p className="text-muted-foreground">
                Small daily practices can make a big difference in your mental well-being.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {selfCareTips.map((tip, index) => (
                <div key={index} className="flex items-center gap-3 bg-card rounded-lg p-4 shadow-sm">
                  <Heart className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-foreground">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* External Resources */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                Helpful Organizations
              </h2>
              <p className="text-muted-foreground">
                Trusted organizations providing mental health education, support, and resources.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              {externalResources.map((resource, index) => (
                <a
                  key={index}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-card rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {resource.name}
                    </h3>
                    <ExternalLink className="h-4 w-4 text-muted-foreground shrink-0" />
                  </div>
                  <p className="text-sm text-muted-foreground">{resource.description}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-navy">
        <div className="container text-center">
          <h2 className="text-3xl font-display font-bold text-primary-foreground mb-4">
            Ready to Take the Next Step?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Resources are helpful, but nothing replaces working with a professional. 
            Book an appointment to start your personalized healing journey.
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