This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Восстановление Corebit Systems без Strapi

Сайт собирается на Node.js 24 командой `npm ci && npm run build`. Для проверки локальной production-сборки используйте `npm run start`. Корень проекта Vercel — корень этого репозитория, фреймворк — Next.js.

С `STRAPI_ENABLED=false` блог читает опубликованные записи из `src/lib/strapi/recovered-posts.json`. Источники восстановления — январская копия Strapi и две опубликованные статьи из Notion. Даты февральских публикаций и английские slug сверены с прежним блогом. Для их восстановленных RU/BG версий применены те же slug, пока отсутствуют подтверждённые оригинальные адреса. Январские статьи доступны только на EN. Если Strapi включён и отвечает, блог использует его данные.

Перечень переменных указан в `.env.example`. Для реальной контактной формы нужны публичный ключ и секрет Turnstile, REST URL и токен Upstash, ключ Resend с доступом на отправку, проверенный отправитель и рабочий входящий ящик. Адрес отправителя должен быть на домене, подтверждённом в Resend. Форма подтверждает доставку после успешного ответа Resend и работает при выключенном Strapi. Генерация новых обложек через OpenAI — отдельный внутренний маршрут. Для публикации существующих статей ключ OpenAI не требуется.

Проверка контактной формы с заглушками провайдеров:

```sh
npm test -- --runInBand src/app/api/contact/__tests__/route.test.ts
```

### Переключение corebitsystems.io

После проверки разрешённого коммерческого деплоя и согласования переключения добавьте домен в этот проект Vercel и получите значения записей из его настроек. Сохраните текущие DNS-записи для отката. В Cloudflare измените только записи веб-хостов, которые указывают на старый Tunnel. Сохраните записи MX и TXT почты, правила остальных поддоменов и конфигурацию Corebit Studio. После переключения проверьте TLS, редиректы, три языка, формы и канонические URLs с публичного домена.
