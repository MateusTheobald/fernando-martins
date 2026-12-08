
"use client";

import { useState } from "react";
import "./VendasPagePerguntasFrequentes.css";

const perguntas = [
  {
    pergunta: "Por quanto tempo tenho acesso?",
    resposta:
      "12 meses a partir da compra, para assistir no seu ritmo e rever quando quiser.",
  },
  {
    pergunta: "Preciso entender de finanças?",
    resposta:
      "Não. As aulas começam do zero e explicam tudo sem economês.",
  },
  {
    pergunta: "E se eu não gostar?",
    resposta:
      "Você tem 7 dias de garantia. Se não for para você, devolvemos o valor.",
  },
  {
    pergunta: "Ainda tenho dúvida. Falo com quem?",
    resposta: "Comigo, direto no WhatsApp.",
  },
];

export default function VendasPagePerguntasFrequentes() {
  const [perguntaAberta, setPerguntaAberta] = useState(null);

  function alternarPergunta(index) {
    setPerguntaAberta((atual) => (atual === index ? null : index));
  }

  return (
    <section className="vendas-faq">
      <div className="vendas-faq-container">

        <header className="vendas-faq-header">
          <span>PERGUNTAS FREQUENTES</span>
          <h2>Antes de decidir.</h2>
        </header>

        <div className="vendas-faq-lista">
          {perguntas.map((item, index) => {
            const aberta = perguntaAberta === index;

            return (
              <article
                className={`vendas-faq-item ${aberta ? "aberta" : ""}`}
                key={item.pergunta}
              >
                <button
                  type="button"
                  className="vendas-faq-pergunta"
                  onClick={() => alternarPergunta(index)}
                  aria-expanded={aberta}
                  aria-controls={`vendas-faq-resposta-${index}`}
                >
                  <span>{item.pergunta}</span>

                  <span className="vendas-faq-seta" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6 9L12 15L18 9"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  id={`vendas-faq-resposta-${index}`}
                  className="vendas-faq-resposta"
                  hidden={!aberta}
                >
                  <p>{item.resposta}</p>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
