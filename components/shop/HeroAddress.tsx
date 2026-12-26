"use client";

import { addressText } from "@/lib/order";
import { useStore } from "@/lib/store";
import { useDialogs } from "./Frame";
import { Icon } from "./ui";
import ui from "./ui.module.css";

/** Seçilmiş ünvanı göstərir, basanda ünvan pəncərəsini açır */
export default function HeroAddress({ className }: { className: string }) {
  const { addresses, address } = useStore();
  const { openAddress } = useDialogs();
  const place = addresses.find((a) => a.id === address);
  return (
    <button type="button" className={`${ui.btn} ${className}`} onClick={() => openAddress()}>
      <Icon name="pin" /><span>{place ? addressText(place) : "Ünvanı yaz"}</span>
    </button>
  );
}
