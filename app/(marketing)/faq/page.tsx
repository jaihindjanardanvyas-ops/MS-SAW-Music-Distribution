import { Badge } from '@/components/ui/badge';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    category: 'Getting Started',
    questions: [
      {
        q: 'How do I create an account?',
        a: 'Click "Get Started" on the homepage, fill in your full name, artist name, email, and password. Your account will be created instantly, and you can start uploading music right away.',
      },
      {
        q: 'Do I need to be a professional artist to join?',
        a: 'No! MS SAW Music Distribution is for everyone — from bedroom producers to established artists. If you make music, you can distribute it with us.',
      },
      {
        q: 'Is there an upfront fee?',
        a: 'No. Creating an account and uploading music is completely free. You keep 100% of your royalties with no hidden fees or commissions.',
      },
    ],
  },
  {
    category: 'Distribution',
    questions: [
      {
        q: 'Which platforms do you distribute to?',
        a: 'We distribute to 150+ streaming platforms including Spotify, Apple Music, YouTube Music, Amazon Music, Tidal, Deezer, TikTok, Instagram, and many more.',
      },
      {
        q: 'How long does distribution take?',
        a: 'Once your track is approved, it typically goes live on streaming platforms within 48 hours. Some platforms may take up to 3-5 business days.',
      },
      {
        q: 'Can I upload both singles and albums?',
        a: 'Yes! You can upload individual singles, EPs, or full albums. Use the "Create Release" page to submit multi-track releases with cover art.',
      },
      {
        q: 'What file formats do you accept?',
        a: 'We accept MP3 and WAV audio files (up to 100MB) and JPG/PNG cover art (up to 10MB, recommended 3000x3000px).',
      },
    ],
  },
  {
    category: 'Royalties & Payments',
    questions: [
      {
        q: 'How much of my royalties do I keep?',
        a: 'You keep 100% of your royalties. We don\'t take any commission from your earnings. What you earn is what you keep.',
      },
      {
        q: 'When do I get paid?',
        a: 'Royalty payments are processed monthly. You can track your earnings in the Revenue dashboard and view payment history in Royalty Reports.',
      },
      {
        q: 'What payment methods are available?',
        a: 'We support bank transfers, PayPal, and Payoneer for royalty payouts. You can configure your preferred method in your account settings.',
      },
    ],
  },
  {
    category: 'Analytics & Tools',
    questions: [
      {
        q: 'Can I see where my listeners are?',
        a: 'Yes! Our Analytics page shows listener demographics by country, platform distribution, stream trends, and top-performing tracks.',
      },
      {
        q: 'Can I edit my tracks after uploading?',
        a: 'Yes, you can edit track details like title, genre, lyrics, and explicit content in the Track Management page at any time.',
      },
      {
        q: 'Do you offer content protection?',
        a: 'Yes, your music is protected with Content ID and copyright management across all major platforms to prevent unauthorized use.',
      },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="py-16 lg:py-24">
      <section className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="outline" className="mb-4 border-primary/30 bg-primary/5 text-primary">
            FAQ
          </Badge>
          <h1 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl">
            Frequently asked <span className="gradient-text">questions</span>
          </h1>
          <p className="mt-6 text-balance text-lg text-muted-foreground">
            Everything you need to know about MS SAW Music Distribution.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-3xl space-y-10">
          {faqs.map((section, i) => (
            <div key={i}>
              <h2 className="mb-4 text-lg font-semibold">{section.category}</h2>
              <Accordion type="single" collapsible className="space-y-2">
                {section.questions.map((faq, j) => (
                  <AccordionItem
                    key={j}
                    value={`item-${i}-${j}`}
                    className="rounded-lg border border-border/40 px-4"
                  >
                    <AccordionTrigger className="text-left text-sm font-medium">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-muted-foreground">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
