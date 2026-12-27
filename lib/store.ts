"use client";

import { useSyncExternalStore } from "react";
import { productOf, venueOf } from "./catalog";
import { NO_CARDS, chestOf, heroOf, poolOf, stateOf, type Collection, type Size } from "./heroes";
import { MAX_QTY, choicesValid, couponOf, lineKey, type Address, type Line, type Order } from "./order";
import { sizeOf, type End, type Parcel } from "./parcel";

/** id: e-poçt və ya "Google", "Apple", "Facebook". Bu üç xidmət hələ qoşulmayıb, ona görə onlardan ad və e-poçt gəlmir. */
export type Account = { id: string; email: string; name: string; phone: string };

/** Server hələ yoxdur: səbət, ünvan, sifariş və hesablar bu brauzerdə saxlanır. Şifrə heç yerdə soruşulmur və saxlanmır. */
type State = {
  /** Yaddaş oxunana qədər false: səhifələr "boşdur" yazmağa tələsməsin */
  ready: boolean;
  lines: Line[];
  addresses: Address[];
  address: string;
  name: string;
  phone: string;
  coupon: string;
  orders: Order[];
  /** Kuryer sifarişləri. Ayrıca durur ki, ilk sifariş kuponuna təsir etməsin. */
  parcels: Parcel[];
  accounts: Account[];
  /** Daxil olmuş hesabın id-si, boşdursa qonaqdır */
  user: string;
  /** Gözləmə oyununun rekordu, metrlə */
  farthest: number;
  /** Qəhrəman kartları. Real istifadədə sandıq və endirim serverdə hesablanmalıdır: brauzerdəki məlumatı müştəri dəyişə bilər. */
  heroes: Collection;
};
const KEY = "ozio-magaza";
const EMPTY: State = { ready: false, lines: [], addresses: [], address: "", name: "", phone: "", coupon: "", orders: [], parcels: [], accounts: [], user: "", farthest: 0, heroes: NO_CARDS };

let state = EMPTY;
const listeners = new Set<() => void>();

const list = (v: unknown): any[] => (Array.isArray(v) ? v.filter((x) => x && typeof x === "object") : []);
const str = (v: unknown) => (typeof v === "string" ? v : "");
const end = (v: any): End => ({ street: str(v?.street), detail: str(v?.detail), name: str(v?.name), phone: str(v?.phone) });

/** Kataloq dəyişə bilər: artıq satılmayan məhsul və köhnə seçimlər səbətdən düşür. */
function cleanLines(value: unknown): Line[] {
  const seen = new Set<string>();
  return list(value).flatMap((l) => {
    const p = productOf(str(l.product));
    const choices = Array.isArray(l.choices) ? l.choices.filter((c: unknown) => typeof c === "string") : [];
    if (!p || p.out || !choicesValid(p, choices) || !Number.isInteger(l.qty) || l.qty < 1) return [];
    const key = lineKey(p.id, choices);
    if (seen.has(key)) return [];
    seen.add(key);
    return [{ key, product: p.id, choices, qty: Math.min(MAX_QTY, l.qty) }];
  });
}

const whole = (v: unknown) => (Number.isInteger(v) && (v as number) > 0 ? (v as number) : 0);
/** Siyahıdan çıxarılan qəhrəmanın kartı da düşür */
function cleanHeroes(v: any): Collection {
  const seen = new Set<string>();
  const cards = list(v?.cards).filter((c) => heroOf(c.id) && !seen.has(c.id) && seen.add(c.id)).map((c) => ({ id: str(c.id), at: whole(c.at), on: whole(c.on) }));
  return { cards, small: whole(v?.small), big: whole(v?.big), extra: whole(v?.extra) };
}

