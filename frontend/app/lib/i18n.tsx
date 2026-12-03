import type { AnchorHTMLAttributes } from "react";
import { useLocation } from "react-router";
import { localeFromPath, localizedPath, translate } from "./locale";

export function useI18n() {
  const { pathname } = useLocation();
  const locale = localeFromPath(pathname);
  return { locale, t: (text: string) => translate(text, locale), href: (path: string) => localizedPath(path, locale) };
}

export function Copy({ text }: { text: string }) {
  const { t } = useI18n();
  return <>{t(text)}</>;
}

export function LocaleLink({ href = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { href: localize } = useI18n();
  return <a href={localize(href)} {...props} />;
}

export function LanguageSwitcher() {
  const location = useLocation();
  const locale = localeFromPath(location.pathname);
  const current = `${location.pathname}${location.search}${location.hash}`;
  return (
    <nav aria-label={translate("Idioma", locale)} className="flex shrink-0 items-center gap-3 rounded-sm bg-[#F0EBE1] px-3 text-sm text-[#7D7873] shadow-[0_2px_8px_rgba(125,120,115,0.12)]">
      {(["es", "en"] as const).map(language => (
        <a key={language} href={localizedPath(current, language)} hrefLang={language} lang={language}
          aria-label={language === "es" ? "Español" : "English"}
          aria-current={language === locale ? "page" : undefined}
          className={`inline-flex min-h-11 items-center border-b transition-colors hover:text-black ${language === locale ? "border-[#BE9B5F] text-black" : "border-transparent"}`}>
          {language.toUpperCase()}
        </a>
      ))}
    </nav>
  );
}
