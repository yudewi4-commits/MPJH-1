import { useEffect, useState } from "react";

const KEY = "mpjh-a11y";
export function useVisionMode() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    setOn(localStorage.getItem(KEY) === "1");
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("a11y", on);
  }, [on]);
  const toggle = () =>
    setOn((v) => {
      localStorage.setItem(KEY, v ? "0" : "1");
      return !v;
    });
  return { on, toggle };
}
