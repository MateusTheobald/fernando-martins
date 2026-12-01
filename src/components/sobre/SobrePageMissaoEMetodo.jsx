
import "./SobrePageMissaoEMetodo.css";

const markup = `
<section class="missao-metodo">

  <div class="missao-metodo-missao">
    <div class="missao-metodo-container">

      <span class="missao-metodo-eyebrow">
        MINHA MISSÃO
      </span>

      <h2>
        Levar educação financeira para as famílias, para
        que o dinheiro deixe de ser motivo de
        <span>discussão</span> e passe a ser motivo de
        <span>alegria.</span>
      </h2>

    </div>
  </div>

  <div class="missao-metodo-crencas">
    <div class="missao-metodo-container">

      <span class="missao-metodo-eyebrow">
        NO QUE EU ACREDITO
      </span>

      <h3>O que guia o meu trabalho.</h3>

      <div class="missao-metodo-cards">

        <article class="missao-metodo-card">
          <h4>Sonho precisa de data</h4>
          <p>
            Sonhos sem planejamento são ilusão.
            Com valor e prazo, eles viram meta.
          </p>
        </article>

        <article class="missao-metodo-card">
          <h4>Dinheiro em paz</h4>
          <p>
            Quando a família fala de dinheiro com clareza,
            sobra espaço para o que importa.
          </p>
        </article>

        <article class="missao-metodo-card">
          <h4>Educação financeira muda gerações</h4>
          <p>
            O que muitos não aprenderam, ensino hoje
            para que os filhos aprendam em casa.
          </p>
        </article>

      </div>

    </div>
  </div>

</section>
`;

export default function SobrePageMissaoEMetodo() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
