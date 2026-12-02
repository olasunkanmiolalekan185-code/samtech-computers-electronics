import { BUSINESS_ADDRESS } from '../data/samtechData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#070c16] py-8 text-xs text-[#9aa9bd]">
      <div className="mx-auto flex w-[min(1160px,92%)] flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <strong className="font-display font-bold text-white">SAMTECH</strong>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span>Computers &amp; Electronics</span>
          <span className="mx-2 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="block sm:inline">{BUSINESS_ADDRESS}</span>
        </div>

        <div>© {currentYear} Samtech. All rights reserved.</div>
      </div>
    </footer>
  );
}
