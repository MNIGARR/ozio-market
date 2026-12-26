import { money, type Status } from "./order";

/** Yolun bir ucu: kuryerin götürəcəyi və ya çatdıracağı yer */
export type End = { street: string; detail: string; name: string; phone: string };
export type Parcel = { no: string; at: number; status: Status; from: End; to: End; size: string; price: number; when: string; pay: string; note: string };

/** Nümunə tarif, iş saatı və gəlmə müddəti (dəqiqə): real şərtlərlə əvəz edin. */
export const sizes = [
  { id: "sened", name: "Sənəd", text: "Zərf, qovluq, açar", icon: "letter", price: 3 },
  { id: "baglama", name: "Bağlama", text: "10 kq-a qədər, skuterlə", icon: "box", price: 5 },
  { id: "yuk", name: "Yük", text: "200 kq-a qədər, maşınla", icon: "truck", price: 20 },
] as const;
export const courier: { hours: [number, number]; time: [number, number] } = { hours: [8, 24], time: [10, 15] };

export const sizeOf = (id: string) => sizes.find((s) => s.id === id);
export const endText = (e: End) => [e.street, e.detail].filter(Boolean).join(", ");

/** Kuryerə və ya WhatsApp-a göndəriləcək mətn */
export const parcelText = (p: Parcel) =>
  [
    `OZİO kuryer sifarişi ${p.no}: ${sizeOf(p.size)?.name}`,
    `Haradan: ${endText(p.from)}. ${p.from.name}, ${p.from.phone}`,
    `Hara: ${endText(p.to)}. ${p.to.name}, ${p.to.phone}`,
    `Vaxt: ${p.when}`,
    `Qiymət: ${money(p.price)} (${p.pay.toLocaleLowerCase("az")})`,
    p.note && `Qeyd: ${p.note}`,
  ].filter(Boolean).join("\n");
