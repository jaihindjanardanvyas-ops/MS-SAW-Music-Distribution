import { Badge } from '@/components/ui/badge';
import { Shield } from 'lucide-react';

const sections = [
  {
    title: '1. Information We Collect',
    content: [
      'Account Information: When you create an account, we collect your name, email address, artist name, and profile information you choose to provide.',
      'Music Content: We collect the audio files, cover art, metadata, and other content you upload to the platform for distribution.',
      'Usage Data: We collect information about how you use our platform, including login times, features used, and interactions with the service.',
      'Analytics Data: We gather streaming data, listener demographics, and revenue information to provide you with insights and reports.',
    ],
  },
  {
    title: '2. How We Use Your Information',
    content: [
      'To provide and maintain the music distribution service and deliver your music to streaming platforms.',
      'To process royalty payments and provide you with revenue reports and analytics.',
      'To communicate with you about your account, releases, and important platform updates.',
      'To improve our services, develop new features, and ensure platform security.',
    ],
  },
  {
    title: '3. Information Sharing',
    content: [
      'Streaming Platforms: We share your music and necessary metadata with streaming platforms to facilitate distribution.',
      'Payment Processors: We share payment information with our payment partners to process your royalty payouts.',
      'Legal Compliance: We may disclose information when required by law or to protect our rights and the safety of others.',
    ],
  },
  {
    title: '4. Data Security',
    content: [
      'We use industry-standard encryption to protect your data in transit and at rest.',
      'Access to your personal information is restricted to authorized personnel only.',
      'We conduct regular security audits and vulnerability assessments.',
      'In the event of a data breach, we will notify affected users within 72 hours.',
    ],
  },
  {
    title: '5. Your Rights',
    content: [
      'Access: You can request a copy of your personal data at any time.',
      'Correction: You can update your profile information or correct inaccurate data.',
      'Deletion: You can request deletion of your account and associated data.',
      'Export: You can export your music, analytics data, and revenue reports.',
      'Opt-out: You can opt out of promotional communications at any time.',
    ],
  },
  {
    title: '6. Data Retention',
    content: [
      'We retain your account information for as long as your account is active.',
      'Music content is retained while your account is active and for 90 days after deletion to allow for removal from streaming platforms.',
      'Revenue and royalty records are retained for 7 years for tax and legal compliance.',
    ],
  },
  {
    title: '7. Cookies & Tracking',
    content: [
      'We use essential cookies to maintain your login session and ensure platform functionality.',
      'Analytics cookies help us understand how users interact with our platform.',
      'You can manage cookie preferences in your browser settings.',
    ],
  },
  {
    title: '8. Contact Us',
    content: [
      'If you have questions about this Privacy Policy or your personal data, please contact us at privacy@mssawmusic.com.',
      'Our Data Protection Officer can be reached at dpo@mssawmusic.com for privacy-related inquiries.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="py-16 lg:py-24">
      <section className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <Badge variant="outline" className="mb-4 border-primary/30 bg-primary/5 text-primary">
              <Shield className="mr-1.5 h-3 w-3" />
              Privacy Policy
            </Badge>
            <h1 className="text-balance text-4xl font-bold tracking-tight lg:text-5xl">
              Your <span className="gradient-text">privacy</span> matters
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
