
import { Navbar } from "../components/Navbar";
import { Sidebar } from "../components/Sidebar";
import { Card, CardHeader, CardTitle, CardContent } from "../components/ui/card";
import { config } from "@/config";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">Privacy Policy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 text-sm leading-relaxed">
                <p>
                  At Speechify Pro, we are committed to protecting your privacy. This Privacy Policy (“Policy”) explains how we collect, use, disclose, and safeguard your information when you use our Service, including our website, applications, APIs, and related services (collectively, the “Service”). PLEASE READ THIS POLICY CAREFULLY. By using the Service, you consent to the practices described herein. If you do not agree with this Policy, you must not use the Service.
                </p>
                <h3 className="font-semibold mt-6 text-xl">1. Information We Collect</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li><strong>Personal Data:</strong> When you register for an account, contact support, or interact with the Service, we may collect personal information such as your name, email address, billing information (if applicable), and any optional profile details you provide.</li>
                  <li><strong>Content You Upload:</strong> Audio and video files you upload for transcription or analysis are processed transiently in-memory or via ephemeral compute environments. These files are not stored on our servers beyond the duration of the analysis session.</li>
                  <li><strong>Usage Data:</strong> We automatically collect information about your interaction with the Service, including IP address, browser type, device identifiers, operating system, pages visited, features used, and timestamps.</li>
                  <li><strong>Cookies and Tracking Technologies:</strong> We use cookies, web beacons, and similar technologies to enhance your experience, analyze usage patterns, and deliver personalized content. You may disable cookies through your browser settings, but this may limit certain functionalities of the Service.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">2. How We Use Your Information</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li>To provide, operate, and maintain the Service, including processing your uploaded content for transcription and analysis.</li>
                  <li>To improve the Service, including enhancing the accuracy of our transcription algorithms and developing new features based on anonymized and aggregated data.</li>
                  <li>To communicate with you regarding account updates, technical notices, security alerts, and promotional offers (you may opt out of promotional communications).</li>
                  <li>To comply with legal obligations, respond to lawful requests, and protect our rights, property, or safety, or that of our users or the public.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">3. Data Retention & Deletion</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li><strong>Uploaded Media:</strong> All audio and video files are deleted immediately after analysis is complete. No copies of your raw media are retained on our servers.</li>
                  <li><strong>Transcripts and Analyses:</strong> Transcripts and analysis results are stored only if you explicitly save them in your account. You may delete these at any time through your account settings.</li>
                  <li><strong>Personal Data:</strong> We retain personal data only for as long as necessary to fulfill the purposes outlined in this Policy or as required by law. Upon your request, we will delete your personal data within 30 days, subject to any legal retention obligations.</li>
                  <li><strong>Anonymized Data:</strong> We may retain and use anonymized, aggregated data for research, analytics, and service improvement purposes indefinitely.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">4. Third-Party Services & Disclosure</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li>We may engage third-party service providers (e.g., cloud hosting, analytics, or AI processing APIs like OpenRouter LLM) to support the Service. Only anonymized transcripts or aggregated data are shared with such providers, and no raw audio or video files are transmitted.</li>
                  <li>We do not sell, rent, or lease your personal information to third parties for marketing purposes. We may disclose your information: (a) to comply with legal obligations (e.g., court orders, subpoenas); (b) to enforce our Terms or protect our rights; or (c) with your explicit consent.</li>
                  <li>Some third-party services may use cookies or tracking technologies. Please review their privacy policies for details.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">5. Security Measures</h3>
                <p>
                  We implement industry-standard administrative, technical, and physical safeguards, including encryption, access controls, and secure data deletion protocols, to protect your information. However, no system is completely secure, and we cannot guarantee absolute security. You acknowledge that you provide information at your own risk and that we are not liable for unauthorized access beyond our reasonable control.
                </p>
                <h3 className="font-semibold mt-6 text-xl">6. Your Rights & Choices</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li><strong>Access and Correction:</strong> You may access, review, or correct your personal data by logging into your account or contacting us at {config.site.supportEmail}.</li>
                  <li><strong>Deletion:</strong> You may request deletion of your personal data, and we will comply within 30 days, subject to legal obligations.</li>
                  <li><strong>Opt-Out:</strong> You may opt out of promotional emails by following unsubscribe instructions in our communications or contacting us directly.</li>
                  <li><strong>Regional Rights:</strong> If you are located in jurisdictions with specific privacy laws (e.g., GDPR, CCPA, or similar regulations), you may have additional rights, such as data portability or the right to object to processing. Contact us to exercise these rights.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">7. International Data Transfers</h3>
                <p>
                  The Service is operated from the United States. If you are located outside the United States, your information may be transferred to, stored, and processed in the United States or other countries where our service providers operate. We ensure that such transfers comply with applicable data protection laws, including the use of Standard Contractual Clauses or other approved mechanisms for cross-border data transfers.
                </p>
                <h3 className="font-semibold mt-6 text-xl">8. Children’s Privacy</h3>
                <p>
                  We do not knowingly collect personal information from children without verifiable parental consent. If we learn that we have collected such information, we will delete it promptly. Contact us at {config.site.supportEmail} if you believe we have inadvertently collected information from a child under 13.
                </p>
                <h3 className="font-semibold mt-6 text-xl">9. Changes to This Policy</h3>
                <p>
                  We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. We will post the updated Policy on our website with a new “Effective Date.” Your continued use of the Service after such changes constitutes your acceptance of the revised Policy.
                </p>
                <h3 className="font-semibold mt-6 text-xl">10. Contact Us</h3>
                <p>
                  For questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us at: <br />
                  Email: {config.site.supportEmail} <br />
                  Address: {config.site.name}, 1234 Privacy Lane, San Francisco, CA 94105, USA
                </p>
                <p className="text-muted-foreground text-xs mt-8">
                  This Privacy Policy is effective as of July 16, 2025.
                </p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}