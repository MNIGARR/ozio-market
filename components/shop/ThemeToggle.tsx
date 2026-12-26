"use client";

import { useSyncExternalStore } from "react";
import { isDark, toggleTheme, watchTheme } from "@/lib/theme";
import { Icon } from "./ui";
import css from "./Frame.module.css";
import ui from "./ui.module.css";

/** Hər iki ikon HTML-dədir, hansının görünəcəyini CSS seçir: səhifə açılanda ikon dəyişib gözə dəymir. */
export default function ThemeToggle() {
  const dark = useSyncExternalStore(watchTheme, isDark, () => false);
  return (
    <button type="button" className={`${ui.round} ${css.theme}`} onClick={toggleTheme} aria-pressed={dark} aria-label="Qara rejim" title="Qara rejim">
      <Icon name="moon" /><Icon name="sun" />
    </button>
  );
}
