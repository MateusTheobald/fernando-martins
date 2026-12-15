
import { useEffect, useRef } from "react";
import "./VendasPageBanner.css";

export default function VendasPageBanner() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    const shouldPlayWithSound =
      sessionStorage.getItem("playRevolutionVideoWithSound") === "true";

    if (shouldPlayWithSound) {
      sessionStorage.removeItem("playRevolutionVideoWithSound");

      video.muted = false;
      video.volume = 1;

      video.play().catch(() => {
        // Se o navegador bloquear o áudio, tenta iniciar sem som.
        video.muted = true;
        video.play().catch(() => {});
      });
    }
  }, []);

  return (
    <section className="vendas-banner">
      <div className="vendas-banner-container">

        <div className="vendas-banner-conteudo">
          <span className="vendas-banner-eyebrow">
            QUERO COMEÇAR
          </span>

          <h1>
            Organize suas
            <br />
            finanças <span>em 30 dias</span>
          </h1>

          <p>
            Método criado com base em mais de 500 famílias atendidas.
            Você pode começar a sua revolução agora.
          </p>

          <a
            className="btn lg eduzz"
            data-note="Eduzz (nova aba), cupom REVOLUCAO30"
            href="#"
            rel="noopener"
            target="_blank"
          >
            Quero começar agora
          </a>
        </div>

        <div className="vendas-banner-video">
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="auto"
          >
            <source src="/videos/video.mp4" type="video/mp4" />
            Seu navegador não suporta vídeos.
          </video>
        </div>

      </div>
    </section>
  );
}
