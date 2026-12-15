
import "./VendasPageOferta.css";

const beneficios = [
  "23 aulas (12 teóricas e 11 práticas)",
  "11 ferramentas prontas para usar",
  "Acesso por 12 meses",
  "Garantia de 7 dias",
];

export default function VendasPageOferta() {
  return (
    <section className="vendas-oferta">
      <div className="vendas-oferta-container">

        <header className="vendas-oferta-header">
          <span>COMECE HOJE</span>

          <h2>
            Tudo isto por um investimento que cabe no seu mês.
          </h2>
        </header>

        <div className="vendas-oferta-card">

          <ul className="vendas-oferta-beneficios">
            {beneficios.map((beneficio) => (
              <li key={beneficio}>
                <span aria-hidden="true">✓</span>
                {beneficio}
              </li>
            ))}
          </ul>

          <div className="vendas-oferta-divisor" />

          <div className="vendas-oferta-preco">
            <span className="vendas-oferta-legenda">
              Investimento
            </span>

            <div className="vendas-oferta-valor">
              <span className="vendas-oferta-parcelas">
                12x de
              </span>

              <strong>R$ 16,41 </strong>
            </div>

            <span className="vendas-oferta-a-vista">
              ou R$ 197,00 à vista
            </span>

            <a
              className="vendas-oferta-botao btn lg eduzz"
              data-note="Eduzz (nova aba), cupom REVOLUCAO30"
              href="#"
              rel="noopener"
              target="_blank"
            >
              Quero começar agora
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
