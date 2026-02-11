"use client";

import { Navbar } from "~/components/Navbar/Navbar";
import { Footer } from "~/pageComponents/LandingPage/molecules/Footer";
import { useTranslation } from "react-i18next";

export default function TermsPage() {
  const { t } = useTranslation();

  return (
    <div className="bg-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-16 pt-24">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">
          {t("legal.terms.title")}
        </h1>
        <p className="mb-4 text-sm text-gray-600">
          {t("legal.general.lastUpdated")}
        </p>

        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              {t("legal.terms.intro.title")}
            </h2>
            <p>{t("legal.terms.intro.content")}</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              2. Description of Service
            </h2>
            <p>
              Restoria QR provides a cloud-based digital menu management system
              for restaurants. The Service allows you to create, manage, and
              display digital menus accessible via QR codes. Features include
              multi-language support, real-time updates, and analytics.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              3. Account Registration
            </h2>
            <p className="mb-4">To use the Service, you must:</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Be at least 18 years of age</li>
              <li>
                Have the authority to bind your restaurant business to these
                Terms
              </li>
            </ul>
            <p className="mt-4">
              You are responsible for all activities that occur under your
              account.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              4. Subscription and Payments
            </h2>
            <h3 className="mb-2 text-xl font-medium text-gray-800">
              4.1 Pricing
            </h3>
            <p className="mb-4">
              Our subscription plans and pricing are displayed on our website.
              All prices are in USD and exclude applicable taxes unless
              otherwise stated.
            </p>

            <h3 className="mb-2 text-xl font-medium text-gray-800">
              4.2 Payment Processing
            </h3>
            <p className="mb-4">
              All payments are processed by Paddle.com Market Limited
              ("Paddle"), our Merchant of Record. By subscribing, you agree to
              Paddle's terms available at{" "}
              <a
                href="https://www.paddle.com/legal/terms"
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://www.paddle.com/legal/terms
              </a>
              . Paddle will appear on your credit card statement.
            </p>

            <h3 className="mb-2 text-xl font-medium text-gray-800">
              4.3 Free Trial
            </h3>
            <p className="mb-4">
              We offer a 7-day free trial for the Starter plan. You will not be
              charged during the trial period. If you do not cancel before the
              trial ends, you will be automatically charged for your selected
              subscription.
            </p>

            <h3 className="mb-2 text-xl font-medium text-gray-800">
              4.4 Billing Cycle
            </h3>
            <p className="mb-4">
              Subscriptions are billed monthly or annually based on your
              selection. Payments are automatically charged on the renewal date
              unless you cancel before then.
            </p>

            <h3 className="mb-2 text-xl font-medium text-gray-800">
              4.5 Taxes
            </h3>
            <p className="mb-4">
              All prices are exclusive of taxes. You are responsible for all
              applicable taxes (VAT, sales tax, etc.). Paddle will calculate and
              collect applicable taxes based on your location.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              5. Cancellation and Refunds
            </h2>
            <p className="mb-4">
              You may cancel your subscription at any time. Please refer to our
              Refund Policy for details on refunds and cancellations.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              6. User Content and Data
            </h2>
            <h3 className="mb-2 text-xl font-medium text-gray-800">
              6.1 Your Content
            </h3>
            <p className="mb-4">
              You retain all rights to the content you upload to Restoria QR
              (menu items, images, descriptions). By uploading content, you
              grant us a license to use, store, and display your content solely
              for the purpose of providing the Service.
            </p>

            <h3 className="mb-2 text-xl font-medium text-gray-800">
              6.2 Content Restrictions
            </h3>
            <p className="mb-4">You agree not to upload content that:</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Infringes on intellectual property rights</li>
              <li>Contains harmful, offensive, or illegal material</li>
              <li>Violates any applicable laws or regulations</li>
              <li>Contains viruses or malicious code</li>
            </ul>

            <h3 className="mb-2 text-xl font-medium text-gray-800">
              6.3 Data Backup
            </h3>
            <p>
              While we maintain regular backups, you are responsible for
              maintaining your own backup copies of your content.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              7. Acceptable Use
            </h2>
            <p className="mb-4">You agree not to:</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Use the Service for any illegal purpose</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with or disrupt the Service</li>
              <li>Use the Service to transmit spam or malware</li>
              <li>Resell or redistribute the Service without authorization</li>
              <li>Reverse engineer or decompile any part of the Service</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              8. Intellectual Property
            </h2>
            <p>
              The Service, including its original content, features, and
              functionality, is owned by Restoria QR and is protected by
              international copyright, trademark, and other intellectual
              property laws. You may not copy, modify, distribute, or create
              derivative works without our express written permission.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              9. Service Availability
            </h2>
            <p>
              We strive to provide 99.9% uptime but do not guarantee
              uninterrupted access. The Service may be temporarily unavailable
              for maintenance, updates, or due to circumstances beyond our
              control. We are not liable for any damages resulting from service
              interruptions.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              10. Termination
            </h2>
            <p className="mb-4">
              We may terminate or suspend your account immediately, without
              prior notice, if you:
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Breach these Terms</li>
              <li>Fail to pay subscription fees</li>
              <li>Engage in fraudulent or illegal activity</li>
            </ul>
            <p className="mt-4">
              Upon termination, your right to use the Service will immediately
              cease. We may delete your data after account termination.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              11. Disclaimer of Warranties
            </h2>
            <p>
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT
              WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT
              NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR
              A PARTICULAR PURPOSE, OR NON-INFRINGEMENT. WE DO NOT WARRANT THAT
              THE SERVICE WILL BE ERROR-FREE OR UNINTERRUPTED.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              12. Limitation of Liability
            </h2>
            <p>
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, Restoria QR SHALL NOT BE
              LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR
              PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER
              INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE,
              GOODWILL, OR OTHER INTANGIBLE LOSSES RESULTING FROM YOUR USE OF
              THE SERVICE.
            </p>
            <p className="mt-4">
              OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE
              12 MONTHS PRECEDING THE CLAIM.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              13. Indemnification
            </h2>
            <p>
              You agree to indemnify and hold harmless Restoria QR, its
              affiliates, and their respective officers, directors, employees,
              and agents from any claims, damages, losses, liabilities, and
              expenses (including legal fees) arising from your use of the
              Service or violation of these Terms.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              14. Changes to Terms
            </h2>
            <p>
              We reserve the right to modify these Terms at any time. We will
              notify you of significant changes via email or through the
              Service. Your continued use of the Service after such
              modifications constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              15. Governing Law
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with
              the laws of the jurisdiction in which Restoria QR operates,
              without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              16. Dispute Resolution
            </h2>
            <p>
              Any disputes arising from these Terms or the Service shall be
              resolved through binding arbitration, except where prohibited by
              law. You waive your right to participate in class action lawsuits.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              17. Contact Information
            </h2>
            <p className="mb-2">
              For questions about these Terms, please contact us:
            </p>
            <ul className="ml-6 list-none space-y-1">
              <li>
                Email:{" "}
                <a
                  href="mailto:legal@restoriaqr.com"
                  className="text-blue-600 hover:underline"
                >
                  legal@restoriaqr.com
                </a>
              </li>
              <li>
                Support:{" "}
                <a
                  href="mailto:support@restoriaqr.com"
                  className="text-blue-600 hover:underline"
                >
                  support@restoriaqr.com
                </a>
              </li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
