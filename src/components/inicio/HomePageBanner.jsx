import "./HomePageBanner.css";

const markup = `
<section class="hero">
  <div class="wrap">

    <div class="txt">

      <span class="eyebrow">
        PLANEJADOR FINANCEIRO
      </span>

      <h1>
        Eu realizo <em>sonhos.</em>
      </h1>

      <p class="lead">
        Planejamento financeiro pessoal para famílias que
        querem sair do aperto e construir patrimônio, com
        plano sob medida e acompanhamento de perto.
      </p>

      <div class="cta">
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

    <div class="photo">
      <img
        alt="Fernando Martins sorrindo, de terno, diante de parede de tijolos brancos"
        src="/assets/4bb2d9e3f384.jpg"
      />
    </div>

  </div>
</section>
`;

export default function HomePageBanner() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
