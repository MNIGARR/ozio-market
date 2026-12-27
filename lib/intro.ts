export const INTRO_KEY = "ozio-acilis";

/** <head>-də, səhifə çəkilməzdən əvvəl işləyir: bu vərəqdə sayt ilk dəfə açılırsa, açılış səhnəsini (components/shop/Intro.tsx) yandırır.
 *  JavaScript işləməyəndə və cihazda hərəkət azaldılanda səhnə heç görünmür. */
export const introScript = `(function(){try{if(!sessionStorage.getItem("${INTRO_KEY}")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro=""}catch(e){}})()`;
