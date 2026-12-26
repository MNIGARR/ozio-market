import { isOpen, slotsOf, type Hours } from "@/lib/order";
import ui from "./ui.module.css";

const NOW = "indi";
const nowText = ({ time }: Hours) => `İndi, ${time.join("–")} dəqiqəyə`;

/** Seçimin sifarişdə görünən mətni. Bağlıdırsa və ya seçilmiş aralıq keçibsə, boşdur. at: 0 olanda vaxt hələ bilinmir. */
export function whenText(place: Hours, at: number, picked: string) {
  if (!picked || picked === NOW) return !at || isOpen(place, at) ? nowText(place) : "";
  return slotsOf(place, at).some((d) => d.slots.some((s) => `${d.day}, ${s}` === picked)) ? picked : "";
}

/** "İndi" və yarımsaatlıq aralıqlar */
export default function When({ place, at, picked, onPick, ...rest }: { place: Hours; at: number; picked: string; onPick: (v: string) => void; id?: string; "aria-label": string }) {
  const open = !at || isOpen(place, at);
  const value = whenText(place, at, picked);
  return (
    <select className={ui.select} value={value === nowText(place) ? NOW : value} onChange={(e) => onPick(e.target.value)} {...rest}>
      {open ? <option value={NOW}>{nowText(place)}</option> : <option value="" disabled>Vaxt seçin</option>}
      {at > 0 && slotsOf(place, at).map((d) => <optgroup key={d.day} label={d.day}>{d.slots.map((s) => <option key={s} value={`${d.day}, ${s}`}>{d.day}, {s}</option>)}</optgroup>)}
    </select>
  );
}
