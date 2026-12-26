"use client";

import { addressText } from "@/lib/order";
import { useStore } from "@/lib/store";
import { useDialogs } from "./Frame";
import { Icon } from "./ui";
import css from "./Home.module.css";
import ui from "./ui.module.css";

export default function HeroAddress() {
  const { addresses, address } = useStore();
  const { openAddress } = useDialogs();
  const place = addresses.find((a) => a.id === address);
  return (
    <button type="button" className={`${place ? ui.ghost : ui.btn} ${css.address}`} onClick={() => openAddress()}>
      <Icon name="pin" /><span>{place ? addressText(place) : "Çatdırılma ünvanını yazın"}</span>
    </button>
  );
}
