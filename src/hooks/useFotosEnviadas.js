import { useCallback, useEffect, useState } from "react";

// Busca as fotos enviadas pelo site (guardadas no Vercel Blob).
export default function useFotosEnviadas() {
  const [fotos, setFotos] = useState([]);
  const [configurado, setConfigurado] = useState(null);

  const recarregar = useCallback(async () => {
    try {
      const res = await fetch("/api/fotos", { cache: "no-store" });
      if (!res.ok || !res.headers.get("content-type")?.includes("json")) throw new Error();
      const data = await res.json();
      setConfigurado(Boolean(data.configurado));
      setFotos(
        (data.fotos || []).map((f) => ({ id: f.url, src: f.url, thumb: f.url, enviada: true }))
      );
    } catch {
      setConfigurado(false);
    }
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  return { fotos, configurado, recarregar };
}
