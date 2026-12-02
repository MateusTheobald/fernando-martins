
import "./PalestrasPageConteudoDaPalestra.css";

const conteudos = [
  {
    numero: "1",
    titulo: "Seu perfil financeiro",
    descricao:
      "Onde você está hoje e como lida com dinheiro.",
  },
  {
    numero: "2",
    titulo: "Proporção ideal",
    descricao:
      "Quanto do que você ganha vai para cada objetivo.",
  },
  {
    numero: "3",
    titulo: "Como gastar menos",
    descricao:
      "Onde o dinheiro acaba e como cortar sem sofrer.",
  },
  {
    numero: "4",
    titulo: "6 passos para a independência financeira",
    descricao:
      "Um caminho simples para sair do aperto.",
  },
  {
    numero: "5",
    titulo: "Onde investir",
    descricao:
      "Curto, médio e longo prazo, mesmo começando com pouco.",
  },
];

export default function PalestrasPageConteudoDaPalestra() {
  return (
    <section className="palestras-conteudo">
      <div className="palestras-conteudo-container">

        <header className="palestras-conteudo-header">
          <span>O QUE O COLABORADOR VAI APRENDER</span>

          <h2>Do diagnóstico ao primeiro passo.</h2>
        </header>

        <div className="palestras-conteudo-grid">
          {conteudos.map((item) => (
            <article
              className="palestras-conteudo-card"
              key={item.numero}
            >
              <div className="palestras-conteudo-card-topo">
                <span className="palestras-conteudo-numero">
                  {item.numero}
                </span>

                <h3>{item.titulo}</h3>
              </div>

              <p>{item.descricao}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