function read(): State {
  let saved: any = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {}; } catch {}
  const addresses = list(saved.addresses).filter((a) => a.id && a.street).map((a) => ({ id: str(a.id), street: str(a.street), flat: str(a.flat), entrance: str(a.entrance), note: str(a.note) }));
  const accounts = list(saved.accounts).filter((a) => a.id && typeof a.id === "string").map((a) => ({ id: a.id as string, email: str(a.email), name: str(a.name), phone: str(a.phone) }));
  return {
    ready: true,
    lines: cleanLines(saved.lines),
    addresses,
    address: addresses.some((a) => a.id === saved.address) ? saved.address : (addresses[0]?.id ?? ""),
    name: str(saved.name),
    phone: str(saved.phone),
    coupon: couponOf(str(saved.coupon))?.code ?? "",
    orders: list(saved.orders).filter((o) => o.no && venueOf(o.venue) && Array.isArray(o.lines) && o.totals),
    parcels: list(saved.parcels).filter((p) => str(p.no) && sizeOf(p.size) && typeof p.price === "number").map((p) => ({ ...p, from: end(p.from), to: end(p.to) })),
    accounts,
    user: accounts.some((a) => a.id === saved.user) ? saved.user : "",
    farthest: Number.isInteger(saved.farthest) && saved.farthest > 0 ? saved.farthest : 0,
    heroes: cleanHeroes(saved.heroes),
  };
}

const tell = () => listeners.forEach((fn) => fn());
function set(next: Partial<State>) {
  state = { ...snapshot(), ...next };
  const { ready, ...rest } = state;
  try { localStorage.setItem(KEY, JSON.stringify(rest)); } catch {}
  tell();
}
function snapshot() {
  if (!state.ready) state = read();
  return state;
}
const onStorage = (e: StorageEvent) => {
  if (e.key !== KEY && e.key !== null) return;
  state = read();
  tell();
};
function subscribe(fn: () => void) {
  if (!listeners.size) addEventListener("storage", onStorage);
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
    if (!listeners.size) removeEventListener("storage", onStorage);
  };
}

export const useStore = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);

/** Dəqiqədə bir yenilənən vaxt. Serverdə 0-dır, çünki orada istifadəçinin "indi"si bilinmir. */
export const useNow = () =>
  useSyncExternalStore(
    (fn) => { const t = setInterval(fn, 15e3); return () => clearInterval(t); },
    () => Math.floor(Date.now() / 60e3) * 60e3,
    () => 0,
  );

/* Əməllər ------------------------------------------------------------------ */

export function addLine(product: string, choices: string[] = [], qty = 1) {
  const { lines } = snapshot();
  const key = lineKey(product, choices);
  const old = lines.find((l) => l.key === key);
  set({ lines: old ? lines.map((l) => (l === old ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l)) : [...lines, { key, product, choices, qty: Math.min(MAX_QTY, qty) }] });
}
export const setQty = (key: string, qty: number) =>
  set({ lines: snapshot().lines.flatMap((l) => (l.key !== key ? [l] : qty > 0 ? [{ ...l, qty: Math.min(MAX_QTY, qty) }] : [])) });
export const clearVenue = (venue: string) => set({ lines: snapshot().lines.filter((l) => productOf(l.product)?.venue !== venue) });

export function saveAddress(a: Omit<Address, "id"> & { id?: string }) {
  const { addresses } = snapshot();
  const id = a.id ?? `u${Date.now().toString(36)}`;
  const next = { ...a, id };
  set({ addresses: a.id ? addresses.map((x) => (x.id === id ? next : x)) : [...addresses, next], address: id });
}
export const pickAddress = (id: string) => set({ address: id });
export function removeAddress(id: string) {
  const s = snapshot();
  const addresses = s.addresses.filter((a) => a.id !== id);
  set({ addresses, address: s.address === id ? (addresses[0]?.id ?? "") : s.address });
}
export function saveContact(name: string, phone: string) {
  const { accounts, user } = snapshot();
  set({ name, phone, accounts: accounts.map((a) => (a.id === user ? { ...a, name, phone } : a)) });
}
export function saveFarthest(farthest: number) {
  if (farthest > snapshot().farthest) set({ farthest });
}
export const pickCoupon = (coupon: string) => set({ coupon });

