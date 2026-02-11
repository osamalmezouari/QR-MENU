"use client";

import { Navbar } from "~/components/Navbar/Navbar";
import { Footer } from "~/pageComponents/LandingPage/molecules/Footer";
import { useTranslation } from "react-i18next";

export default function PrivacyPolicyPage() {
  const { t } = useTranslation();

  return (
    <div className="bg-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-16 pt-24">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">
          {t("legal.privacy.title")}
        </h1>
        <p className="mb-4 text-sm text-gray-600">
          {t("legal.general.lastUpdated")}
        </p>

        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              {t("legal.privacy.intro.title")}
            </h2>
            <p>{t("legal.privacy.intro.content")}</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              {t("legal.privacy.sections.infoCollect.title")}
            </h2>
            <h3 className="mb-2 text-xl font-medium text-gray-800">
              2.1 Personal Information
            </h3>
            <p className="mb-4">
              {t("legal.privacy.sections.infoCollect.content")}
            </p>
            <ul className="mb-4 ml-6 list-disc space-y-2">
              <li>
                Name and contact information (email address, phone number)
              </li>
              <li>Restaurant business information</li>
              <li>Account credentials (username and password)</li>
              <li>Payment information (processed securely by Paddle)</li>
              <li>Menu content, photos, and pricing information</li>
            </ul>

            <h3 className="mb-2 text-xl font-medium text-gray-800">
              2.2 Automatically Collected Information
            </h3>
            <ul className="mb-4 ml-6 list-disc space-y-2">
              <li>
                Device information (IP address, browser type, operating system)
              </li>
              <li>Usage data (pages visited, time spent, actions taken)</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              3. How We Use Your Information
            </h2>
            <p className="mb-4">We use your information to:</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Provide, maintain, and improve our services</li>
              <li>
                Process your transactions through our payment processor, Paddle
              </li>
              <li>Send you technical notices, updates, and support messages</li>
              <li>Respond to your comments and questions</li>
              <li>Analyze usage patterns and optimize user experience</li>
              <li>
                Detect, prevent, and address technical issues or fraudulent
                activity
              </li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              4. Payment Processing
            </h2>
            <p>
              All payment transactions are processed by Paddle.com Market
              Limited ("Paddle"), our authorized payment processor. We do not
              store your complete credit card information. Paddle processes and
              stores your payment information in compliance with PCI-DSS
              requirements. Please review Paddle's Privacy Policy at{" "}
              <a
                href="https://www.paddle.com/legal/privacy"
                className="text-blue-600 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                https://www.paddle.com/legal/privacy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              5. Data Sharing and Disclosure
            </h2>
            <p className="mb-4">We may share your information with:</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Service Providers:</strong> Third-party vendors who
                perform services on our behalf (e.g., Paddle for payment
                processing, AWS for hosting)
              </li>
              <li>
                <strong>Legal Requirements:</strong> When required by law or to
                protect our rights
              </li>
              <li>
                <strong>Business Transfers:</strong> In connection with a
                merger, sale, or acquisition
              </li>
            </ul>
            <p className="mt-4">
              We do not sell your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              6. Data Retention
            </h2>
            <p>
              We retain your personal information for as long as necessary to
              provide our services and comply with legal obligations. When you
              close your account, we will delete or anonymize your personal data
              within 90 days, except where we are required to retain it for
              legal, tax, or regulatory purposes.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              7. Your Rights (GDPR)
            </h2>
            <p className="mb-4">
              If you are a resident of the European Economic Area (EEA), you
              have the following rights:
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                <strong>Access:</strong> Request a copy of your personal data
              </li>
              <li>
                <strong>Correction:</strong> Request correction of inaccurate
                data
              </li>
              <li>
                <strong>Deletion:</strong> Request deletion of your data
              </li>
              <li>
                <strong>Portability:</strong> Request transfer of your data to
                another service
              </li>
              <li>
                <strong>Objection:</strong> Object to processing of your data
              </li>
              <li>
                <strong>Restriction:</strong> Request restriction of processing
              </li>
            </ul>
            <p className="mt-4">
              To exercise these rights, please contact us at{" "}
              <a
                href="mailto:privacy@restoriaqr.com"
                className="text-blue-600 hover:underline"
              >
                privacy@restoriaqr.com
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              8. Security
            </h2>
            <p>
              We implement appropriate technical and organizational measures to
              protect your personal information. However, no method of
              transmission over the Internet or electronic storage is 100%
              secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              9. Cookies
            </h2>
            <p>
              We use cookies and similar tracking technologies to track activity
              on our service and hold certain information. You can instruct your
              browser to refuse all cookies or to indicate when a cookie is
              being sent. However, if you do not accept cookies, you may not be
              able to use some parts of our service.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              10. Children's Privacy
            </h2>
            <p>
              Our service is not intended for individuals under the age of 18.
              We do not knowingly collect personal information from children
              under 18. If you become aware that a child has provided us with
              personal information, please contact us.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              11. International Data Transfers
            </h2>
            <p>
              Your information may be transferred to and maintained on servers
              located outside of your country. We ensure that adequate
              safeguards are in place to protect your data in accordance with
              this Privacy Policy and applicable laws.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              12. Changes to This Privacy Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will
              notify you of any changes by posting the new Privacy Policy on
              this page and updating the "Last Updated" date.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              13. Contact Us
            </h2>
            <p className="mb-2">
              If you have any questions about this Privacy Policy, please
              contact us:
            </p>
            <ul className="ml-6 list-none space-y-1">
              <li>
                Email:{" "}
                <a
                  href="mailto:privacy@restoriaqr.com"
                  className="text-blue-600 hover:underline"
                >
                  privacy@restoriaqr.com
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
