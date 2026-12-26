"use client";
import { useT } from "./Lang";
export default function Footer() {
  const t = useT();
  return (
    <footer className="overflow-hidden border-t border-fg/10 pt-16">
      <div className="container-x flex flex-wrap justify-between gap-4 text-sm text-muted">
        <p>{t("Senior English Language Expert · AUC Certified Trainer · Ministry of Education Supervisor")}</p>
        <p>© {new Date().getFullYear()} Amr Mohamed Ahmed · <a href="/admin" rel="nofollow" className="underline underline-offset-4 transition hover:text-fg">{t("Teacher sign in")}</a><button type="button" data-install hidden className="ms-3 underline underline-offset-4">{t("Install the app")}</button></p>
      </div>
      <p aria-hidden className="pointer-events-none mt-8 select-none whitespace-nowrap text-center font-display text-[16vw] italic leading-[.8] text-fg/[.06]">Amr Mohamed</p>
    </footer>
  );
}
