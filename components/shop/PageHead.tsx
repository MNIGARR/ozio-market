import { Icon } from "./ui";
import css from "./Pages.module.css";
import ui from "./ui.module.css";

export type Tone = "market" | "plus" | "kupon" | "onlar";
export const toneIcon = { market: "bag", plus: "percent", kupon: "ticket", onlar: "gift" } as const;

/** Xidmətin ozio.az-dakı rəngi və nişanı */
export const Mark = ({ tone }: { tone: Tone }) => <i className={ui.mark}><Icon name={toneIcon[tone]} /></i>;

/** Kupon, Plus və 10-lar səhifələrinin başlığı. Rəng data-tone-dan gəlir, onu səhifənin özü qoyur. */
export default function PageHead({ tone, title, text, children }: { tone: Tone; title: string; text: string; children?: React.ReactNode }) {
  return (
    <header className={css.head}>
      <Mark tone={tone} />
      <h1>{title}</h1>
      <p>{text}</p>
      {children && <div className={css.actions}>{children}</div>}
    </header>
  );
}
