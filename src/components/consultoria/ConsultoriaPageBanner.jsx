
import "./ConsultoriaPageBanner.css";

const markup = `
<section class="consultoria-hero">

  <div class="consultoria-hero-container">

    <!-- COLAGEM DE FOTOS DOS CLIENTES -->

    <div class="consultoria-hero-fotos">

      <div class="consultoria-hero-foto consultoria-hero-foto-colagem">
        <img
          src="/assets/planejamento_colagem_clientes.png"
          alt="Colagem de fotos de clientes e famílias atendidas na consultoria de planejamento financeiro"
        />
      </div>

      <span class="consultoria-hero-eyebrow-mobile">
        PLANEJAMENTO FINANCEIRO
      </span>

    </div>

    <!-- CONTEÚDO -->

    <div class="consultoria-hero-conteudo">

      <span class="consultoria-hero-eyebrow">
        PLANEJAMENTO FINANCEIRO
      </span>

      <h1>
        Um plano feito para a<br class="consultoria-desktop-break" />
        sua família e <span>um ano de</span><br class="consultoria-desktop-break" />
        <span>acompanhamento</span><br class="consultoria-desktop-break" />
        direto comigo.
      </h1>

      <p class="consultoria-hero-descricao">
        Junto com o plano, você aprende o porquê de cada
        <br />
        decisão, para poder decidir sozinho no futuro.
      </p>

      <div class="consultoria-hero-cta">
        <a
          class="btn lg wa"
          data-msg="consult"
          data-note="WhatsApp · WA-CONSULT"
          href="#"
          rel="noopener"
          target="_blank"
        >
          Quero meu Diagnóstico
        </a>
      </div>

    </div>

  </div>

</section>
`;

export default function ConsultoriaPageBanner() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
