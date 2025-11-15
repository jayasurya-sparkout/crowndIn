// i18n/request.ts
import {getRequestConfig} from 'next-intl/server';

// Static imports (Turbopack-safe)
import en from '../messages/en.json';
import es from '../messages/es.json';
import de from '../messages/de.json';
import kn from '../messages/kn.json';
import ta from '../messages/ta.json';

const messagesMap = { en, es, de } as const;
const locales = Object.keys(messagesMap) as Array<keyof typeof messagesMap>;

export default getRequestConfig(async ({locale}) => {
  // If locale is invalid, middleware will redirect to default
  const messages = messagesMap[locale as keyof typeof messagesMap] || messagesMap.en;

  return {
    locale: locale || 'en',
    messages,
  };
});