import { useEffect, useRef, useState } from "react";
import "./HomePageMetodoTresPilares.css";

const pilares = [
  {
    titulo: "Fluxo e Objetivo",
    descricao:
      "Poupar com propósito: seu mapa de objetivos e o motivo forte por trás do plano.",
    destaque: true,
  },
  {
    titulo: "Diagnóstico e Comportamento",
    descricao:
      "Onde você está hoje e como você lida com dinheiro: o ponto de partida que define a abordagem certa para você.",
    destaque: false,
  },
  {
    titulo: "Proteção e Decisão",
    descricao:
      "Blindagem do que você já construiu e apoio para qualquer decisão financeira que aparecer no caminho.",
    destaque: false,
  },
];

function Card({ pilar, destaque = false }) {
  return (
    <article
      className={`metodo-card ${
        destaque ? "metodo-card-destaque" : "metodo-card-claro"
      }`}
    >
      <h3>{pilar.titulo}</h3>
      <p>{pilar.descricao}</p>
    </article>
  );
}

export default function HomePageMetodoTresPilares() {
  const carrosselRef = useRef(null);
  const indiceRef = useRef(0);
  const intervaloRef = useRef(null);

  const [indice, setIndice] = useState(0);

  const irParaCard = (novoIndice, comportamento = "smooth") => {
    const container = carrosselRef.current;

    if (!container) return;

    const primeiroCard = container.querySelector(".metodo-mobile-card");

    if (!primeiroCard) return;

    const larguraCard = primeiroCard.offsetWidth;
    const gap = 12;

    container.scrollTo({
      left: novoIndice * (larguraCard + gap),
      behavior: comportamento,
    });

    indiceRef.current = novoIndice;
    setIndice(novoIndice);
  };

  const atualizarIndice = () => {
    const container = carrosselRef.current;

    if (!container) return;

    const primeiroCard = container.querySelector(".metodo-mobile-card");

    if (!primeiroCard) return;

    const passo = primeiroCard.offsetWidth + 12;

    const novoIndice = Math.min(
      2,
      Math.max(0, Math.round(container.scrollLeft / passo))
    );

    indiceRef.current = novoIndice;
    setIndice(novoIndice);
  };

  useEffect(() => {
    const iniciar = () => {
      clearInterval(intervaloRef.current);

      if (window.innerWidth > 600) return;

      intervaloRef.current = setInterval(() => {
        const proximo = (indiceRef.current + 1) % pilares.length;

        irParaCard(proximo);
      }, 4500);
    };

    iniciar();

    window.addEventListener("resize", iniciar);

    return () => {
      clearInterval(intervaloRef.current);
      window.removeEventListener("resize", iniciar);
    };
  }, []);

  return (
    <section className="metodo-pilares">
      <div className="metodo-pilares-container">

        <header className="metodo-pilares-header">
          <span className="metodo-pilares-eyebrow">
            SEUS 3 PILARES
          </span>

          <h2>A estrutura do seu planejamento</h2>
        </header>

        {/* VERSÃO DESKTOP */}

        <div className="metodo-desktop">

          <Card pilar={pilares[0]} destaque />

          <div className="metodo-conexoes" aria-hidden="true">
            <span className="metodo-linha-central" />
            <span className="metodo-linha-horizontal" />
            <span className="metodo-linha-esquerda" />
            <span className="metodo-linha-direita" />
          </div>

          <div className="metodo-desktop-base">
            <Card pilar={pilares[1]} />
            <Card pilar={pilares[2]} />
          </div>

        </div>

        {/* VERSÃO MOBILE */}

        <div className="metodo-mobile">

          <div
            className="metodo-mobile-track"
            ref={carrosselRef}
            onScroll={atualizarIndice}
          >
            {pilares.map((pilar, index) => (
              <div className="metodo-mobile-item" key={index}>
                <Card pilar={pilar} destaque={index === 0} />
              </div>
            ))}
          </div>

          <div className="metodo-mobile-indicador">
            {pilares.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`metodo-dot ${
                  indice === index ? "ativo" : ""
                }`}
                aria-label={`Mostrar pilar ${index + 1}`}
                aria-current={indice === index ? "true" : undefined}
                onClick={() => irParaCard(index)}
              />
            ))}
          </div>

        </div>

        <a className="metodo-link" href="#/consultoria">
          Conhecer o método
        </a>

      </div>
    </section>
  );
}
