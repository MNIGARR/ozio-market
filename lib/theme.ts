/** Rejim <html data-theme>-də saxlanır, rənglər globals.css-dədir.
 *  İstifadəçi seçim etməyibsə, cihazın öz rejimi götürülür. */
const KEY = "ozio-rejim";
const DARK = "(prefers-color-scheme: dark)";

/** <head>-də, səhifə çəkilməzdən əvvəl işləyir ki, qara rejimdə ağ ekran görünməsin. syncTheme ilə eyni məntiqdir. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${KEY}")}catch(e){}if(t!=="dark"&&t!=="light")t=matchMedia("${DARK}").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

const systemTheme = () => (matchMedia(DARK).matches ? "dark" : "light");

function syncTheme() {
  let saved: string | null = null;
  try { saved = localStorage.getItem(KEY); } catch {}
  document.documentElement.dataset.theme = saved === "dark" || saved === "light" ? saved : systemTheme();
}

export const isDark = () => document.documentElement.dataset.theme === "dark";

export function toggleTheme() {
  const next = isDark() ? "light" : "dark";
  // Seçim cihazın rejimi ilə üst-üstə düşürsə, saxlanmır: sayt yenə cihazı izləyir
  try { next === systemTheme() ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, next); } catch {}
  document.documentElement.dataset.theme = next;
}

/** Düymə, cihazın rejimi və ya başqa vərəqdəki seçim dəyişəndə xəbər verir */
export function watchTheme(fn: () => void) {
  const observer = new MutationObserver(fn);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  const media = matchMedia(DARK);
  media.addEventListener("change", syncTheme);
  addEventListener("storage", syncTheme);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", syncTheme);
    removeEventListener("storage", syncTheme);
  };
}
