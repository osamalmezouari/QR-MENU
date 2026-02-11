import { TailwindIndicator } from "~/components/TailwindIndicator";
import { detectLanguage, useServerTranslation } from "~/i18n";
import { Providers } from "~/providers";
import "~/styles/globals.css";
import { cn } from "~/utils/cn";
import { Fraunces, Urbanist } from "next/font/google";
import { Toaster } from "~/components/ui/toaster";
import { TRPCReactProvider } from "~/trpc/react";
import { headers } from "next/headers";
import { getServerUser } from "~/utils/auth";
import { AuthProvider } from "~/providers/AuthProvider/AuthProvider";
import { PaddleProvider } from "~/providers/PaddleProvider";
import { type Metadata } from "next";

// Fraunces - Elegant serif font for headings
const fraunces = Fraunces({
  weight: ["400", "500", "600", "700", "900"],
  subsets: ["latin"],
  variable: "--font-fraunces",
});

// Urbanist - Clean sans-serif font for body text
const urbanist = Urbanist({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-urbanist",
});

export async function generateMetadata() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { t } = await useServerTranslation();

  return {
    title: t("globalMetadata.title"),
    description: t("globalMetadata.title"),
    keywords: (t("globalMetadata.keywords") as string).split(","),
    category: "restaurant menu builder",
    metadataBase: new URL("https://www.restoriaqr.com/"),
    openGraph: {
      type: "website",
      locale: t("globalMetadata.openGraph.locale"),
      title: t("globalMetadata.openGraph.title"),
      url: "https://www.restoriaqr.com/",
      description: t("globalMetadata.openGraph.description"),
      siteName: t("globalMetadata.openGraph.siteName"),
    },
    robots: {
      follow: true,
      index: true,
    },
    twitter: {
      card: "summary_large_image",
      title: t("globalMetadata.twitter.title"),
      description: t("globalMetadata.twitter.description"),
      site: "@restoriaqr",
    },
  } satisfies Metadata;
}

async function RootLayout({ children }: { children: React.ReactNode }) {
  const initialLanguage = detectLanguage(); // Detect on server, pass to client

  // Determine text direction based on language
  const isRTL = initialLanguage === "ar";
  const textDirection = isRTL ? "rtl" : "ltr";

  const user = await getServerUser();

  return (
    <>
      <html lang={initialLanguage} dir={textDirection}>
        <head />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <body
          className={cn(
            "min-h-screen bg-background antialiased",
            `${fraunces.variable} ${urbanist.variable} ${urbanist.className}`,
          )}
        >
          <TRPCReactProvider headers={headers()}>
            <AuthProvider {...user}>
              <PaddleProvider>
                <Providers initialLanugage={initialLanguage}>
                  <div className="flex min-h-screen flex-col gap-6">
                    {children}
                    <TailwindIndicator />
                  </div>
                  <Toaster />
                </Providers>
              </PaddleProvider>
            </AuthProvider>
          </TRPCReactProvider>
        </body>
      </html>
    </>
  );
}

export default RootLayout;
