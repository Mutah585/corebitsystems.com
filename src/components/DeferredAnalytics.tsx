"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

export default function DeferredAnalytics() {
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const initLoad = () => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => setShouldLoad(true));
      } else {
        setTimeout(() => setShouldLoad(true), 2000);
      }
    };

    if (document.readyState === "complete") {
      initLoad();
    } else {
      window.addEventListener("load", initLoad);
      return () => window.removeEventListener("load", initLoad);
    }
  }, []);

  if (!shouldLoad) return null;

  return (
    <>
      {/* LinkedIn Insight Tag */}
      <Script id="linkedin-insight" strategy="afterInteractive">
        {`
          _linkedin_partner_id = "9773073";
          window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
          window._linkedin_data_partner_ids.push(_linkedin_partner_id);
        `}
      </Script>

      <Script
        src="https://snap.licdn.com/li.lms-analytics/insight.min.js"
        strategy="afterInteractive"
      />
    </>
  );
}
