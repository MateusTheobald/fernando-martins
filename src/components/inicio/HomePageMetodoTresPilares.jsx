
import "./HomePageMetodoTresPilares.css";

const markup = `
<section class="metodo-pilares">
  <div class="metodo-pilares-container">

    <header class="metodo-pilares-header">
      <span class="metodo-pilares-eyebrow">SEUS 3 PILARES</span>
      <h2>A estrutura do seu planejamento</h2>
    </header>

    <div class="metodo-diagrama">

      <div class="metodo-card metodo-card-destaque">
        <span class="metodo-numero">01</span>
        <h3>Fluxo e Objetivo</h3>
        <p>
          Poupar com propósito: seu mapa de objetivos e o motivo
          forte por trás do plano.
        </p>
      </div>

      <div class="metodo-conector" aria-hidden="true">
        <span class="metodo-conector-esquerda"></span>
        <span class="metodo-conector-direita"></span>
      </div>

      <div class="metodo-base">

        <article class="metodo-card metodo-card-claro">
          <span class="metodo-numero">02</span>
          <h3>Diagnóstico e Comportamento</h3>
          <p>
            Onde você está hoje e como você lida com dinheiro:
            o ponto de partida que define a abordagem certa para você.
          </p>
        </article>

        <article class="metodo-card metodo-card-claro">
          <span class="metodo-numero">03</span>
          <h3>Proteção e Decisão</h3>
          <p>
            Blindagem do que você já construiu e apoio para qualquer
            decisão financeira que aparecer no caminho.
          </p>
        </article>

      </div>
    </div>

    <div class="metodo-mobile-indicador" aria-hidden="true">
      <span class="metodo-dot ativo"></span>
      <span class="metodo-dot"></span>
      <span class="metodo-dot"></span>
    </div>

    <a class="metodo-link" href="#/consultoria">
      Conhecer o método
    </a>

  </div>
</section>
`;

export default function HomePageMetodoTresPilares() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
