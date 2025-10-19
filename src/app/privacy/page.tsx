import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy — Peace Score',
  description: 'Privacy Policy for the Peace Score application.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
      <Card>
        <CardHeader>
          <CardTitle as="h1" className="font-headline text-3xl">Privacy Policy</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <p>
            Welcome to Peace Score. We are committed to protecting your privacy. This Privacy Policy explains how your information is handled when you use our tool.
          </p>

          <h2 className="text-xl font-semibold text-foreground">1. No Data Collection on Servers</h2>
          <p>
            Peace Score is designed with your privacy in mind. We do not collect, transmit, or store any of your personal data or usage metrics on our servers. All calculations are performed directly on your device.
          </p>

          <h2 className="text-xl font-semibold text-foreground">2. Use of Local Storage</h2>
          <p>
            To enhance your experience, we use your browser's `localStorage` to save your most recent Peace Score result and recommendations. This allows the app to display your previous score when you return. This data remains exclusively on your computer or mobile device and is never sent to us.
          </p>

          <h2 className="text-xl font-semibold text-foreground">3. How to Clear Your Data</h2>
          <p>
            You have full control over your data. You can clear your stored score and recommendations at any time by clicking the "Calculate Again" button on the results screen. This action removes all related data from your browser's `localStorage`.
          </p>

          <h2 className="text-xl font-semibold text-foreground">4. Anonymous Usage</h2>
          <p>
            The use of this tool is completely anonymous. We do not use cookies for tracking, and we do not require you to create an account or provide any personally identifiable information (like your name or email address).
          </p>

          <h2 className="text-xl font-semibold text-foreground">5. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this page.
          </p>

          <h2 className="text-xl font-semibold text-foreground">6. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, you can contact us through the links provided in the footer.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
