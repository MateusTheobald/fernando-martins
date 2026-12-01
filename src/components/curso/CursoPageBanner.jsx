import "./CursoPageBanner.css";

const markup = `
<section class="curso-hero">
  <div class="curso-hero-conteudo">

    <span class="curso-hero-eyebrow">CURSO DIGITAL</span>

    <h1>
      Revolução Financeira
      <span>em 30 dias</span>
    </h1>

    <p>
      Método criado com base em mais de 500 famílias atendidas,
      e você pode começar a sua revolução agora.
    </p>

    <a
      class="curso-hero-botao"
      href="#/revolucao-financeira"
    >
      Ver tudo sobre o curso
    </a>

  </div>

  <div class="curso-hero-foto">
    <img
      src="/assets/eb57d06a22b2.jpg"
      alt="Fernando Martins"
    />
  </div>
</section>
`;

export default function CursoPageBanner() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
