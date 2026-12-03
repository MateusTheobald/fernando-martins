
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
  return (
    <section className="vendas-faq">
      <div className="vendas-faq-container">

        <header className="vendas-faq-header">
          <span>PERGUNTAS FREQUENTES</span>
          <h2>Antes de decidir.</h2>
        </header>

        <div className="vendas-faq-lista">
          {perguntas.map((item) => (
            <article
              className="vendas-faq-item"
              key={item.pergunta}
            >
              <h3>{item.pergunta}</h3>
              <p>{item.resposta}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
