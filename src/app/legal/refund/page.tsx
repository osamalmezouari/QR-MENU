"use client";

import { Navbar } from "~/components/Navbar/Navbar";
import { Footer } from "~/pageComponents/LandingPage/molecules/Footer";
import { useTranslation } from "react-i18next";

export default function RefundPolicyPage() {
  const { t } = useTranslation();

  return (
    <div className="bg-white">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-16 pt-24">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">
          {t("legal.refund.title")}
        </h1>
        <p className="mb-4 text-sm text-gray-600">
          {t("legal.general.lastUpdated")}
        </p>

        <div className="space-y-8 text-gray-700">
          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              {t("legal.refund.intro.title")}
            </h2>
            <p>{t("legal.refund.intro.content")}</p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              2. Free Trial Period
            </h2>
            <p className="mb-4">
              We offer a <strong>7-day free trial</strong> for the Starter plan.
              During this period:
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>You will not be charged any fees</li>
              <li>
                You have full access to the features included in your selected
                plan
              </li>
              <li>You may cancel at any time without incurring charges</li>
              <li>
                If you do not cancel before the trial ends, you will be
                automatically charged for your subscription
              </li>
            </ul>
            <p className="mt-4">
              We encourage you to fully explore the Service during your free
              trial to ensure it meets your needs.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              3. Refund Eligibility
            </h2>
            <h3 className="mb-2 text-xl font-medium text-gray-800">
              3.1 14-Day Money-Back Guarantee
            </h3>
            <p className="mb-4">
              For first-time subscribers, we offer a{" "}
              <strong>14-day money-back guarantee</strong> from the date of your
              first payment (after the free trial). If you are not satisfied
              with the Service, you may request a full refund within 14 days of
              being charged.
            </p>

            <h3 className="mb-2 text-xl font-medium text-gray-800">
              3.2 Conditions for Refunds
            </h3>
            <p className="mb-4">
              Refunds are granted under the following conditions:
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Request is made within 14 days of the initial charge</li>
              <li>This is your first subscription with Restoria QR</li>
              <li>
                The account has not been used to violate our Terms & Conditions
              </li>
              <li>No fraudulent or abusive activity has been detected</li>
            </ul>

            <h3 className="mb-2 text-xl font-medium text-gray-800">
              3.3 Non-Refundable Situations
            </h3>
            <p className="mb-4">
              Refunds are <strong>NOT</strong> available in the following cases:
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>Requests made after 14 days from the initial charge</li>
              <li>
                Renewal payments (monthly or annual subscription renewals)
              </li>
              <li>Partial month refunds (we do not prorate subscriptions)</li>
              <li>Account termination due to Terms of Service violations</li>
              <li>Change of mind after the 14-day period</li>
              <li>Failure to cancel before a renewal date</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              4. How to Request a Refund
            </h2>
            <p className="mb-4">
              To request a refund, please follow these steps:
            </p>
            <ol className="ml-6 list-decimal space-y-2">
              <li>
                Contact our support team at{" "}
                <a
                  href="mailto:support@restoriaqr.com"
                  className="text-blue-600 hover:underline"
                >
                  support@restoriaqr.com
                </a>
              </li>
              <li>
                Include your account email address and transaction ID (if
                available)
              </li>
              <li>
                Provide a brief explanation of why you're requesting a refund
              </li>
              <li>
                Our team will review your request within 2-3 business days
              </li>
            </ol>
            <p className="mt-4">
              Alternatively, refunds can also be requested directly through
              Paddle by contacting their support at{" "}
              <a
                href="mailto:support@paddle.com"
                className="text-blue-600 hover:underline"
              >
                support@paddle.com
              </a>{" "}
              or through your Paddle receipt.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              5. Refund Processing
            </h2>
            <p className="mb-4">Once your refund is approved:</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                Refunds are processed through Paddle within 5-10 business days
              </li>
              <li>
                The refund will be credited to your original payment method
              </li>
              <li>
                It may take an additional 5-10 business days for the refund to
                appear on your statement, depending on your bank
              </li>
              <li>
                You will receive a confirmation email once the refund has been
                processed
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              6. Subscription Cancellation
            </h2>
            <p className="mb-4">
              You may cancel your subscription at any time by:
            </p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                Logging into your account and navigating to "Subscription
                Settings"
              </li>
              <li>Clicking "Cancel Subscription"</li>
              <li>Contacting our support team for assistance</li>
            </ul>
            <p className="mt-4">
              <strong>Important:</strong> Cancelling your subscription stops
              future charges but does not automatically issue a refund. You will
              retain access to the Service until the end of your current billing
              period.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              7. Annual Subscriptions
            </h2>
            <p className="mb-4">For annual subscriptions:</p>
            <ul className="ml-6 list-disc space-y-2">
              <li>
                The 14-day money-back guarantee applies to the initial purchase
                only
              </li>
              <li>
                No refunds are provided after the 14-day period, even if you
                cancel mid-year
              </li>
              <li>
                Upon cancellation, you will retain access until the end of your
                paid annual term
              </li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              8. Billing Disputes
            </h2>
            <p>
              If you believe you have been incorrectly charged, please contact
              us immediately at{" "}
              <a
                href="mailto:billing@restoriaqr.com"
                className="text-blue-600 hover:underline"
              >
                billing@restoriaqr.com
              </a>
              . We will investigate all billing disputes promptly and work with
              Paddle to resolve any errors.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              9. Chargebacks
            </h2>
            <p>
              We strongly encourage you to contact us before initiating a
              chargeback with your bank. Chargebacks may result in immediate
              account suspension. If you have a legitimate concern, we are
              committed to resolving it fairly and promptly.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              10. Changes to This Policy
            </h2>
            <p>
              We reserve the right to modify this Refund Policy at any time.
              Changes will be posted on this page with an updated "Last Updated"
              date. Your continued use of the Service constitutes acceptance of
              the updated policy.
            </p>
          </section>

          <section>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">
              11. Contact Us
            </h2>
            <p className="mb-2">
              If you have questions about our Refund Policy, please contact us:
            </p>
            <ul className="ml-6 list-none space-y-1">
              <li>
                Email:{" "}
                <a
                  href="mailto:support@restoriaqr.com"
                  className="text-blue-600 hover:underline"
                >
                  support@restoriaqr.com
                </a>
              </li>
              <li>
                Billing Inquiries:{" "}
                <a
                  href="mailto:billing@restoriaqr.com"
                  className="text-blue-600 hover:underline"
                >
                  billing@restoriaqr.com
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
