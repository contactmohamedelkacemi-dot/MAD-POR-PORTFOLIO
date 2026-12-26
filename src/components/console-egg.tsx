"use client";

import { useEffect } from "react";
import { site } from "@/data/site";

export default function ConsoleEgg() {
  useEffect(() => {
    const style = "font:bold 16px monospace;background:#2038d9;color:#faf5e8;padding:10px";
    const aliases = [site.brand, site.name.split(" ")[0]]
      .flatMap(name => [name, name.toLowerCase(), name.toUpperCase()])
      .filter(name => !(name in window));

    console.log("%cMAD ✳ You found the secret console. Type my first name and press Enter.", style);
    function surprise() {
      console.log("%c✳ Abra Kadabra! You summoned Mad.", style + ";color:#ffdb4e");
      return site.email;
    }
    for (const key of aliases) {
      Object.defineProperty(window, key, { configurable: true, get: surprise });
    }
    return () => {
      for (const key of aliases) {
        if (Object.getOwnPropertyDescriptor(window, key)?.get === surprise) Reflect.deleteProperty(window, key);
      }
    };
  }, []);
  return null;
}
