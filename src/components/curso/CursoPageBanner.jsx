import { useEffect, useRef, useState } from "react";
import "./CursoPageOQueVoceRecebe.css";

const cards = [
  {
    numero: "23",
    titulo: "aulas",
    descricao:
      "12 aulas teóricas e 11 práticas, para entender e já aplicar no mesmo dia.",
  },
  {
    numero: "11",
    titulo: "ferramentas",
    descricao:
      "Ferramentas práticas e prontas para usar, uma para cada etapa: perfil financeiro, mapa do propósito, 3 contas, vazamentos, negociação, segunda fonte de renda e blindagem contra crises.",
  },
  {
    numero: "30",
    titulo: "dias",
    descricao:
      "Um caminho com começo, meio e fim para sair do piloto automático.",
  },
];

export default function CursoPageOQueVoceRecebe() {
  const trackRef = useRef(null);
  const [progresso, setProgresso] = useState(0);

  function atualizarProgresso() {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = track.scrollWidth - track.clientWidth;

    setProgresso(
      maxScroll > 0 ? track.scrollLeft / maxScroll : 0
    );
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const intervalo = setInterval(() => {
      if (window.innerWidth > 820) return;

      const largura = track.clientWidth;
      if (!largura) return;

      const atual = Math.round(track.scrollLeft / largura);
      const proximo = (atual + 1) % cards.length;

      track.scrollTo({
        left: proximo * largura,
        behavior: "smooth",
      });
    }, 4500);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <section className="curso-leva">
      <div className="curso-leva__wrap">

        {/* TÍTULO */}
        <div className="curso-leva__heading">
          <span className="curso-leva__eyebrow">
            O QUE VOCÊ LEVA
          </span>

          <h2>
            Um caminho completo, do primeiro dia ao plano pronto.
          </h2>
        </div>

        {/* CARDS */}
        <div
          className="curso-leva__track"
          ref={trackRef}
          onScroll={atualizarProgresso}
        >
          {cards.map((card, index) => (
            <article
              className="curso-leva__card"
              key={index}
            >
              {/* SETA INDICADORA */}
              <span className="curso-leva__arrow" aria-hidden="true">
                →
              </span>

              <h3>{card.numero}</h3>

              <strong>{card.titulo}</strong>

              <p>{card.descricao}</p>
            </article>
          ))}
        </div>

        {/* BARRINHA DE PROGRESSO */}
        <div
          className="curso-leva__progress"
          aria-hidden="true"
        >
          <div
            className="curso-leva__progress-thumb"
            style={{
              transform: `translateX(${progresso * 200}%)`,
            }}
          />
        </div>

        {/* BOTÃO */}
        <div className="curso-leva__cta">
          <a href="#/revolucao-financeira">
            Ver tudo sobre o curso
          </a>
        </div>

      </div>
    </section>
  );
}
