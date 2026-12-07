import { useEffect, useState } from "react";
import { natal } from "../data/natal";

// No Natal o tema escuro (verde-pinheiro) é o padrão, com preferência salva à parte.
const KEY = natal ? "meu-amor:tema-natal" : "meu-amor:tema";

export default function useTheme() {
  const [dark, setDark] = useState(() => {
    try {
      const salvo = localStorage.getItem(KEY);
      return salvo ? salvo === "escuro" : natal;
    } catch {
      return natal;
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
