import "./CursoPageBanner.css";

export default function CursoPageBanner() {
  return (
    <section class="hero curso-hero">
      <div class="hero-content">
        <span class="hero-eyebrow">
          PLANEJAMENTO FINANCEIRO
        </span>

        <h1>
          Revolução<br class="hero-desktop-break" />
          Financeira <em>em 30</em><br class="hero-desktop-break" />
          <em>dias</em>
        </h1>

        <p>
          Transforme sua relação com o dinheiro e aprenda a organizar
          sua vida financeira com um método simples e prático.
        </p>

        <a href="#/revolucao-financeira" class="hero-button">
          Quero transformar minha vida financeira
        </a>
      </div>

      <div class="hero-image">
        <img
          src="/assets/4bb2d9e3f384.jpg"
          alt="Revolução Financeira em 30 dias"
        />
      </div>
    </section>
  );
}
