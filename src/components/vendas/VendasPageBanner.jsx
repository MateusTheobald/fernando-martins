import "./VendasPageBanner.css";

export default function VendasPageBanner() {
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
            autoPlay
            muted
            loop
            playsInline
            controls
            preload="metadata"
          >
            <source src="/videos/video.mp4" type="video/mp4" />
            Seu navegador não suporta vídeos.
          </video>
        </div>

      </div>
    </section>
  );
}
