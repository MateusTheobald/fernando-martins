
import "./PalestrasPagePublico.css";

const indicadores = [
  {
    percentual: "81,6%",
    descricao: "das famílias brasileiras estão endividadas.",
    fonte: "Fonte: PEIC/CNC, outubro de 2026",
  },
  {
    percentual: "53%",
    descricao:
      "apontam o dinheiro como principal motivo de discussão do casal.",
    fonte: "Fonte: Serasa/Opinion Box",
  },
  {
    percentual: "37%",
    descricao: "perdem o sono por causa das finanças.",
    fonte: "Fonte: Anbima/Datafolha, 2026",
  },
];

export default function PalestrasPagePublico() {
  return (
    <section className="palestras-publico">
      <div className="palestras-publico-container">

        <header className="palestras-publico-header">
          <span>PARA QUEM É ESSA PALESTRA</span>

          <h2>
            A preocupação com dinheiro não fica em casa. Ela vem para o trabalho.
          </h2>

          <p>
            Com a palestra, o colaborador ganha clareza e ferramentas práticas
            para mudar essa realidade.
          </p>
        </header>

        <div className="palestras-publico-indicadores">
          {indicadores.map((indicador) => (
            <article
              className="palestras-publico-card"
              key={indicador.percentual}
            >
              <strong>{indicador.percentual}</strong>

              <p>{indicador.descricao}</p>

              <small>{indicador.fonte}</small>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
