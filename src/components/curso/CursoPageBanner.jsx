import "./CursoPageBanner.css";

const markup = `
<section class="hero sub">
  <div class="wrap">

    <div class="txt">
      <span class="eyebrow">CURSO DIGITAL</span>

      <h1>
        Revolução Financeira
        <span>em 30 dias</span>
      </h1>

      <p class="lead">
        Método criado com base em mais de 500 famílias atendidas,
        e você pode começar a sua revolução agora.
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
        alt="Fernando Martins"
        src="/assets/eb57d06a22b2.jpg"
      />
    </div>

  </div>
</section>
`;

export default function CursoPageBanner() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
