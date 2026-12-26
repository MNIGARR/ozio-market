"use client";
import { useEffect, useState } from "react";
import { Icon } from "../_ui/kit";

/** Yaşlı istifadəçi üçün: bütün ölçülər rem olduğuna görə kök yazını böyütmək kifayətdir */
export default function BigText({ className }: { className?: string }) {
  const [big, setBig] = useState(false);
  useEffect(() => {
    document.documentElement.style.fontSize = big ? "19px" : "";
    return () => { document.documentElement.style.fontSize = ""; };
  }, [big]);
  return <button type="button" className={className} aria-pressed={big} onClick={() => setBig(!big)}><Icon name="text" />Böyük yazı</button>;
}
