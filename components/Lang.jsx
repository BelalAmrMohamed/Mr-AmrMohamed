"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AR } from "@/data/ar";

const Ctx = createContext({ lang: "en", toggle() {} });
export const useLang = () => useContext(Ctx);
export function useT() {
  const { lang } = useLang();
  return useCallback((s) => (lang === "ar" && AR[s]) || s, [lang]);
}

function apply(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

// The server always renders English; a saved choice is applied right after loading.
export function LangProvider({ children }) {
  const [lang, set] = useState("en");
  useEffect(() => {
    try { if (localStorage.getItem("lang") === "ar") { set("ar"); apply("ar"); } } catch {}
  }, []);
  const toggle = () => {
    const next = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("lang", next); } catch {}
    // A full reload lets the scroll animations measure the page in its new direction.
    location.reload();
  };
  return <Ctx.Provider value={{ lang, toggle }}>{children}</Ctx.Provider>;
}

export function LangToggle() {
  const { lang, toggle } = useLang();
  return (
    <button onClick={toggle} lang={lang === "ar" ? "en" : "ar"} aria-label={lang === "ar" ? "English" : "العربية"} className="grid h-10 min-w-10 place-items-center rounded-full border border-fg/15 px-2 text-sm transition hover:border-gold hover:text-gold">
      {lang === "ar" ? "EN" : "ع"}
    </button>
  );
}
