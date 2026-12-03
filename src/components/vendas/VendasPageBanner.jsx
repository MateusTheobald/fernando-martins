
import "./VendasPageBanner.css";

const YOUTUBE_VIDEO_ID = "COLOQUE_O_ID_DO_VIDEO";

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

          <div className="vendas-banner-conteudo">
            <span className="vendas-banner-eyebrow">
            Quero começar agora
            </span>
          </a>
        </div>

        <div className="vendas-banner-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=0&modestbranding=1&rel=0&playsinline=1`}
            title="Apresentação do método Revolução Financeira"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>

      </div>
    </section>
  );
}
