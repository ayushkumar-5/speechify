import { Navbar } from "@/components/Navbar";
import { Sidebar } from "@/components/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { config } from "@/config";

// Terms and Privacy Components for Speechify Pro
// Comprehensive legal boilerplate inspired by CIIE Privacy Policy and Acceptable Use Policy

export default function Terms() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">Terms of Service</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8 text-sm leading-relaxed">
                <p className="font-bold">
                  PLEASE READ THESE TERMS OF SERVICE CAREFULLY. These Terms of Service (“Terms”) constitute a legally binding agreement between you (“User,” “you,” or “your”) and Speechify Pro (“we,” “us,” or “our”), governing your access to and use of the Speechify Pro platform, including any software, applications, APIs, websites, or documentation (collectively, the “Service”). BY ACCESSING OR USING THE SERVICE, YOU ACKNOWLEDGE THAT YOU HAVE READ, UNDERSTOOD, AND AGREE TO BE BOUND BY THESE TERMS, INCLUDING ANY FUTURE MODIFICATIONS. IF YOU DO NOT AGREE, YOU MAY NOT USE THE SERVICE.
                </p>
                <h3 className="font-semibold mt-6 text-xl">1. Eligibility & Account Responsibility</h3>
                <ul className="list-decimal ml-6 space-y-2">
                  <li>You must be at least thirteen (13) years of age to use the Service. If you are under the age of majority in your jurisdiction, you represent and warrant that you have obtained verifiable parental or legal guardian consent to use the Service.</li>
                  <li>You are responsible for maintaining the confidentiality of your account credentials, including usernames and passwords. You agree to accept full responsibility for all activities that occur under your account and to notify us immediately of any unauthorized use or security breach at {config.site.supportEmail}.</li>
                  <li>We reserve the right to suspend, terminate, or restrict access to your account at our sole discretion, without prior notice, for any violation of these Terms, applicable law, or activities that may harm the Service or other users.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">2. Permitted Use & Restrictions</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li>The Service is intended solely for lawful, non-commercial purposes, such as analyzing speech content for personal or internal business use, unless explicitly authorized otherwise in writing by us.</li>
                  <li>You agree not to: (a) reverse engineer, decompile, disassemble, or attempt to derive the source code of the Service; (b) modify, adapt, or create derivative works of the Service; (c) interfere with or disrupt the integrity, performance, or security of the Service; (d) use the Service to transmit malicious code, viruses, or harmful content; or (e) engage in any activity that violates applicable laws or regulations.</li>
                  <li>You shall not upload, transmit, or process content that is defamatory, obscene, pornographic, fraudulent, infringing, or otherwise unlawful. We reserve the right to remove or disable access to any content that violates these Terms or applicable law, at our sole discretion.</li>
                  <li>You may not use the Service for automated or high-volume data scraping, crawling, or other activities that may overburden our systems, unless expressly permitted in writing.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">3. Data Handling & Non-Retention</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li><strong>Uploads:</strong> All audio and video files uploaded to the Service are processed in-memory or via ephemeral compute environments. No original media is stored on our servers beyond the duration required to generate analysis results.</li>
                  <li><strong>Deletion:</strong> Upon completion of analysis, all source media files are programmatically and permanently deleted from our systems. Transcripts and analysis data are retained only if you explicitly choose to save them within your account.</li>
                  <li><strong>No Sharing:</strong> We do not share your uploaded media, transcripts, or analysis data with third parties, except as required by law (e.g., pursuant to a court order, subpoena, or legal process) or to enforce these Terms.</li>
                  <li><strong>Data Anonymization:</strong> Any data used for improving the Service is anonymized and aggregated to ensure your privacy.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">4. Intellectual Property Rights</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li><strong>Our Rights:</strong> The Service, including all software, source code, algorithms, machine learning models, interfaces, and documentation, is the exclusive property of Speechify Pro and its licensors. All rights are protected by copyright, trademark, patent, and other intellectual property laws worldwide.</li>
                  <li><strong>Your Content:</strong> You retain all ownership rights to the content you upload and the resulting transcripts or analyses. By using the Service, you grant us a limited, non-exclusive, worldwide, royalty-free, sublicensable license to process, store, and display your content solely for the purpose of providing, operating, and improving the Service.</li>
                  <li><strong>Feedback:</strong> Any suggestions, feedback, or ideas you provide about the Service are non-confidential and may be used by us without compensation or attribution to you.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">5. Disclaimers & Limitations of Liability</h3>
                <p>
                  THE SERVICE IS PROVIDED ON AN “AS IS” AND “AS AVAILABLE” BASIS, WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, OR NON-INFRINGEMENT. WE DO NOT GUARANTEE THAT THE SERVICE WILL BE UNINTERRUPTED, ERROR-FREE, SECURE, OR FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.
                </p>
                <p>
                  TO THE MAXIMUM EXTENT PERMITTED BY LAW, SPEECHIFY PRO, ITS AFFILIATES, OFFICERS, DIRECTORS, EMPLOYEES, AGENTS, OR LICENSORS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, USE, OR GOODWILL, ARISING OUT OF OR RELATING TO THESE TERMS OR YOUR USE OF THE SERVICE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. OUR AGGREGATE LIABILITY UNDER THESE TERMS SHALL NOT EXCEED THE GREATER OF $100 OR THE AMOUNT PAID BY YOU FOR THE SERVICE IN THE PRECEDING SIX (6) MONTHS.
                </p>
                <h3 className="font-semibold mt-6 text-xl">6. Indemnification</h3>
                <p>
                  You agree to indemnify, defend, and hold harmless Speechify Pro, its affiliates, officers, directors, employees, and agents from any claims, liabilities, damages, losses, or expenses (including reasonable attorneys’ fees) arising out of or related to: (a) your use of the Service; (b) your violation of these Terms; (c) your uploaded content; or (d) your violation of any third-party rights, including intellectual property or privacy rights.
                </p>
                <h3 className="font-semibold mt-6 text-xl">7. Modifications & Termination</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li>We reserve the right to modify, suspend, or discontinue the Service, or any part thereof, at any time, with or without notice, and without liability to you.</li>
                  <li>We may update these Terms periodically by posting the revised Terms on our website with a new “Effective Date.” Your continued use of the Service after such changes constitutes your acceptance of the updated Terms.</li>
                  <li>Upon termination of your account or the Service, these Terms will cease, except for provisions that by their nature should survive, including but not limited to intellectual property, disclaimers, limitations of liability, and governing law.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">8. Governing Law & Dispute Resolution</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li><strong>Governing Law:</strong> These Terms shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to its conflict of law principles.</li>
                  <li><strong>Dispute Resolution:</strong> Any disputes arising out of or relating to these Terms or the Service shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association (AAA). The arbitration shall take place in San Francisco, California, and be conducted in English. You waive any right to participate in a class action lawsuit or class-wide arbitration.</li>
                  <li><strong>Jurisdiction:</strong> For any disputes not subject to arbitration, you agree to submit to the exclusive jurisdiction of the state and federal courts located in San Francisco, California.</li>
                </ul>
                <h3 className="font-semibold mt-6 text-xl">9. Miscellaneous</h3>
                <ul className="list-disc ml-6 space-y-2">
                  <li><strong>Severability:</strong> If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.</li>
                  <li><strong>Entire Agreement:</strong> These Terms, together with our Privacy Policy, constitute the entire agreement between you and Speechify Pro regarding the Service and supersede all prior agreements or understandings.</li>
                  <li><strong>Assignment:</strong> You may not assign or transfer your rights or obligations under these Terms without our prior written consent. We may assign these Terms at our discretion.</li>
                  <li><strong>Contact:</strong> For questions about these Terms, contact us at {config.site.supportEmail}.</li>
                </ul>
                <p className="text-muted-foreground text-xs mt-8">
                  These Terms of Service are effective as of July 16, 2025. Your continued access or use of the Service signifies your acceptance of these Terms in their entirety.
                </p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}