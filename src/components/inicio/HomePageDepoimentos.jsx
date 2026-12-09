
import "./HomePageDepoimentos.css";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

const depoimentos = [
  {
    texto:
      "Espaço demonstrativo reservado para compartilhar uma experiência de organização financeira e planejamento familiar.",
    autor: "Participante anônimo",
    inicial: "A",
  },
  {
    texto:
      "Espaço demonstrativo reservado para compartilhar uma experiência de conquista de objetivos e transformação financeira.",
    autor: "Participante anônimo",
    inicial: "M",
  },
  {
    texto:
      "Espaço demonstrativo reservado para compartilhar uma experiência de acompanhamento e construção de patrimônio.",
    autor: "Participante anônimo",
    inicial: "F",
  },
];

const TOTAL = depoimentos.length;
const INDICE_INICIAL = TOTAL;

const slides = [
  ...depoimentos,
  ...depoimentos,
  ...depoimentos,
].map((depoimento, posicao) => ({
  ...depoimento,
  posicao,
}));

export default function HomePageDepoimentos() {
  const [indice, setIndice] = useState(INDICE_INICIAL);

  const trackRef = useRef(null);
  const indiceRef = useRef(INDICE_INICIAL);
  const intervaloRef = useRef(null);
  const fallbackRef = useRef(null);
  const animandoRef = useRef(false);

  // Posiciona o card selecionado no centro da área visível
  const posicionarCard = useCallback((numero, animar = true) => {
    const track = trackRef.current;

    if (!track) return;

    const viewport = track.parentElement;
    const cards = track.querySelectorAll(".depoimento-card");
    const card = cards[numero];

    if (!viewport || !card) return;

    const destino =
      card.offsetLeft -
      (viewport.clientWidth - card.offsetWidth) / 2;

    track.style.transition = animar
      ? "transform .75s ease"
      : "none";

    track.style.transform = `translate3d(${-destino}px, 0, 0)`;
  }, []);

  // Limpa o temporizador de segurança
  const limparFallback = useCallback(() => {
    if (fallbackRef.current) {
      clearTimeout(fallbackRef.current);
      fallbackRef.current = null;
    }
  }, []);

  // Finaliza a animação e reposiciona o carrossel quando necessário
  const finalizarTransicao = useCallback(() => {
    limparFallback();

    let novoIndice = indiceRef.current;

    if (novoIndice >= TOTAL * 2) {
      novoIndice -= TOTAL;
    } else if (novoIndice < TOTAL) {
      novoIndice += TOTAL;
    }

    if (novoIndice !== indiceRef.current) {
      indiceRef.current = novoIndice;
      setIndice(novoIndice);
      posicionarCard(novoIndice, false);
    }

    animandoRef.current = false;
  }, [limparFallback, posicionarCard]);

  // Inicia uma navegação
  const navegar = useCallback(
    (direcao) => {
      if (animandoRef.current) return;

      const novoIndice = indiceRef.current + direcao;

      if (novoIndice < 0 || novoIndice >= slides.length) {
        return;
      }

      animandoRef.current = true;
      indiceRef.current = novoIndice;
      setIndice(novoIndice);

      posicionarCard(novoIndice, true);

      // Segurança caso o transitionend não seja disparado
      limparFallback();

      fallbackRef.current = setTimeout(() => {
        finalizarTransicao();
      }, 850);
    },
    [posicionarCard, limparFallback, finalizarTransicao]
  );

  // Navegação pelos indicadores inferiores
  const irParaDepoimento = useCallback(
    (numero) => {
      if (animandoRef.current) return;

      const novoIndice = TOTAL + numero;

      if (novoIndice === indiceRef.current) return;

      animandoRef.current = true;
      indiceRef.current = novoIndice;
      setIndice(novoIndice);

      posicionarCard(novoIndice, true);

      limparFallback();

      fallbackRef.current = setTimeout(() => {
        finalizarTransicao();
      }, 850);
    },
    [posicionarCard, limparFallback, finalizarTransicao]
  );

  // Posicionamento inicial
  useLayoutEffect(() => {
    posicionarCard(INDICE_INICIAL, false);
  }, [posicionarCard]);

  // Ajusta o carrossel quando a janela muda de tamanho
  useEffect(() => {
    const ajustarPosicao = () => {
      posicionarCard(indiceRef.current, false);
    };

    window.addEventListener("resize", ajustarPosicao);

    return () => {
      window.removeEventListener("resize", ajustarPosicao);
    };
  }, [posicionarCard]);

  // Reprodução automática
  useEffect(() => {
    intervaloRef.current = setInterval(() => {
      navegar(1);
    }, 5000);

    return () => {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }

      limparFallback();
    };
  }, [navegar, limparFallback]);

  // Detecta o fim da animação CSS
  const aoFinalizarAnimacao = (evento) => {
    if (evento.target !== trackRef.current) return;
    if (evento.propertyName !== "transform") return;

    finalizarTransicao();
  };

  const indiceAtivo = indice % TOTAL;

  return (
    <section className="depoimentos-section">
      <div className="depoimentos-container">

        <div className="depoimentos-header">
          <h2>O que dizem sobre o nosso trabalho</h2>

          <p>
            Histórias de pessoas que estão transformando sua relação
            com o dinheiro e construindo um futuro mais tranquilo.
          </p>
        </div>

        <div className="depoimentos-carousel">

          <button
            type="button"
            className="depoimentos-arrow prev"
            onClick={() => navegar(-1)}
            aria-label="Depoimento anterior"
          >
            &#10094;
          </button>

          <div className="depoimentos-viewport">
            <div
              className="depoimentos-track"
              ref={trackRef}
              onTransitionEnd={aoFinalizarAnimacao}
            >
              {slides.map((depoimento) => (
                <article
                  key={depoimento.posicao}
                  className={`depoimento-card ${
                    depoimento.posicao === indice ? "active" : ""
                  }`}
                >
                  <p className="depoimento-texto">
                    <span className="depoimento-aspas-iniciais">
                      “
                    </span>
                    {depoimento.texto}”
                  </p>

                  <div className="depoimento-autor">
                    <div className="depoimento-avatar">
                      {depoimento.inicial}
                    </div>

                    <div className="depoimento-autor-info">
                      <strong>{depoimento.autor}</strong>
                      <span>Experiência de cliente</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="depoimentos-arrow next"
            onClick={() => navegar(1)}
            aria-label="Próximo depoimento"
          >
            &#10095;
          </button>

        </div>

        <div className="depoimentos-dots">
          {depoimentos.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`depoimento-dot ${
                indiceAtivo === index ? "active" : ""
              }`}
              onClick={() => irParaDepoimento(index)}
              aria-label={`Ir para o depoimento ${index + 1}`}
              aria-current={indiceAtivo === index ? "true" : undefined}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