export const hasAccount = (id: string) => snapshot().accounts.some((a) => a.id === id);
export const signUp = ({ email, name, phone }: Omit<Account, "id">) =>
  set({ accounts: [...snapshot().accounts, { id: email, email, name, phone }], user: email, name, phone });
/** Hesabda ad və ya nömrə yoxdursa, sifarişdə yazılan qalır. */
export function signIn(id: string) {
  const s = snapshot();
  const old = s.accounts.find((a) => a.id === id);
  const now = { id, email: old?.email ?? "", name: old?.name || s.name, phone: old?.phone || s.phone };
  set({ accounts: [...s.accounts.filter((a) => a.id !== id), now], user: id, name: now.name, phone: now.phone });
}
/** Ad və nömrə hesabda qalır. Ünvan və sifarişlər brauzerindir, çünki hesabsız da sifariş vermək olur. */
export const signOut = () => set({ user: "", name: "", phone: "" });

const nextNo = (prefix: string, old: { no: string }[]) => `${prefix}-${Math.max(1000, ...old.map((o) => Number(o.no.replace(/\D/g, "")) || 0)) + 1}`;

export function placeOrder(order: Omit<Order, "no" | "at" | "status">) {
  const s = snapshot();
  const no = nextNo("OZ", s.orders);
  set({
    orders: [{ ...order, no, at: Date.now(), status: "qebul" }, ...s.orders],
    lines: s.lines.filter((l) => productOf(l.product)?.venue !== order.venue),
    coupon: order.coupon ? "" : s.coupon,
  });
  return no;
}
export function callCourier(parcel: Omit<Parcel, "no" | "at" | "status">) {
  const { parcels } = snapshot();
  const no = nextNo("KR", parcels);
  set({ parcels: [{ ...parcel, no, at: Date.now(), status: "qebul" }, ...parcels] });
  return no;
}
export function setStatus(no: string, status: Order["status"]) {
  const { orders, parcels } = snapshot();
  const put = <T extends { no: string }>(all: T[]) => all.map((o) => (o.no === no ? { ...o, status } : o));
  set({ orders: put(orders), parcels: put(parcels) });
}

/* Qəhrəmanlar -------------------------------------------------------------- */

/** Yalnız çatdırılan sifarişlər sayılır: ləğv edilən sifariş sandıq vermir. */
export const deliveredOf = (orders: Order[]) => orders.filter((o) => o.status === "catdirildi").length;

/** Kart animasiyadan əvvəl yaddaşa yazılır: pəncərəni bağlayıb yenidən açmaqla başqa kart almaq olmur. */
export function openChest(size: Size): string | null {
  const { heroes, orders } = snapshot();
  const now = Date.now();
  const pool = poolOf(size, heroes, now);
  if (!chestOf(size, heroes, deliveredOf(orders)).ready || !pool.length) return null;
  const { id } = pool[Math.floor(Math.random() * pool.length)];
  set({ heroes: { ...heroes, [size]: heroes[size] + 1, cards: [{ id, at: now, on: 0 }, ...heroes.cards.filter((c) => c.id !== id)] } });
  return id;
}
export function activateCard(id: string) {
  const { heroes } = snapshot();
  const now = Date.now();
  set({ heroes: { ...heroes, cards: heroes.cards.map((c) => (c.id === id && stateOf(c, now) === "ready" ? { ...c, on: now } : c)) } });
}
/** Nümunə rejimi üçün: sifariş vermədən sandıqları göstərmək */
export const addDemoOrders = (n: number) => set({ heroes: { ...snapshot().heroes, extra: snapshot().heroes.extra + n } });
export const resetHeroes = () => set({ heroes: NO_CARDS });

/** Sifarişi səbətə qaytarır. Artıq satılmayan məhsulların adını qaytarır. */
export function repeatOrder(order: Order): string[] {
  const ok = cleanLines(order.lines);
  ok.forEach((l) => addLine(l.product, l.choices, l.qty));
  return order.lines.filter((l) => !ok.some((x) => x.key === l.key)).map((l) => l.name);
}
