// src/app/[locale]/page.tsx
'use client';

import {useTranslations} from 'next-intl';

export default function Home() {
  const t = useTranslations('HomePage');

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-4">
        {t.rich('title', {
          b: (chunks) => <b className="text-blue-600">{chunks}</b>,
        })}
      </h1>
      <p className="mb-4">{t('description')}</p>
      <p>{t('greeting', {name: 'Visitor'})}</p>

      <div className="mt-8 space-x-4">
        <a href="/en" className="underline">EN</a>
        <a href="/es" className="underline">ES</a>
        <a href="/fr" className="underline">FR</a>
      </div>
    </main>
  );
}