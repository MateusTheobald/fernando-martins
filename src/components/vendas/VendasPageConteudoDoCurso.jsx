
import "./VendasPageConteudoDoCurso.css";

const beneficios = [
  {
    titulo: "12 aulas teóricas",
    descricao: "Os conceitos explicados de forma direta, sem economês.",
  },
  {
    titulo: "11 aulas práticas",
    descricao: "Você coloca a mão na massa e aplica cada etapa na sua realidade.",
  },
  {
    titulo: "11 ferramentas",
    descricao: "Ferramentas prontas para usar durante o curso.",
  },
  {
    titulo: "Acesso por 12 meses",
    descricao: "Assista no seu ritmo e reveja quando quiser.",
  },
];

const aulas = [
  {
    imagem: "/assets/vendas1.png",
    titulo: "Diagnóstico de perfil financeiro",
  },
  {
    imagem: "/assets/vendas2.png",
    titulo: "Caçando vazamentos financeiros",
  },
  {
    imagem: "/assets/vendas3.png",
    titulo: "Segunda fonte de renda",
  },
];

export default function VendasPageConteudoDoCurso() {
  return (
    <section className="vendas-conteudo-curso">
      <div className="vendas-conteudo-container">

        <header className="vendas-conteudo-header">
          <span>O QUE ESTÁ DENTRO</span>
          <h2>Tudo para entender e já aplicar.</h2>
        </header>

        <div className="vendas-conteudo-beneficios">
          {beneficios.map((beneficio) => (
            <article
              className="vendas-conteudo-beneficio"
              key={beneficio.titulo}
            >
              <h3>{beneficio.titulo}</h3>
              <p>{beneficio.descricao}</p>
            </article>
          ))}
        </div>

        <div className="vendas-conteudo-galeria">
          <div className="vendas-conteudo-track">
            {[0, 1].map((grupo) => (
              <div
                className="vendas-conteudo-grupo"
                key={grupo}
                aria-hidden={grupo === 1}
              >
                {aulas.map((aula) => (
                  <article
                    className="vendas-conteudo-aula"
                    key={`${grupo}-${aula.titulo}`}
                  >
                    <div className="vendas-conteudo-imagem">
                      <img
                        src={aula.imagem}
                        alt={grupo === 0 ? aula.titulo : ""}
                        loading="lazy"
                      />
                    </div>

                    <p>{aula.titulo}</p>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
