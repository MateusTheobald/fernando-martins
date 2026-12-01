
import "./ConsultoriaPageBanner.css";

const markup = `
<section class="consultoria-hero">

  <div class="consultoria-hero-container">

    <!-- COLAGEM DE FOTOS -->

    <div class="consultoria-hero-fotos">

      <div class="consultoria-hero-foto consultoria-hero-foto-1">
        <img
          src="/assets/consultoria-familia-1.webp"
          alt="Fernando em reunião online com uma família"
        />
      </div>

      <div class="consultoria-hero-foto consultoria-hero-foto-2">
        <img
          src="/assets/consultoria-familia-2.webp"
          alt="Fernando conversando com clientes em reunião online"
        />
      </div>

      <div class="consultoria-hero-foto consultoria-hero-foto-3">
        <img
          src="/assets/consultoria-familia-3.webp"
          alt="Fernando em acompanhamento com uma família"
        />
      </div>

      <!-- IDENTIFICAÇÃO MOBILE -->

      <span class="consultoria-hero-eyebrow-mobile">
        PLANEJAMENTO FINANCEIRO
      </span>

      <p class="consultoria-hero-descricao-mobile">
        Junto com o plano, você aprende o porquê de cada decisão,
        para poder decidir sozinho no futuro.
      </p>

      <!-- LEGENDA DESKTOP -->

      <div class="consultoria-hero-legenda">
        Famílias que já deram data aos seus sonhos
      </div>

    </div>

    <!-- CONTEÚDO -->

    <div class="consultoria-hero-conteudo">

      <span class="consultoria-hero-eyebrow">
        PLANEJAMENTO FINANCEIRO
      </span>

      <h1>
        Um plano feito para a sua família e
        <span> um ano de acompanhamento </span>
        direto comigo.
      </h1>

      <p class="consultoria-hero-descricao">
        Junto com o plano, você aprende o porquê de cada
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
