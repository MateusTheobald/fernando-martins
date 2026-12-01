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

export default function HomePageMetodoTresPilares() {
  const carrosselRef = useRef(null);
  const intervaloRef = useRef(null);
  const [indice, setIndice] = useState(0);

  const irParaCard = (novoIndice) => {
    const container = carrosselRef.current;

    if (!container) return;

    const cards = container.querySelectorAll(".metodo-card");
    const card = cards[novoIndice];

    if (!card) return;

    container.scrollTo({
      left: card.offsetLeft - container.offsetLeft,
      behavior: "smooth",
    });

    setIndice(novoIndice);
  };

  // Atualiza o indicador quando o usuário desliza manualmente
  const atualizarIndice = () => {
    const container = carrosselRef.current;

    if (!container) return;

    const cards = container.querySelectorAll(".metodo-card");

    let maisProximo = 0;
    let menorDistancia = Infinity;

    cards.forEach((card, i) => {
      const distancia = Math.abs(
        card.offsetLeft - container.offsetLeft - container.scrollLeft
      );

      if (distancia < menorDistancia) {
        menorDistancia = distancia;
        maisProximo = i;
      }
    });

    setIndice(maisProximo);
  };

  // Carrossel automático no celular
  useEffect(() => {
    const iniciarCarrossel = () => {
      clearInterval(intervaloRef.current);

      if (window.innerWidth > 600) return;

      intervaloRef.current = setInterval(() => {
        setIndice((atual) => {
          const proximo = (atual + 1) % pilares.length;

          const container = carrosselRef.current;

          if (container) {
            const cards = container.querySelectorAll(".metodo-card");
            const card = cards[proximo];

            if (card) {
              container.scrollTo({
                left: card.offsetLeft - container.offsetLeft,
                behavior: "smooth",
              });
            }
          }

          return proximo;
        });
      }, 4500);
    };

    iniciarCarrossel();

    window.addEventListener("resize", iniciarCarrossel);

    return () => {
      clearInterval(intervaloRef.current);
      window.removeEventListener("resize", iniciarCarrossel);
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

        <div className="metodo-diagrama">

          <div
            className="metodo-carrossel"
            ref={carrosselRef}
            onScroll={atualizarIndice}
          >
            {pilares.map((pilar, index) => (
              <article
                key={index}
                className={`metodo-card ${
                  pilar.destaque
                    ? "metodo-card-destaque"
                    : "metodo-card-claro"
                }`}
              >
                <h3>{pilar.titulo}</h3>
                <p>{pilar.descricao}</p>
              </article>
            ))}
          </div>

          <div className="metodo-conector" aria-hidden="true">
            <span className="metodo-conector-esquerda"></span>
            <span className="metodo-conector-direita"></span>
          </div>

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
              onClick={() => irParaCard(index)}
            />
          ))}
        </div>

        <a className="metodo-link" href="#/consultoria">
          Conhecer o método
        </a>

      </div>
    </section>
  );
}
