
import "./VendasPageMetodoCompleto.css";

const pilares = [
  {
    titulo: "Mapa do Propósito",
    descricao:
      "Descubra o motivo forte por trás de cada real que você poupa.",
  },
  {
    titulo: "Sistema de 3 Contas (50/30/20)",
    descricao:
      "Uma divisão simples do salário entre o essencial, o lazer e o futuro.",
  },
  {
    titulo: "Caçando vazamentos financeiros",
    descricao:
      "Encontre para onde o dinheiro escapa sem você perceber.",
  },
  {
    titulo: "Micro-cortes indolores",
    descricao:
      "Reduza gastos sem sentir que está abrindo mão da vida.",
  },
  {
    titulo: "Blindagem contra crises",
    descricao:
      "Monte a proteção que segura a sua família quando o imprevisto chega.",
  },
  {
    titulo: "Segunda fonte de renda",
    descricao:
      "Descubra como começar uma renda extra que cabe na sua rotina.",
  },
];

export default function VendasPageMetodoCompleto() {
  return (
    <section id="metodo" className="vendas-metodo">
      <div className="vendas-metodo-container">

        <header className="vendas-metodo-header">
          <span className="vendas-metodo-eyebrow">
            O MÉTODO
          </span>

          <h2>
            O último curso de finanças que você vai precisar comprar.
          </h2>

          <p>
            Um passo a passo com a metodologia que uso no planejamento
            financeiro das famílias.
          </p>
        </header>

        <div className="vendas-metodo-grid">
          {pilares.map((pilar, index) => (
            <article
              className="vendas-metodo-card"
              key={index}
            >
              <h3>{pilar.titulo}</h3>
              <p>{pilar.descricao}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
