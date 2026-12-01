import "./SobrePageHistoria.css";

const markup = `
<section class="sobre-historia">

  <div class="sobre-historia__container">

    <div class="sobre-historia__texto">

      <span class="sobre-historia__eyebrow">
        MINHA HISTÓRIA
      </span>

      <h2>
        Eu vivi isso dentro de casa.
      </h2>

      <p>
        Cresci numa casa em que nunca faltou o essencial.
        Meus pais sempre quiseram dar o melhor para nós.
        Mesmo assim, vivíamos a mesma novela todo ano:
        o orçamento ficava negativo durante meses, o PLR chegava,
        zerava a conta, e tudo voltava a ficar negativo.
      </p>

      <p>
        Até que eu e meu irmão começamos a organizar as finanças
        de casa. Planejamos tudo e transformamos os nossos sonhos
        em planejamento. O cenário mudou e o ciclo foi quebrado.
      </p>

      <p>
        Anos depois, surgiu a oportunidade de trabalhar na área.
        Ali percebi que podia fazer algo de que gostava e ajudar
        pessoas: primeiro uma, depois uma família, e hoje uma
        geração que nunca aprendeu educação financeira.
      </p>

      <p>
        Então veio a minha virada: deixei o emprego como mecânico
        de manutenção para me dedicar por inteiro ao planejamento
        financeiro pessoal. Decidi apostar em mim e nas famílias
        que eu poderia ajudar.
      </p>

    </div>

    <div class="sobre-historia__cards">

      <article class="sobre-historia__card sobre-historia__card--quote">

        <span class="sobre-historia__aspas">“</span>

        <p>
          A vida não é só pagar boletos. Todos temos sonhos,
          mas sonhos sem planejamento são ilusão.
        </p>

      </article>

      <article class="sobre-historia__card sobre-historia__card--ajuda">

        <h3>Quem eu ajudo</h3>

        <p>
          Famílias que buscam equilíbrio financeiro e querem
          fazer algo diferente para ter resultados diferentes.
        </p>

      </article>

    </div>

  </div>

</section>
`;

export default function SobrePageHistoria() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
