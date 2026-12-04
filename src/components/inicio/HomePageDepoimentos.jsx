
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import "./HomePageDepoimentos.css";

const depoimentos = [
  {
    id: 1,
    texto: "Espaço demonstrativo reservado para compartilhar uma experiência de organização financeira e planejamento familiar.",
    assinatura: "Participante anônimo",
    inicial: "A",
  },
  {
    id: 2,
    texto: "Espaço demonstrativo reservado para compartilhar uma experiência de conquista de objetivos e transformação financeira.",
    assinatura: "Participante anônimo",
    inicial: "M",
  },
  {
    id: 3,
    texto: "Espaço demonstrativo reservado para compartilhar uma experiência de acompanhamento e construção de patrimônio.",
    assinatura: "Participante anônimo",
    inicial: "F",
  },
];

const TOTAL = depoimentos.length;
const INDICE_INICIAL = TOTAL;

const slides = [
  ...depoimentos.map((item, index) => ({
    ...item,
    chave: `anterior-${index}`,
  })),
  ...depoimentos.map((item, index) => ({
    ...item,
    chave: `principal-${index}`,
  })),
  ...depoimentos.map((item, index) => ({
    ...item,
    chave: `proxima-${index}`,
  })),
];

export default function HomePageDepoimentos() {
  const trackRef = useRef<HTMLDivElement>(null);
  const indiceRef = useRef(INDICE_INICIAL);
  const intervaloRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fallbackRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const animandoRef = useRef(false);

  const [indice, setIndice] = useState(INDICE_INICIAL);

  // Centraliza o card selecionado
  const posicionarCard = useCallback((numero: number, animar = true) => {
    const track = trackRef.current;
    if (!track) return;

    const cards = track.querySelectorAll<HTMLElement>(".depoimento-card");
    const card = cards[numero];

    if (!card) return;

    const viewport = track.parentElement;
    if (!viewport) return;

    const destino =
      card.offsetLeft -
      (viewport.clientWidth - card.offsetWidth) / 2;

    track.style.transition = animar
      ? "transform .75s ease"
      : "none";

    track.style.transform = `translate3d(${-destino}px, 0, 0)`;

    if (!animar) {
      track.getBoundingClientRect();
    }
  }, []);

  // Libera a navegação
  const liberarAnimacao = useCallback(() => {
    animandoRef.current = false;

    if (fallbackRef.current) {
      clearTimeout(fallbackRef.current);
      fallbackRef.current = null;
    }
  }, []);

  // Posicionamento inicial
  useLayoutEffect(() => {
    posicionarCard(INDICE_INICIAL, false);
  }, [posicionarCard]);

  // Recalcula quando a tela muda
  useEffect(() => {
    const ajustarPosicao = () => {
      posicionarCard(indiceRef.current, false);
    };

    window.addEventListener("resize", ajustarPosicao);

    return () => {
      window.removeEventListener("resize", ajustarPosicao);
    };
  }, [posicionarCard]);

  // Navegação
  const navegar = useCallback((direcao: number) => {
    if (animandoRef.current) return;

    const novoIndice = indiceRef.current + direcao;

    if (novoIndice < 0 || novoIndice >= slides.length) return;

    animandoRef.current = true;

    indiceRef.current = novoIndice;
    setIndice(novoIndice);

    posicionarCard(novoIndice, true);

    // Proteção caso o transitionend não seja disparado
    if (fallbackRef.current) {
      clearTimeout(fallbackRef.current);
    }

    fallbackRef.current = setTimeout(() => {
      const atual = indiceRef.current;
      let destino = atual;

      if (atual >= TOTAL * 2) {
        destino = atual - TOTAL;
      } else if (atual < TOTAL) {
        destino = atual + TOTAL;
      }

      if (destino !== atual) {
        indiceRef.current = destino;
        setIndice(destino);
        posicionarCard(destino, false);
      }

      liberarAnimacao();
    }, 850);
  }, [posicionarCard, liberarAnimacao]);

  // Indicadores
  const irParaDepoimento = useCallback((numero: number) => {
    if (animandoRef.current) return;

    const novoIndice = TOTAL + numero;

    animandoRef.current = true;

    indiceRef.current = novoIndice;
    setIndice(novoIndice);

    posicionarCard(novoIndice, true);

    if (fallbackRef.current) {
      clearTimeout(fallbackRef.current);
    }

    fallbackRef.current = setTimeout(() => {
      liberarAnimacao();
    }, 850);
  }, [posicionarCard, liberarAnimacao]);

  // Avanço automático
  useEffect(() => {
    intervaloRef.current = setInterval(() => {
      navegar(1);
    }, 5000);

    return () => {
      if (intervaloRef.current) {
        clearInterval(intervaloRef.current);
      }
    };
  }, [navegar]);

  // Loop infinito
  const finalizarTransicao = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target !== trackRef.current) return;
    if (event.propertyName !== "transform") return;

    const atual = indiceRef.current;
    let destino = atual;

    if (atual >= TOTAL * 2) {
      destino = atual - TOTAL;
    } else if (atual < TOTAL) {
      destino = atual + TOTAL;
    }

    if (destino !== atual) {
      indiceRef.current = destino;
      setIndice(destino);

      posicionarCard(destino, false);
    }

    liberarAnimacao();
  };

  // Índice real do depoimento
  const indiceReal = ((indice % TOTAL) + TOTAL) % TOTAL;

  return (
    <section className="depoimentos-section">

      <div className="wrap">
        <div className="depoimentos-heading">

          <span className="depoimentos-eyebrow">
            QUEM JÁ VIVEU ISSO
          </span>

          <h2>
            O que as famílias dizem depois do plano.
          </h2>

        </div>
      </div>

      <div className="depoimentos-carousel">

        <button
          type="button"
          className="depoimentos-arrow prev"
          onClick={() => navegar(-1)}
          aria-label="Depoimento anterior"
        >
          &#8249;
        </button>

        <div className="depoimentos-viewport">

          <div
            className="depoimentos-track"
            ref={trackRef}
            onTransitionEnd={finalizarTransicao}
          >

            {slides.map((item, index) => {
              const ativo = indice === index;

              return (
                <article
                  className={`depoimento-card ${ativo ? "active" : ""}`}
                  key={item.chave}
                  aria-hidden={!ativo}
                >

                  <div className="depoimento-content">

                    <span className="depoimento-quote">
                      “
                    </span>

                    <p className="depoimento-text">
                      {item.texto}
                    </p>

                  </div>

                  <div className="depoimento-footer">

                    <div className="depoimento-avatar">
                      {item.inicial}
                    </div>

                    <div className="depoimento-identificacao">
                      <strong>{item.assinatura}</strong>
                      <span>Cidade ou profissão</span>
                    </div>

                  </div>

                </article>
              );
            })}

          </div>
        </div>

        <button
          type="button"
          className="depoimentos-arrow next"
          onClick={() => navegar(1)}
          aria-label="Próximo depoimento"
        >
          &#8250;
        </button>

      </div>

      <div className="depoimentos-dots">

        {depoimentos.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className={`depoimento-dot ${
              indiceReal === index ? "active" : ""
            }`}
            onClick={() => irParaDepoimento(index)}
            aria-label={`Ir para depoimento ${index + 1}`}
          />
        ))}

      </div>

    </section>
  );
}
