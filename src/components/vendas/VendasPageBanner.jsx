
import "./VendasPageBanner.css";

const YOUTUBE_VIDEO_ID = "kcMzcyynCGs";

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
          <iframe
            src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=1&playsinline=1&rel=0`}
            title="Apresentação do método Revolução Financeira"
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

      </div>
    </section>
  );
}
