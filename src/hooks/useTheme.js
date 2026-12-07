import { useEffect, useState } from "react";

const KEY = "meu-amor:tema";

export default function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem(KEY) === "escuro";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem(KEY, dark ? "escuro" : "claro");
    } catch {
      /* navegação privada: tudo bem não salvar */
    }
  }, [dark]);

  return [dark, setDark];
}
