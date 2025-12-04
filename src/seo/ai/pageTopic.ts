// src/seo/ai/pageTopic.ts
export function detectPageTopic(text: string): string {
  const t = text.toLowerCase();

  if (t.includes("crm")) return "Интеллектуальные CRM-решения";
  if (t.includes("mobile")) return "Современные мобильные приложения";
  if (t.includes("web")) return "Премиальная web-разработка";
  if (t.includes("ecommerce")) return "E-commerce платформы";
  if (t.includes("ai")) return "AI-решения для вашего бизнеса";

  return "Цифровые продукты под ваши задачи";
}
