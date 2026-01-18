import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Layout } from '@/components/layout/Layout';

const faqs = [
  {
    category: 'Getting Started',
    questions: [
      {
        q: 'What should I expect in my first session?',
        a: 'Your first session is an opportunity for us to get to know each other. We\'ll discuss what brings you to therapy, your history, and your goals. This helps me understand your unique situation and develop a personalized treatment plan. It\'s completely normal to feel nervous—most people do!',
      },
      {
        q: 'How do I book an appointment?',
        a: 'You can book an appointment through our website by clicking the "Book Appointment" button. You\'ll need to create an account, select an available time slot, and complete the booking form with your information and payment.',
      },
      {
        q: 'How long are therapy sessions?',
        a: 'Individual therapy sessions are 60 minutes long. This gives us enough time to explore issues in depth while keeping the session manageable.',
      },
      {
        q: 'How often should I attend therapy?',
        a: 'Most clients start with weekly sessions. As you progress, we may adjust the frequency to biweekly or monthly. The right schedule depends on your individual needs and goals.',
      },
    ],
  },
  {
    category: 'Payment & Booking',
    questions: [
      {
        q: 'How much does a session cost?',
        a: 'Individual therapy sessions are $150 per session. Payment is due at the time of booking.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept payment via Zelle and PayPal. When booking, you\'ll need to upload a screenshot of your payment confirmation.',
      },
      {
        q: 'What is your cancellation policy?',
        a: 'We require 24 hours notice for cancellations or rescheduling. Late cancellations or no-shows may be subject to a fee. Life happens, so please communicate with us as early as possible if you need to change your appointment.',
      },
      {
        q: 'Do you accept insurance?',
        a: 'Currently, I am an out-of-network provider. However, I can provide a superbill that you can submit to your insurance company for potential reimbursement. Please check with your insurance about out-of-network mental health benefits.',
      },
    ],
  },
  {
    category: 'About Therapy',
    questions: [
      {
        q: 'Is therapy confidential?',
        a: 'Yes, confidentiality is a cornerstone of therapy. What you share stays between us, with few legal exceptions (such as imminent danger to yourself or others). We\'ll discuss the limits of confidentiality in detail during your first session.',
      },
      {
        q: 'How do I know if therapy is working?',
        a: 'Progress in therapy looks different for everyone. Some signs include: feeling heard and understood, developing new coping strategies, noticing changes in your thoughts or behaviors, and making progress toward your goals. We\'ll regularly check in about how you\'re feeling about our work together.',
      },
      {
        q: 'What therapeutic approaches do you use?',
        a: 'I integrate several evidence-based approaches including Cognitive Behavioral Therapy (CBT), Dialectical Behavior Therapy (DBT), EMDR for trauma, and mindfulness techniques. Treatment is tailored to your specific needs.',
      },
      {
        q: 'Can I do therapy virtually?',
        a: 'Yes! I offer both in-person and virtual (telehealth) sessions. Virtual sessions are conducted through a secure, HIPAA-compliant platform. Many clients find virtual sessions convenient and just as effective as in-person sessions.',
      },
    ],
  },
  {
    category: 'Concerns & Hesitations',
    questions: [
      {
        q: 'What if I\'ve never been to therapy before?',
        a: 'That\'s completely okay! Many of my clients are first-timers. There\'s no "right" way to do therapy. My job is to create a safe, welcoming space where you can share at your own pace. We\'ll work together to make the experience comfortable for you.',
      },
      {
        q: 'What if I don\'t know what to talk about?',
        a: 'Don\'t worry! I\'ll guide our conversations with questions and prompts. It\'s also okay to sit in silence—sometimes that\'s part of the process. There\'s no pressure to have everything figured out before you come in.',
      },
      {
        q: 'What if therapy makes me feel worse initially?',
        a: 'It\'s normal to feel a range of emotions during therapy, including some discomfort as we work through difficult topics. This is often a sign of growth. We\'ll always work at a pace that feels manageable, and I\'ll provide coping strategies to help you through.',
      },
    ],
  },
];

export default function FAQ() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto rounded-full gradient-navy flex items-center justify-center mb-6">
              <HelpCircle className="h-8 w-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-muted-foreground">
              Have questions about therapy? You're not alone. Here are answers to the most 
              common questions I receive from clients.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Sections */}
      <section className="py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-12">
            {faqs.map((section, sectionIndex) => (
              <div key={sectionIndex}>
                <h2 className="text-2xl font-display font-semibold text-foreground mb-6">
                  {section.category}
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {section.questions.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`${sectionIndex}-${index}`}
                      className="bg-card rounded-lg border shadow-sm px-6"
                    >
                      <AccordionTrigger className="text-left font-medium py-4 hover:no-underline">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold text-foreground mb-4">
              Still Have Questions?
            </h2>
            <p className="text-muted-foreground mb-8">
              I understand that starting therapy can bring up many questions. 
              Feel free to reach out—I'm happy to answer any questions you might have.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link to="/book">
                  Book a Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="mailto:contact@mindwelltherapy.com">
                  Email Me
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}