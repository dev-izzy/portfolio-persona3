import { useContext, useRef, useState } from "react";
import { PausaFundo, useReproducao } from "../../js/background-video";

export default function BgVideo({ src, poster, intro }) {
  const pausado = useContext(PausaFundo);
  const abertura = useRef(null);
  const fundo = useRef(null);
  const [mostrarIntro, setMostrarIntro] = useState(Boolean(intro) && !pausado);
  const [iniciarLoop, setIniciarLoop] = useState(!mostrarIntro);

  useReproducao(abertura, !iniciarLoop);
  useReproducao(fundo, iniciarLoop);

  return (
    <>
      <video
        id="menu-loop"
        className="background-video"
        ref={fundo}
        poster={poster}
        src={src}
        onPlaying={() => setMostrarIntro(false)}
        muted loop playsInline preload="auto" aria-hidden="true"
      />
      {mostrarIntro && (
        <video
          id="menu-abertura"
          className="background-video"
          ref={abertura}
          src={intro}
          onEnded={() => setIniciarLoop(true)}
          onError={() => setIniciarLoop(true)}
          muted playsInline preload="auto" aria-hidden="true"
        />
      )}
    </>
  );
}
