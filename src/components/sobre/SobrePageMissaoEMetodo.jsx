import { useEffect, useRef, useState } from "react";
import "./SobrePageMissaoEMetodo.css";

const cards = [
  {
    titulo: "Sonho precisa de data",
    descricao:
      "Sonhos sem planejamento são ilusão. Com valor e prazo, eles viram meta.",
  },
  {
    titulo: "Dinheiro em paz",
    descricao:
      "Quando a família fala de dinheiro com clareza, sobra espaço para o que importa.",
  },
  {
    titulo: "Educação financeira muda gerações",
    descricao:
      "O que muitos não aprenderam, ensino hoje para que os filhos aprendam em casa.",
  },
];

export default function SobrePageMissaoEMetodo() {
  const cardsRef = useRef(null);
  const [cardAtivo, setCardAtivo] = useState(0);

  // =========================================
  // CARROSSEL AUTOMÁTICO NO MOBILE
  // =========================================

  useEffect(() => {
    const intervalo = setInterval(() => {
      if (window.innerWidth > 600) return;

      setCardAtivo((atual) => {
        const proximo = (atual + 1) % cards.length;

        const container = cardsRef.current;

        if (container) {
          const card = container.children[proximo];

          if (card) {
            container.scrollTo({
              left: card.offsetLeft - container.offsetLeft,
              behavior: "smooth",
            });
          }
        }

        return proximo;
      });
    }, 4000);

    return () => clearInterval(intervalo);
  }, []);

  // =========================================
  // ATUALIZAR CARD ATIVO AO ARRASTAR
  // =========================================

  function atualizarCardAtivo() {
    const container = cardsRef.current;

    if (!container) return;

    const primeiroCard = container.children[0];

    if (!primeiroCard) return;

    const larguraCard = primeiroCard.getBoundingClientRect().width;
    const distancia = primeiroCard.offsetLeft;
    const gap = 14;

    const indice = Math.round(
      (container.scrollLeft - distancia) / (larguraCard + gap)
    );

    setCardAtivo(
      Math.max(0, Math.min(indice, cards.length - 1))
    );
  }

  // =========================================
  // NAVEGAR PELOS INDICADORES
  // =========================================

  function irParaCard(index) {
    const container = cardsRef.current;

    if (!container) return;

    const card = container.children[index];

    if (!card) return;

    container.scrollTo({
      left: card.offsetLeft - container.offsetLeft,
      behavior: "smooth",
    });

    setCardAtivo(index);
  }

  // =========================================
  // RENDERIZAÇÃO
  // =========================================

  return (
    <section className="missao-metodo">

      {/* =====================================
          MINHA MISSÃO
      ===================================== */}

      <div className="missao-metodo-missao">
        <div className="missao-metodo-container">

          <span className="missao-metodo-eyebrow">
            MINHA MISSÃO
          </span>

          <h2>
            <span className="missao-linha">
              Levar educação financeira para as famílias, para
            </span>

            <span className="missao-linha">
              que o dinheiro deixe de ser motivo de{" "}
              <span className="missao-destaque">
                discussão
              </span>{" "}
              e
            </span>

            <span className="missao-linha">
              passe a ser motivo de{" "}
              <span className="missao-destaque">
                alegria.
              </span>
            </span>
          </h2>

        </div>
      </div>

      {/* =====================================
          NO QUE EU ACREDITO
      ===================================== */}

      <div className="missao-metodo-crencas">
        <div className="missao-metodo-container">

          <span className="missao-metodo-eyebrow">
            NO QUE EU ACREDITO
          </span>

          <h3>
            O que guia o meu trabalho.
          </h3>

          {/* CARDS */}

          <div
            className="missao-metodo-cards"
            ref={cardsRef}
            onScroll={atualizarCardAtivo}
          >
            {cards.map((card, index) => (
              <article
                className="missao-metodo-card"
                key={index}
              >
                <h4>{card.titulo}</h4>

                <p>{card.descricao}</p>
              </article>
            ))}
          </div>

          {/* =================================
              INDICADORES DO CARROSSEL
          ================================= */}

          <div className="missao-metodo-indicadores">

            {cards.map((card, index) => (
              <button
                key={index}
                type="button"
                className={`missao-metodo-indicador ${
                  cardAtivo === index ? "ativo" : ""
                }`}
                onClick={() => irParaCard(index)}
                aria-label={`Ver card ${index + 1}: ${card.titulo}`}
                aria-current={
                  cardAtivo === index ? "true" : undefined
                }
              />
            ))}

          </div>

        </div>
      </div>

    </section>
  );
}
