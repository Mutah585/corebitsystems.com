// app/services/[slug]/[item]/page.tsx
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SectionWrapper from "@/components/layout/SectionWrapper";
import {
  getServiceItem,
  ServiceSlug,
  ServiceItemKey,
  serviceItemsData,
} from "@/lib/services";

interface PageProps {
  params: Promise<{ slug: string; item: string }>; // ← Promise!
}

/* ---------- type guards ---------- */
function isServiceSlug(v: string): v is ServiceSlug {
  return ["web-development", "it-integrations", "support-maintenance", "mobile-apps", "packages"].includes(v);
}

function isServiceItemKey(v: string): v is ServiceItemKey {
  return [
    "landing-1-page",
    "corporate-site-up-to-5-pages",
    "online-store",
    "crm-integration",
    "api-integration",
    "process-automation",
    "site-technical-support",
    "hosting-administration",
    "sla-support-priority",
    "mvp-app",
    "corporate-app",
    "ecommerce-service-app",
    "custom-solution",
    "start",
    "business",
    "enterprise",
    "mobile",
  ].includes(v);
}

/* ---------- generateStaticParams ---------- */
export async function generateStaticParams() {
  const paths: { slug: string; item: string }[] = [];

  Object.entries(serviceItemsData).forEach(([slug, items]) => {
    Object.keys(items).forEach((item) => {
      paths.push({ slug, item });
    });
  });

  return paths;
}

/* ---------- metadata ---------- */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, item } = await params; // ← AWAIT!

  if (!isServiceSlug(slug) || !isServiceItemKey(item)) {
    return { title: "Service Not Found - Corebit Systems" };
  }

  const data = getServiceItem(slug, item);
  if (!data) {
    return { title: "Service Not Found - Corebit Systems" };
  }

  return {
    title: `${data.title} - Corebit Systems`,
    description: data.description,
  };
}

/* ---------- page component ---------- */
export default async function ServiceItemPage({ params }: PageProps) {
  const { slug, item } = await params; // ← AWAIT!

  if (!isServiceSlug(slug) || !isServiceItemKey(item)) {
    notFound();
  }

  const data = getServiceItem(slug, item);
  if (!data) {
    notFound();
  }

  return (
    <main className="text-[#ededed] min-h-screen pt-16 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/70 to-[#1a1a1a]/70 -z-10" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionWrapper parallax>
          <h1 className="text-3xl font-extrabold text-white mb-4">{data.title}</h1>

          <p className="text-lg text-[#cccccc] mb-6">{data.description}</p>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
            <p className="text-xl font-bold text-[#00C2C2]">Price: {data.price}</p>
          </div>

          {data.benefits?.length ? (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-white mb-3">Why it matters</h2>
              <ul className="list-disc list-inside text-[#cccccc] space-y-1">
                {data.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          ) : null}

          {data.deliverables?.length ? (
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-white mb-3">What you get</h2>
              <ul className="list-disc list-inside text-[#cccccc] space-y-1">
                {data.deliverables.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </SectionWrapper>
      </div>
    </main>
  );
}