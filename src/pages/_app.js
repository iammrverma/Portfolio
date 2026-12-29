import "@/styles/globals.css";

import { AnimatePresence } from "framer-motion";
import { Montserrat } from "next/font/google";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { useRouter } from "next/router";
import { useEffect } from "react";
import Script from "next/script";
import Head from "next/head";


const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-mont",
});

const isProd = process.env.NODE_ENV === "production";
const GA_ID = "G-BCSZBY3J2P";
const CF_BEACON_TOKEN = "82b9a6cc45e84d5ab13e0e86cfa3ba95";

export default function App({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    if (!isProd) return;
    const handleRouteChange = (url) => {
      // gtag loads async; skip if it hasn't arrived yet (or was blocked).
      if (typeof window.gtag !== "function") return;
      window.gtag("config", GA_ID, { page_path: url });
    };
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Raj Verma/iammrverma" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      {isProd && (
        <>
          {/* Google Analytics Script */}
          <Script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          />
          <Script
            id="google-analytics"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_ID}');
          `,
            }}
          />

          {/* Microsoft Clarity Script */}
          <Script
            id="microsoft-clarity"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "ojvbyi3t97");
          `,
            }}
          />

          {/* Cloudflare Web Analytics (tracks route changes on its own) */}
          <Script
            id="cloudflare-web-analytics"
            type="module"
            strategy="afterInteractive"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })}
          />
        </>
      )}

      <main
        className={`${montserrat.variable} dark:bg-dark font-mont bg-light w-full min-h-screen`}
      >
        <NavBar />
        <AnimatePresence mode="wait">
          <Component key={router.asPath} {...pageProps} />
        </AnimatePresence>
        <Footer />
      </main>
    </>
  );
}
