import { createContext, useContext, useEffect } from "react";

export const PausaFundo = createContext(false);

export function useReproducao(ref, ativo) {
  const pausado = useContext(PausaFundo);

  useEffect(() => {
    const video = ref.current;
    if (!video || !ativo || pausado) return;

    function atualizar() {
      if (document.hidden) {
        video.pause();
      } else {
        video.play().catch((erro) => {
          if (erro.name === "NotAllowedError") {
            document.addEventListener("pointerdown", atualizar, { once: true });
          }
        });
      }
    }

    atualizar();
    document.addEventListener("visibilitychange", atualizar);
    return () => {
      document.removeEventListener("pointerdown", atualizar);
      document.removeEventListener("visibilitychange", atualizar);
      video.pause();
    };
  }, [ref, ativo, pausado]);
}
