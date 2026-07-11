import { Badge } from '@/components/ui/badge';
import { FileText } from 'lucide-react';

const sections = [
  {
    title: '1. Acceptance of Terms',
    content: [
      'By creating an account or using MS SAW Music Distribution, you agree to be bound by these Terms & Conditions.',
      'If you do not agree with any part of these terms, you must not use our services.',
      'We may update these terms from time to time. Continued use of the platform constitutes acceptance of updated terms.',
    ],
  },
  {
    title: '2. Eligibility',
    content: [
      'You must be at least 18 years old or have legal guardian consent to use this platform.',
      'You must have the legal right to distribute the music you upload.',
      'You are responsible for all content uploaded under your account.',
    ],
  },
  {
    title: '3. Artist Obligations',
    content: [
      'You must own or have the rights to distribute all music uploaded to the platform.',
      'You are responsible for ensuring your music does not infringe on any third-party copyrights.',
      'You must provide accurate metadata including track titles, genre, and explicit content labels.',
      'You agree not to upload content that is illegal, defamatory, or violates any laws.',
    ],
  },
  {
    title: '4. Royalties & Payments',
    content: [
      'Artists retain 100% of their royalties. MS SAW Music Distribution does not take any commission.',
      'Royalty payments are processed monthly based on streaming platform reports.',
      'Minimum payout threshold is $50. Amounts below this will be carried forward to the next period.',
      'You are responsible for any applicable taxes on your royalty earnings.',
    ],
  },
  {
    title: '5. Content Guidelines',
    content: [
      'Audio files must be in MP3 or WAV format with a maximum size of 100MB.',
      'Cover art must be in JPG or PNG format with a maximum size of 10MB.',
      'Content must not contain hate speech, violence, or material that promotes illegal activities.',
      'We reserve the right to reject or remove content that violates these guidelines.',
    ],
  },
  {
    title: '6. Intellectual Property',
    content: [
      'You retain all ownership rights to your music and content.',
      'You grant MS SAW Music Distribution a non-exclusive license to distribute your content to streaming platforms.',
      'You grant us the right to use your artist name and cover art for promotional purposes on our platform.',
      'This license is automatically revoked when you remove your content or delete your account.',
    ],
  },
  {
    title: '7. Account Termination',
    content: [
      'You may delete your account at any time. Content will be removed from streaming platforms within 90 days.',
      'We may suspend or terminate accounts that violate these terms or engage in fraudulent activity.',
      'Upon termination, any pending royalty payments will be processed to your registered payment method.',
    ],
  },
  {
    title: '8. Limitation of Liability',
    content: [
      'MS SAW Music Distribution is not liable for any indirect, incidental, or consequential damages.',
      'We are not responsible for the actions of third-party streaming platforms.',
      'Our total liability shall not exceed the total royalties paid to you in the preceding 12 months.',
    ],
  },
  {
    title: '9. Governing Law',
    content: [
      'These terms are governed by the laws of the State of California, USA.',
      'Any disputes will be resolved through binding arbitration in Los Angeles, California.',
    ],
  },
  {
    title: '10. Contact',
    content: [
      'For questions about these Terms & Conditions, contact us at legal@mssawmusic.com.',
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="py-16 lg:py-24">
      <section className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <Badge variant="outline" className="mb-4 border-primary/30 bg-primary/5 text-primary">
              <FileText className="mr-1.5 h-3 w-3" />
              Legal
            </Badge>
            <h1 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl">
              Terms & <span className="gradient-text">Conditions</span>
            </h1>
            <p className="mt-4 text-sm text-muted-foreground">
              Last updated: January 2025
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {sections.map((section, i) => (
              <div key={i}>
                <h2 className="text-lg font-semibold">{section.title}</h2>
                <ul className="mt-3 space-y-2">
                  {section.content.map((item, j) => (
                    <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
