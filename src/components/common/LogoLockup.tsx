import { homepage } from "@/data/homepage";

/**
 * General Energy logo lockup — transparent brand mark + bilingual name.
 * The mark PNG carries no background, so it adopts the surrounding header
 * background color automatically (light page or dark mode).
 * Visible text is aria-hidden: the img alt already announces the name once.
 */
export default function LogoLockup() {
  return (
    <>
      <img src={homepage.logo} alt="جنرال انرژی — General Energy" />
      <span className="ge-lockup" aria-hidden="true">
        <span className="ge-lockup__fa">جنرال انرژی</span>
        <span className="ge-lockup__en" dir="ltr">
          GENERAL ENERGY
        </span>
      </span>
    </>
  );
}
