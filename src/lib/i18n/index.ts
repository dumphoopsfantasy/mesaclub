import { el } from "./el";
import { en, type Messages } from "./en";
import { LOCALES, useLanguage, type Lang } from "./language";

const messages: Record<Lang, Messages> = { en, el };

/** Text, language and date locale for the selected language. */
export function useT() {
  const lang = useLanguage();
  return { lang, locale: LOCALES[lang], t: messages[lang] };
}

export { messages };
export type { Messages };
export * from "./language";
