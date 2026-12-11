import { createServerFn } from "@tanstack/react-start";
import type { HouseChat } from "./max-search";

// Proxies the existing official widget endpoint on мпжх.рф (same data as мпжх.рф/max/).
export const getHouseChats = createServerFn({ method: "GET" }).handler(
  async (): Promise<HouseChat[]> => {
    const res = await fetch("https://xn--f1aljz.xn--p1ai/maxjs/chats.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        Accept: "application/json",
      },
      body: new URLSearchParams({ inn: "3435116831" }).toString(),
    });
    if (!res.ok) throw new Error(`Сервис чатов ответил ошибкой ${res.status}`);
    const data: unknown = await res.json();
    const arr = Array.isArray(data) ? data : [];
    return arr
      .filter(
        (x): x is HouseChat => !!x && typeof x.id === "string" && typeof x.address === "string",
      )
      .map((x) => ({ id: x.id, address: x.address }));
  },
);
