
import "./VendasPageDorDoPublico.css";

const dificuldades = [
  "Boletos que pesam e uma sensação de que nada sobra",
  "Sonhos sempre empurrados para “depois”",
  "Dívidas e cartão sem plano para sair",
  "Dinheiro virando motivo de discussão dentro de casa",
];

export default function VendasPageDorDoPublico() {
  return (
    <section className="vendas-dor">
      <div className="vendas-dor-container">

        <header className="vendas-dor-header">
          <span className="vendas-dor-eyebrow">
            VOCÊ SE RECONHECE?
          </span>

          <h2>
            O salário entra, as contas saem e, no fim do mês,
            você não sabe para onde o dinheiro foi.
          </h2>
        </header>

        <div className="vendas-dor-lista">
          {dificuldades.map((dificuldade, index) => (
            <div className="vendas-dor-card" key={index}>
              <span className="vendas-dor-icone" aria-hidden="true">
                ×
              </span>

              <p>{dificuldade}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
