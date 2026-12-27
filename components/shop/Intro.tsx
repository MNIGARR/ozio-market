"use client";

import { useEffect, useRef } from "react";
import { INTRO_KEY } from "@/lib/intro";
import css from "./Intro.module.css";

const finish = () => { delete document.documentElement.dataset.intro; };

/** Açılış: çəhrayı ekrana OZİO loqosu motosiklet kimi girir, əyləc basır və ekranı özü ilə aparır.
 *  Hərəkət tam CSS-dədir, ona görə səhifənin skriptlərini gözləmir. Toxunanda dərhal bağlanır. */
export default function Intro() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const moves = box.current?.getAnimations({ subtree: true }) ?? [];
    if (!moves.length) return;
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch {}
    // Səhnə yarıda bağlananda hərəkətlər ləğv olunur, bu xəta deyil
    Promise.all(moves.map((m) => m.finished)).then(finish, () => {});
  }, []);

  return (
    <div ref={box} className={css.intro} aria-hidden="true" onClick={finish}>
      <div className={css.sheet}>
        <div className={css.ride}>
          <div className={css.wind}><i /><i /><i /><i /></div>
          <div className={css.smoke}><i /><i /><i /></div>
          <div className={css.burn}><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
          <div className={css.lean}>
            {/* public/konsept/ozio.svg ilə eyni cizgilərdir, təkərlərin içi fırlansın deyə ayrılıb */}
            <svg className={css.bike} viewBox="0 0 1046 497">
              <path d="M165 175a139 139 0 0 1 139 139c0 44-20 84-54 110l81 4c-8-20-8-42 6-60l91-100H307c-14-36-42-66-78-87h306c26 6 41 28 36 53-2 11-8 20-16 29l-89 93h144c4 0 5-2 4-6l-40-185c-6-26 12-46 40-45 32 2 56 20 66 48l43 184c12 42 44 78 90 98-52-24-87-78-87-145a149 149 0 0 1 298 0c0 67-41 124-99 147l108 9H141A139 139 0 0 1 26 314a139 139 0 0 1 139-139ZM76 181c5 0 5 4 1 8C41 217 19 262 21 314c1 28 11 56 28 83C24 374 10 344 9 308 9 250 36 209 76 181ZM259 471l765 4-655 13c-46 0-82-4-110-17Z" />
              <path className={css.head} fillRule="evenodd" d="M590 6h112c3 0 3 3 1 6l-27 37 14 5-28 40c-8 11-17 16-30 17h-35c-32-4-50-22-50-50V52c0-26 16-43 43-46Zm8 26c-17 2-25 11-25 28 0 17 9 28 27 28h26c10-2 15-9 16-26-1-18-9-28-24-30Z" />
              <path className={`${css.hole} ${css.back}`} d="M164 249a65 65 0 1 0 0 130 65 65 0 0 0 65-65c0-11-3-21-7-30-3-6-9-7-13-2l-5 8c-2 5 0 9 2 14 2 6 2 12 1 18a40 40 0 1 1-28-47l8-20c2-3 0-5-4-5-6-1-12-1-19-1ZM147 308c3-10 10-17 20-18l24-25c5-4 13 1 11 8l-28 31c1 5 1 9 2 12-5 4-10 2-14-4 1-5 2-9 0-13-7 1-10 5-15 9Z" />
              <circle className={css.hole} cx="875" cy="308" r="65" />
              <path className={css.spokes} d="M875 243v130M818.7 275.500l112.600 65M818.7 340.500l112.600-65" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
