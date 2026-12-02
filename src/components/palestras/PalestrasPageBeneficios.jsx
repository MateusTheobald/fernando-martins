
import "./PalestrasPageBeneficios.css";

const beneficios = [
  {
    titulo: "Mais foco no trabalho",
    descricao:
      "Colaboradores com menos estresse financeiro.",
  },
  {
    titulo: "Ação de bem-estar com resultado",
    descricao:
      "Conteúdo prático, e não só motivacional.",
  },
  {
    titulo: "Linguagem simples",
    descricao:
      "Todo colaborador entende, do operacional à liderança.",
  },
];

export default function PalestrasPageBeneficios() {
  return (
    <section className="palestras-beneficios">
      <div className="palestras-beneficios-container">

        <header className="palestras-beneficios-header">
          <span>BENEFÍCIOS PARA A EMPRESA</span>

          <h2>
            Uma ótima oportunidade para SIPATs e eventos de bem-estar.
          </h2>
        </header>

        <div className="palestras-beneficios-grid">
          {beneficios.map((beneficio) => (
            <article
              className="palestras-beneficios-card"
              key={beneficio.titulo}
            >
              <h3>{beneficio.titulo}</h3>
              <p>{beneficio.descricao}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
