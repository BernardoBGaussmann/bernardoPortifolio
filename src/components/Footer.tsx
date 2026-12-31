import { site } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-3 hairline-x px-5 py-5 font-mono text-[10px] tracking-[0.12em] text-subtle uppercase sm:px-10">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <span>Construído com Next.js · Dados de exemplo</span>
      </div>
    </footer>
  );
}
