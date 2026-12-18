import { useEffect, useRef, useState } from "react";

export function usePlaylist() {
  const [faixas, setFaixas] = useState(() =>
    window.portfolio.musicas.map((faixa) => ({ ...faixa, id: faixa.src, tag: "MP3" }))
  );
  const urls = useRef([]);

  useEffect(() => {
    const criadas = urls.current;
    return () => criadas.forEach((url) => URL.revokeObjectURL(url));
  }, []);

  function adicionar(arquivos) {
    const novas = Array.from(arquivos, (arquivo) => {
      const src = URL.createObjectURL(arquivo);
      urls.current.push(src);
      return { id: src, src, title: arquivo.name.replace(/\.[^.]+$/, ""), tag: "LOCAL" };
    });
    setFaixas((anteriores) => [...anteriores, ...novas]);
  }

  return { faixas, adicionar };
}
