import "./CursoPageBanner.css";

const markup = `
<section class="hero sub">
  <div class="wrap">

    <div class="txt">

      <span class="eyebrow">
        CURSO DIGITAL
      </span>

      <h1>
        Revolução Financeira
        <em>em 30 dias</em>
      </h1>

      <p class="lead">
        O método que uso com as minhas famílias de consultoria,
        em formato de curso, para você começar hoje.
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
        src="/assets/eb57d06a22b2.jpg"
      />
    </div>

  </div>
</section>
`;

export default function CursoPageBanner() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
