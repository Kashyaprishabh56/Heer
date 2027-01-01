import { ChevronLeft, ChevronRight, Heart, Sparkles } from "lucide-react";
import { type KeyboardEvent, useId, useState, useEffect } from "react";

/**
 * The diary is intentionally kept in sixteen small chapters so each memory has
 * breathing room on every screen size. The copy below is the user's message,
 * preserved verbatim and only divided at sentence boundaries.
 */
export const DIARY_PAGES = [
  "Heer, sabse pehle main aapka dost hoon. Diary ke page mein shuru karna chahunga yahan se ki tumne mujhe sabse pehle hum game में mile the. Maine woh Spider-Man wala joke mara tha, aur bahut hasi-mazaak hua tha hum dono ke beech aur tum khul ke hanshi thi. Mujhe woh pal bahut pasand aaya tha.",
  "Tabse lekar aaj tak meri feelings tumhare liye kabhi kam nahi huin. Main humari har ek conversation to treasure karta hoon, tumhari baatein sunna aur tumhara hasna mujhe bohot acha lagta hai.",
  "Aaj bhi humne game khela, Anni ne gaaliyan di, par maine usko bahut lightly deal kiya kyunki mujhe pata hai main hoon aisa, jabki main andar hi andar Anni se uncomfortable ho jata tha ki yaar kahin woh tujhe ya mujhe hurt na karde.",
  "Tumhare chehre par muskaan lana hi mera maqsad hai. I love you a lot, bahut zyada.",
  "Aur tune mujhe apni bua ke bare me bataya, maine tumhe apni ex ke bare me bataya, Papa-mummy ki love story btai, aur apne chachu ke bare me btai, sabhi cheezein suni and I really like that you trust me with that.",
  "Aksa tumhari life ka bahut important part hai, aur ab woh meri life ka bhi bahut important part ban gayi hai. Jaise tu bolti hai ki hum similar हैं, mujhe woh sunkar bahut khushi hoti hai. Mujhe pata hai yeh tere liye ek bahut bada surprise isliye tu ro bhi degi, par please yaad rakhna ki main tumse bahut-bahut bohot pyar karta hoon, bohot zyada.",
  "Ab aage chalte hain, toh baat yeh hai ki ab main aapse bilkul 'tu-tum' par aa gaya hoon, kyunki ab aapke sath woh apnaapan aur comfort level itna zyada badh gaya hai ki har ek baat, har ek purani story sunkar sach mein dil ko bada sukoon aur acha lagta hai. Tumhara har waqt mere sath call par rehna, hamesha mere paas hona, yeh sab sochkar sach mein lagta hai ki main kitna khushnaseeb hoon ki tum meri zindagi mein aayi ho. Tum ab mujhe sach mein bohot zyada achi lagne lagi ho, aur tumhari yeh baatein, yeh dulaar, sab kuch mere liye bohot maayne rakhta hai.",
  "Mujhe pata hai ki tumne pehli baar kuch aisi baatein boli hain ya kuch expectations rakhi hain, aur main apni taraf se poori koshish kar raha hoon ki wahan tak pahunch saku, tumhare har sapne aur ummeed par khra utr saku. Main wada karta hoon ki main tumhe kabhi bhi निराश (let down) nahi hone dunga, meri jaan. I love you the most, baby!",
  "Jab se hum hamesha call par rehne lage hain, baatein badhi hain, toh thoda bohot pyar ke sath-sath ab choti-moti ladaiyan bhi hone lagi hain. Par tum toh jaanti ho na ki main paani ki tarah hoon—shant aur narm—isliye main zyada der tak lad hi nahi paata, baby! Aur waise bhi, ho toh tum sirf aur sirf meri hi. Kitna khushnaseeb hoon main ki tum jaisi haseen aur pyaari insaan mujhe mili ho.",
  "Abhi kuch din pehle jab tumhe periods the, toh uss dard aur mushkil waqt mein tumhare sath rehna, tumhara khyal rakhna—uske baad jab maine dekha ki mere chote se efforts se tumhe thodi si bhi khushi hui, toh mujhe sach mein laga ki main kitna blessed hoon. Tumhari khushi hi mere liye sab kuch hai.",
  "HEER, I LOVE YOU FOREVER! Yeh pyar waqt ke sath aur gehra hota ja raha hai, aur main chahta hoon ki hum hamesha aise hi ek dusre ke sath bane rahein, har sukh-dukh mein, bina kisi doori ke.",
  "Pata hai, waqt ka pata hi nahi chala ki hum kab itne kareeb aa gaye…\n\nBas ek dusre ko jaante-jaante, hum kab ek dusre ki aadat aur phir zindagi ban gaye.\n\nTere liye sab kuch chhod kar Kolkata aana,\nWoh scooty par hawaaon ke sang saath ghoomna,\nRaste mein ruk kar pav bhaji ke woh swaad,\nPhir Balwant ke paranthe, aur hamari woh chhoti-chhoti nok-jhok,\nWoh ladna, aur phir bina kisi gile-shikwe ke ek ho jana…\nAur jab main bimaar pada, tera mujhe hospital le jana,\nHar ek lamha yaad hai mujhe.\nMaine tere liye jo kuch bhi kiya,\nWoh maine kabhi khwab mein bhi nahi socha tha ki kisi aur ke liye karunga.\nPar tu sabse alag hai—tu sirf meri hai, aur ab mere dil mein hamesha ke liye bas chuki hai.\n\nPhir tera yahan aana, mere ghar ke paas hi rukna,\nTaaki jab bhi dil chahe, main bhaag kar tujhse mil sakun.\nShaadi ke liye nikalne se pehle tera Saket mein rukna,\nWoh saath baith kar Ramayana dekhna,\nAur phir lagatar teen din Sarojini Nagar ki galiyon mein teri shopping ke peeche ghoomna…\nYaar, in saari yaadon ke baad lagta hi nahi ki hum ek pal ke liye bhi door hain.\nBas ek mahina hi hua hai, par aisa mehsoos hota hai jaise sadiyon ka rishta hai hamara.\n\nMeri jaan, main zindagi bhar ke liye tujhe apna banana chahta hoon, main tujhse shaadi karna chahta hoon.\nAb se tera har kaam, teri har khushi aur teri har zimmedari meri hai.\n\nAaj se teri saari galiyan meri ho gayi,\nAaj se tera dil mera ho gaya,\nAur tere bijli ka jo bill hai…\nAaj se woh bhi mera ho gaya.\n\nBaby, I love you the most.\nHappy New Year, meri jaan!\nMain is waqt tere paas shaayad na hoon,\nPar main wahin hoon—har saans mein, har jagah, sirf tere saath hoon.",
  "Ab jab main yeh likh raha hoon, toh dil mein ek alag hi sukoon hai. Wo proposal ke baad ki raat, tere chehre par jo muskaan thi, wo main kabhi nahi bhool sakta. Tune haan kaha—bas ek word, par usne meri puri zindagi badal di. Ab hum sirf 'hum' nahi, ek 'family' ban rahe hain. Har subah teri aankhon mein dekh kar uthna, raat ko tere haath apne haath mein lekar so jana—yeh sab ab sapna nahi, haqeeqat banne wala hai.",
  "Socho na, humara ghar hoga—chota sa, par bahut pyaara. Subah ki chai hum dono mil ke banayenge, tu adrak zyada dalegi, main cheeni kam. Weekend pe hum baith ke plan karenge ki kahan jana hai, kya khana hai, kaunse naye jagah explore karni hai. Tere saath har choti cheez bhi celebration lagti hai. Wo teri aankhon mein sapne dekhna, unhe poora karne ki koshish karna—ab yeh meri zimmedari hai, aur main ise poori shiddat se nibhaunga.",
  "Maine kabhi nahi socha tha ki koi itna khaas ho sakta hai. Tu mere liye sirf partner nahi, tu mera sukoon hai, meri zimmedari hai, meri duniya hai. Jab bhi tu roti hai, mera dil toot jata hai. Jab tu hasati hai, lagta hai jaise saare tyohaar ek saath aa gaye. Tere bina ab zindagi adhuri lagti hai, jaise koi gana bina sur ke. Main wada karta hoon—har mushkil mein tera haath pakde rahunga, har khushi mein tera saathi banoonga, har gham tera apna bana lunga. Kyunki ab 'main' nahi, 'hum' hain.",
  "Aur jaante ho sabse khoobsurat baat kya hai? Yeh diary ab khatam nahi hogi. Yeh toh bas shuruwat hai. Har naya din, har nayi baat, har nayi yaad—sab yahan likhi jayegi. Humari kahani abhi bahut lambi hai, Heer. Aur main chahta hoon ki tu iska har chapter mere saath likhe. Tere bina koi chapter complete nahi hota. Tere saath har chapter perfect hota hai.\n\nTeri, sirf teri—hamesha ke liye.\n\nWith all my love, forever yours."
] as const;

