"use client";

import { addressText } from "@/lib/order";
import { useStore } from "@/lib/store";
import { useDialogs } from "./Frame";
import { Icon } from "./ui";
import css from "./Home.module.css";

export default function HeroAddress() {
  const { addresses, address } = useStore();
  const { openAddress } = useDialogs();
  const place = addresses.find((a) => a.id === address);
  return (
    <button type="button" className={css.address} onClick={() => openAddress()}>
      <Icon name="pin" /><span>{place ? addressText(place) : "Çatdırılma ünvanını yazın"}</span>
    </button>
  );
}
