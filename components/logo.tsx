import Image from "next/image";

/** The Roof Engine mark, redrawn as vectors from the supplied PNG logo. */
export const MARK = {
  viewBox: "472 99 591 401",
  roof: "M472 299 768 99l110 74v-39h61v81l124 84h-80L768 159 554 299Z",
  window: "M727 232h33v32h-33zM774 232h33v32h-33zM727 276h33v32h-33zM774 276h33v32h-33z",
  gear: "M607 309A163 163 0 0 0 921 322L929 309H975L988 316 972 366 946 365A199 199 0 0 1 920 403L937 432 889 471 862 451A199 199 0 0 1 804 469L798 497Q765 501 733 497L726 469A199 199 0 0 1 674 451L647 471 599 432 615 403A199 199 0 0 1 589 365L564 366 547 316 561 309Z",
  arc: "M637 295A129 129 0 0 0 889 302",
  arrow: "M906 275 917 322 860 299Z",
};

const ROOF_WORD =
  "M320 516H488C522 516 541 538 541 567 541 596 524 616 494 619L544 669H483L437 619H371V669H320ZM371 551V584H474Q490 584 490 567.500 490 551 474 551ZM614 516H718Q773 516 773 571V614Q773 669 718 669H614Q559 669 559 614V571Q559 516 614 516ZM627 551Q605 551 605 573V611Q605 633 627 633H705Q727 633 727 611V573Q727 551 705 551ZM848 516H958Q1013 516 1013 571V614Q1013 669 958 669H848Q793 669 793 614V571Q793 516 848 516ZM862 551Q840 551 840 573V611Q840 633 862 633H943Q965 633 965 611V573Q965 551 943 551ZM1035 516H1220L1214 551H1087V580H1192L1190 615H1087V669H1035Z";
const E = "V783H409V765H342V748H394V732H342V718H403L408 700Z";
const ENGINE_WORD = `M320 700${E}M490 778V700H512L567 747V700H587V778H569L511 729V778ZM756 706Q748 700 738 700H692Q665 700 665 727V751Q665 778 692 778H736Q762 778 762 751V730H713V746H742V752Q742 760 733 760H695Q685 760 685 750V728Q685 718 695 718H738ZM844 700H864V778H844ZM949 778V700H971L1026 747V700H1045V778H1028L970 729V778ZM1127 700V783H1216V765H1149V748H1201V732H1149V718H1210L1215 700Z`;

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox={MARK.viewBox} className={className} aria-hidden="true">
      <path d={`${MARK.roof}${MARK.window}${MARK.gear}`} fill="currentColor" />
      <path d={MARK.arc} fill="none" stroke="var(--color-orange)" strokeWidth="30" />
      <path d={MARK.arrow} fill="var(--color-orange)" />
    </svg>
  );
}

/** iSN and Roof Engine side by side on a white tile, both in their original brand colors. */
export function LogoTile() {
  return (
    <span className="inline-flex h-14 items-center gap-2.5 rounded-xl bg-white px-2.5 min-[23rem]:gap-3.5 min-[23rem]:px-3.5 lg:h-[4.25rem] lg:gap-5 lg:px-5">
      <Image src="/isn-logo.webp" alt="iSN" width={246} height={95} unoptimized className="h-[1.15rem] w-auto min-[23rem]:h-[1.4rem] lg:h-8" />
      <span aria-hidden="true" className="h-8 w-px bg-[#c9cdd4] lg:h-10" />
      <svg viewBox="320 99 900 684" role="img" aria-label="Roof Engine" className="h-9 w-auto min-[23rem]:h-10 lg:h-[3.25rem]">
        <path d={`${MARK.roof}${MARK.window}${MARK.gear}`} fill="#002259" />
        <path d={MARK.arc} fill="none" stroke="#fe7226" strokeWidth="30" />
        <path d={MARK.arrow} fill="#fe7226" />
        <path d={ROOF_WORD} fill="#002259" fillRule="evenodd" />
        <path d={ENGINE_WORD} fill="#1375f6" fillRule="evenodd" />
      </svg>
    </span>
  );
}

/** Both logos in white with their orange accents and no background, for navy areas. */
export function LogosWhite() {
  return (
    <span className="inline-flex items-center gap-5 text-white">
      <Image src="/isn-logo-white.webp" alt="iSN" width={246} height={95} unoptimized className="h-7 w-auto" />
      <span aria-hidden="true" className="h-8 w-px bg-white/25" />
      <span role="img" aria-label="Roof Engine" className="inline-flex items-center gap-3">
        <Mark className="h-9 w-auto" />
        <svg viewBox="320 516 900 267" className="h-[1.65rem] w-auto" fill="currentColor" fillRule="evenodd" aria-hidden="true">
          <path d={`${ROOF_WORD}${ENGINE_WORD}`} />
        </svg>
      </span>
    </span>
  );
}
