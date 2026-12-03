
import "./VendasPageDepoimentosAlunos.css";

const depoimentos = [
  {
    imagem: "/assets/vendas4.png",
    alt: "Depoimento de aluno sobre os resultados do método Revolução Financeira",
  },
  {
    imagem: "/assets/vendas5.png",
    alt: "Depoimento de aluno sobre a transformação financeira após o curso",
  },
];

function GrupoDepoimentos({ grupo, duplicado = false }) {
  return (
    <div
      className="vendas-depoimentos-grupo"
      aria-hidden={duplicado}
    >
      {depoimentos.map((depoimento, index) => (
        <article
          className="vendas-depoimentos-card"
          key={`${grupo}-${index}`}
        >
          <img
            src={depoimento.imagem}
            alt={duplicado ? "" : depoimento.alt}
            loading="lazy"
          />
        </article>
      ))}
    </div>
  );
}

export default function VendasPageDepoimentosAlunos() {
  return (
    <section className="vendas-depoimentos">
      <div className="vendas-depoimentos-container">

        <header className="vendas-depoimentos-header">
          <span>O QUE DIZEM OS ALUNOS</span>
          <h2>Quem aplicou, sentiu a diferença.</h2>
        </header>

        <div className="vendas-depoimentos-galeria">
          <div className="vendas-depoimentos-track">
            <GrupoDepoimentos grupo="principal" />
            <GrupoDepoimentos grupo="duplicado" duplicado />
          </div>
        </div>

      </div>
    </section>
  );
}