type TurnDirection = "next" | "previous" | null;

type ReaderState = {
  pageIndex: number;
  turn: number;
  direction: TurnDirection;
};

export type DiaryBookProps = {
  /** Adds layout spacing without requiring any global styling. */
  className?: string;
  /** Callback fired when the page changes */
  onPageChange?: (pageNumber: number, totalPages: number) => void;
};

/**
 * A self-contained, keyboard-friendly diary reader. Its scoped class names and
 * embedded CSS let it be dropped into a route without depending on a stylesheet.
 */
export function DiaryBook({ className = "", onPageChange }: DiaryBookProps) {
  const [reader, setReader] = useState<ReaderState>({
    pageIndex: 0,
    turn: 0,
    direction: null,
  });
  const panelId = useId();
  const titleId = useId();
  const instructionsId = useId();
  const totalPages = DIARY_PAGES.length;
  const pageNumber = reader.pageIndex + 1;

  // Notify parent of initial page on mount (only once)
  useEffect(() => {
    if (onPageChange) {
      onPageChange(1, totalPages);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const goToPage = (requestedIndex: number) => {
    setReader((current) => {
      const nextIndex = Math.max(0, Math.min(requestedIndex, totalPages - 1));

      if (nextIndex === current.pageIndex) {
        return current;
      }

      return {
        pageIndex: nextIndex,
        turn: current.turn + 1,
        direction: nextIndex > current.pageIndex ? "next" : "previous",
      };
    });
    // Notify parent of page change
    if (onPageChange) {
      const nextIndex = Math.max(0, Math.min(requestedIndex, totalPages - 1));
      onPageChange(nextIndex + 1, totalPages);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) {
      return;
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goToPage(reader.pageIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToPage(reader.pageIndex - 1);
    }
  };

  const leafClassName = [
    "diary-book__leaf",
    reader.direction ? `diary-book__leaf--turn-${reader.direction}` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      className={["diary-book", className].filter(Boolean).join(" ")}
      aria-labelledby={titleId}
      aria-describedby={instructionsId}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <style>{diaryBookStyles}</style>

      <div className="diary-book__frame">
        <div className="diary-book__heading">
          <span className="diary-book__eyebrow">
            <Heart aria-hidden="true" size={14} fill="currentColor" />
            A little piece of us
          </span>
          <h2 id={titleId}>Dear Diary,</h2>
          <p>Sixteen pages, written straight from the heart.</p>
        </div>

        <div className="diary-book__shell">
          <div className="diary-book__spread">
            <aside className="diary-book__inside-cover" aria-hidden="true">
              <div className="diary-book__cover-flourish">
                <Sparkles size={22} />
              </div>
              <span className="diary-book__cover-kicker">Our little story</span>
              <strong>Heer</strong>
              <span className="diary-book__cover-rule" />
              <em>Every page leads back to you.</em>
              <div className="diary-book__page-edges" />
            </aside>

            <article
              key={`${reader.pageIndex}-${reader.turn}`}
              id={panelId}
              className={leafClassName}
              aria-labelledby={`${panelId}-chapter`}
              data-page-index={reader.pageIndex}
            >
              <div className="diary-book__leaf-topline">
                <span>From my heart</span>
                <span aria-hidden="true">✦</span>
              </div>

              <div className="diary-book__page-content">
                <span className="diary-book__chapter-number" aria-hidden="true">
                  {String(pageNumber).padStart(2, "0")}
                </span>
                <h3 id={`${panelId}-chapter`}>Chapter {pageNumber}</h3>
                <p lang="hi-Latn">{DIARY_PAGES[reader.pageIndex]}</p>
              </div>

              <footer className="diary-book__folio" aria-label={`Page ${pageNumber}`}>
                <span>Heer &amp; me</span>
                <span>{pageNumber}</span>
              </footer>
            </article>
          </div>
        </div>

        <div className="diary-book__navigation">
          <button
            className="diary-book__button diary-book__button--previous"
            type="button"
            onClick={() => goToPage(reader.pageIndex - 1)}
            disabled={reader.pageIndex === 0}
            aria-controls={panelId}
            aria-label="Read the previous diary chapter"
          >
            <ChevronLeft aria-hidden="true" size={18} strokeWidth={2.25} />
            <span>Previous</span>
          </button>

          <div className="diary-book__progress">
            <span className="diary-book__sr-only" id={instructionsId}>
              Use the left and right arrow keys to turn diary pages.
            </span>
            <p aria-live="polite" aria-atomic="true" aria-describedby={instructionsId}>
              Chapter {pageNumber} of {totalPages}
            </p>
            <div className="diary-book__dots" aria-hidden="true">
              {DIARY_PAGES.map((_, index) => (
                <span
                  className={index === reader.pageIndex ? "is-current" : ""}
                  key={index}
                />
              ))}
            </div>
          </div>

          <button
            className="diary-book__button diary-book__button--next"
            type="button"
            onClick={() => goToPage(reader.pageIndex + 1)}
            disabled={reader.pageIndex === totalPages - 1}
            aria-controls={panelId}
            aria-label="Read the next diary chapter"
          >
            <span>Next</span>
            <ChevronRight aria-hidden="true" size={18} strokeWidth={2.25} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default DiaryBook;

const diaryBookStyles = `
  .diary-book {
    --diary-ink: #45251f;
    --diary-wine: #701b3a;
    --diary-wine-deep: #4c1027;
    --diary-chocolate: #8c573f;
    --diary-paper: #fffaf3;
    --diary-paper-shadow: #ecd8c8;
    color: var(--diary-ink);
    font-family: Georgia, "Times New Roman", serif;
    isolation: isolate;
  }

  .diary-book *,
  .diary-book *::before,
  .diary-book *::after {
    box-sizing: border-box;
  }

  .diary-book__frame {
    width: min(100%, 72rem);
    margin: 0 auto;
    padding: clamp(1.5rem, 4vw, 3.5rem) clamp(0.9rem, 3vw, 2rem);
  }

  .diary-book__heading {
    max-width: 33rem;
    margin: 0 auto clamp(1.5rem, 3vw, 2.35rem);
    text-align: center;
  }

  .diary-book__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.42rem;
    color: var(--diary-wine);
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 0.7rem;
    font-weight: 800;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }

  .diary-book__heading h2 {
    margin: 0.42rem 0 0;
    color: var(--diary-wine-deep);
    font-size: clamp(2.1rem, 5vw, 3.5rem);
    font-weight: 500;
    letter-spacing: -0.04em;
    line-height: 1;
  }

  .diary-book__heading p {
    margin: 0.65rem 0 0;
    color: color-mix(in srgb, var(--diary-ink) 72%, white);
    font-size: clamp(0.92rem, 1.7vw, 1.05rem);
    font-style: italic;
    line-height: 1.55;
  }

  .diary-book__shell {
    perspective: 1500px;
  }

  .diary-book__spread {
    position: relative;
    display: grid;
    grid-template-columns: minmax(15rem, 0.84fr) minmax(0, 1.16fr);
    min-height: 34rem;
    overflow: hidden;
    border: 1px solid rgb(80 36 28 / 15%);
    border-radius: 0.42rem 1.15rem 1.15rem 0.42rem;
    background: #c99c7e;
    box-shadow:
      0 1.4rem 3.7rem rgb(67 26 21 / 18%),
      0 0.2rem 0.45rem rgb(67 26 21 / 12%);
  }

  .diary-book__spread::before {
    position: absolute;
    z-index: 4;
    top: 0;
    bottom: 0;
    left: 41.85%;
    width: clamp(0.9rem, 2vw, 1.55rem);
    content: "";
    pointer-events: none;
    background: linear-gradient(90deg, rgb(56 18 17 / 19%), transparent 42%, rgb(255 255 255 / 25%) 60%, rgb(59 18 17 / 14%));
    filter: blur(0.3px);
    transform: translateX(-50%);
  }

  .diary-book__inside-cover {
    position: relative;
    display: flex;
    min-width: 0;
    min-height: 100%;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    padding: 3rem clamp(1.25rem, 3vw, 3rem);
    color: #ffe9dc;
    text-align: center;
    background:
      radial-gradient(circle at 14% 16%, rgb(255 231 211 / 16%) 0 0.1rem, transparent 0.16rem),
      radial-gradient(circle at 83% 78%, rgb(255 231 211 / 16%) 0 0.1rem, transparent 0.16rem),
      linear-gradient(135deg, #5a142d, #8f3142 56%, #552034);
    background-size: auto, auto, auto;
  }

  .diary-book__inside-cover::before,
  .diary-book__inside-cover::after {
    position: absolute;
    width: 12rem;
    height: 12rem;
    content: "";
    border: 1px solid rgb(255 235 219 / 16%);
    border-radius: 999px;
  }

  .diary-book__inside-cover::before {
    top: -7rem;
    left: -7rem;
  }

  .diary-book__inside-cover::after {
    right: -8rem;
    bottom: -8rem;
  }

  .diary-book__cover-flourish {
    display: grid;
    width: 3.1rem;
    height: 3.1rem;
    margin-bottom: 1.05rem;
    place-items: center;
    color: #ffd9c2;
    border: 1px solid rgb(255 231 211 / 42%);
    border-radius: 999px;
  }

  .diary-book__cover-kicker {
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 0.64rem;
    font-weight: 800;
    letter-spacing: 0.18em;
    text-transform: uppercase;
  }

  .diary-book__inside-cover strong {
    position: relative;
    z-index: 1;
    margin-top: 0.32rem;
    font-size: clamp(2.8rem, 6vw, 4.7rem);
    font-weight: 500;
    letter-spacing: -0.055em;
    line-height: 0.96;
  }

  .diary-book__cover-rule {
    width: 3.4rem;
    height: 1px;
    margin: 1.3rem 0;
    background: rgb(255 230 212 / 55%);
  }

  .diary-book__inside-cover em {
    max-width: 12rem;
    font-size: clamp(0.98rem, 2vw, 1.12rem);
    line-height: 1.6;
  }

  .diary-book__page-edges {
    position: absolute;
    top: 1.15rem;
    right: 0.7rem;
    bottom: 1.15rem;
    width: 0.45rem;
    border-right: 1px solid rgb(255 240 223 / 35%);
    border-radius: 0 0.2rem 0.2rem 0;
    box-shadow: 0.25rem 0 0 rgb(255 240 223 / 14%), 0.5rem 0 0 rgb(255 240 223 / 8%);
  }

  .diary-book__leaf {
    position: relative;
    z-index: 3;
    display: flex;
    min-width: 0;
    min-height: 34rem;
    flex-direction: column;
    overflow: hidden;
    padding: clamp(1.25rem, 3.3vw, 3.2rem) clamp(1.25rem, 4vw, 4.2rem) 1.35rem;
    color: var(--diary-ink);
    border-left: 1px solid rgb(109 54 38 / 12%);
    background:
      linear-gradient(90deg, rgb(139 82 59 / 10%), transparent 9%),
      radial-gradient(circle at 82% 12%, rgb(170 104 77 / 8%) 0 0.1rem, transparent 0.16rem),
      radial-gradient(circle at 12% 88%, rgb(170 104 77 / 7%) 0 0.1rem, transparent 0.16rem),
      var(--diary-paper);
    background-size: auto, 1.25rem 1.25rem, 1.45rem 1.45rem, auto;
    box-shadow: inset 0 0 2.3rem rgb(120 67 47 / 5%), -0.3rem 0 0.8rem rgb(50 14 12 / 11%);
    transform-style: preserve-3d;
    will-change: transform, opacity;
  }

  .diary-book__leaf::after {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 0.2rem;
    content: "";
    background: linear-gradient(90deg, transparent, rgb(92 42 27 / 12%));
  }

  .diary-book__leaf--turn-next {
    animation: diary-book-turn-next 620ms cubic-bezier(0.2, 0.72, 0.2, 1) both;
    transform-origin: left center;
  }

  .diary-book__leaf--turn-previous {
    animation: diary-book-turn-previous 620ms cubic-bezier(0.2, 0.72, 0.2, 1) both;
    transform-origin: right center;
  }

  .diary-book__leaf-topline,
  .diary-book__folio {
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #9b6652;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 0.61rem;
    font-weight: 800;
    letter-spacing: 0.13em;
    text-transform: uppercase;
  }

  .diary-book__leaf-topline {
    padding-bottom: 0.82rem;
    border-bottom: 1px solid rgb(120 72 53 / 15%);
  }

  .diary-book__page-content {
    position: relative;
    flex: 1;
    padding: clamp(1.6rem, 4vw, 3.15rem) 0 1.25rem;
  }

  .diary-book__chapter-number {
    display: block;
    margin-bottom: 0.45rem;
    color: #caa28c;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.17em;
  }

  .diary-book__page-content h3 {
    margin: 0;
    color: var(--diary-wine-deep);
    font-size: clamp(1.7rem, 3.6vw, 2.65rem);
    font-weight: 500;
    letter-spacing: -0.04em;
    line-height: 1;
  }

  .diary-book__page-content p {
    max-width: 38rem;
    margin: clamp(1rem, 2.5vw, 1.55rem) 0 0;
    font-size: clamp(1rem, 1.9vw, 1.16rem);
    letter-spacing: 0.003em;
    line-height: 1.9;
    text-wrap: pretty;
  }

  .diary-book__folio {
    padding-top: 0.85rem;
    border-top: 1px solid rgb(120 72 53 / 15%);
  }

  .diary-book__navigation {
    display: grid;
    grid-template-columns: minmax(7.8rem, 1fr) auto minmax(7.8rem, 1fr);
    align-items: center;
    gap: 0.75rem;
    max-width: 41rem;
    margin: clamp(1.35rem, 3vw, 2rem) auto 0;
  }

  .diary-book__button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.35rem;
    min-height: 2.8rem;
    padding: 0.65rem 0.85rem;
    color: var(--diary-wine);
    cursor: pointer;
    border: 1px solid rgb(112 27 58 / 24%);
    border-radius: 999px;
    background: rgb(255 250 245 / 68%);
    box-shadow: 0 0.18rem 0.45rem rgb(91 25 39 / 7%);
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.02em;
    transition: transform 180ms ease, background-color 180ms ease, box-shadow 180ms ease, color 180ms ease;
  }

  .diary-book__button:hover:not(:disabled) {
    color: white;
    background: var(--diary-wine);
    box-shadow: 0 0.5rem 1rem rgb(91 25 39 / 18%);
    transform: translateY(-0.12rem);
  }

  .diary-book__button:active:not(:disabled) {
    transform: translateY(0);
  }

  .diary-book__button:disabled {
    cursor: not-allowed;
    opacity: 0.38;
  }

  .diary-book__button:focus-visible,
  .diary-book:focus-visible {
    outline: 3px solid #b15e7b;
    outline-offset: 3px;
  }

  .diary-book__progress {
    min-width: 7rem;
    text-align: center;
  }

  .diary-book__progress p {
    margin: 0;
    color: #754331;
    font-family: ui-sans-serif, system-ui, sans-serif;
    font-size: 0.71rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .diary-book__dots {
    display: flex;
    justify-content: center;
    gap: 0.32rem;
    margin-top: 0.48rem;
  }

  .diary-book__dots span {
    width: 0.31rem;
    height: 0.31rem;
    border-radius: 999px;
    background: #d6ac98;
    transition: width 220ms ease, background-color 220ms ease;
  }

  .diary-book__dots .is-current {
    width: 1.05rem;
    background: var(--diary-wine);
  }

  .diary-book__sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @keyframes diary-book-turn-next {
    0% {
      opacity: 0.2;
      filter: blur(1.4px);
      transform: translateX(-1.25rem) rotateY(-63deg) scale(0.985);
    }
    45% {
      opacity: 0.72;
      filter: blur(0.45px);
      transform: translateX(-0.15rem) rotateY(-10deg) scale(0.996);
    }
    100% {
      opacity: 1;
      filter: blur(0);
      transform: translateX(0) rotateY(0) scale(1);
    }
  }

  @keyframes diary-book-turn-previous {
    0% {
      opacity: 0.2;
      filter: blur(1.4px);
      transform: translateX(1.25rem) rotateY(63deg) scale(0.985);
    }
    45% {
      opacity: 0.72;
      filter: blur(0.45px);
      transform: translateX(0.15rem) rotateY(10deg) scale(0.996);
    }
    100% {
      opacity: 1;
      filter: blur(0);
      transform: translateX(0) rotateY(0) scale(1);
    }
  }

  @media (max-width: 47rem) {
    .diary-book__spread {
      display: block;
      min-height: 0;
      overflow: visible;
      border-radius: 0.85rem;
      background: transparent;
      box-shadow: none;
    }

    .diary-book__spread::before,
    .diary-book__inside-cover {
      display: none;
    }

    .diary-book__leaf {
      min-height: min(36rem, 78vh);
      border: 1px solid rgb(109 54 38 / 14%);
      border-radius: 0.42rem 0.85rem 0.85rem 0.42rem;
      box-shadow: 0 1rem 2.3rem rgb(67 26 21 / 13%), inset 0 0 2.3rem rgb(120 67 47 / 5%);
    }

    .diary-book__leaf--turn-next {
      animation-name: diary-book-slide-next;
      transform-origin: center;
    }

    .diary-book__leaf--turn-previous {
      animation-name: diary-book-slide-previous;
      transform-origin: center;
    }
  }

  @media (max-width: 30rem) {
    .diary-book__frame {
      padding-right: 0.7rem;
      padding-left: 0.7rem;
    }

    .diary-book__leaf {
      min-height: 30.5rem;
      padding: 1.05rem 1.1rem;
    }

    .diary-book__page-content p {
      font-size: 0.98rem;
      line-height: 1.78;
    }

    .diary-book__navigation {
      grid-template-columns: 1fr 1fr;
    }

    .diary-book__progress {
      grid-column: 1 / -1;
      grid-row: 1;
    }

    .diary-book__button--previous {
      grid-column: 1;
      grid-row: 2;
    }

    .diary-book__button--next {
      grid-column: 2;
      grid-row: 2;
    }
  }

  @keyframes diary-book-slide-next {
    from {
      opacity: 0;
      transform: translateX(-1rem) rotate(-0.5deg);
    }
    to {
      opacity: 1;
      transform: translateX(0) rotate(0);
    }
  }

  @keyframes diary-book-slide-previous {
    from {
      opacity: 0;
      transform: translateX(1rem) rotate(0.5deg);
    }
    to {
      opacity: 1;
      transform: translateX(0) rotate(0);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .diary-book *,
    .diary-book *::before,
    .diary-book *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`;
