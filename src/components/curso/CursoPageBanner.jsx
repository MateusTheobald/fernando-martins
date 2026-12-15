
import "./CursoPageBanner.css";

const markup = `
<section class="hero curso-hero">
  <div class="wrap">

    <div class="txt">

      <span class="eyebrow">
        CURSO DIGITAL
      </span>

      <h1>
        Revolução Financeira
        <br class="hero-desktop-break" />
        <em>em 30 dias</em>
      </h1>

      <p class="lead">
        Método criado com base no atendimento de
        mais de 500 famílias, em formato de curso,
        para você começar hoje.
      </p>

      <div class="cta">
        <a
          class="btn lg"
          href="#/revolucao-financeira"
        >
          Ver tudo sobre o curso
        </a>
      </div>

    </div>

    <div class="photo">
      <img
        alt="Fernando Martins com microfone"
        src="/assets/4bb2d9e3f384.jpg"
      />
    </div>

  </div>
</section>
`;

export default function CursoPageBanner() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
