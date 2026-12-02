
import "./ConsultoriaPageEducacaoFinanceira.css";

const beneficios = [
  {
    titulo: "Entende o porquê",
    descricao:
      "Cada recomendação vem com a explicação, em linguagem simples.",
  },
  {
    titulo: "Ganha autonomia",
    descricao:
      "Você passa a decidir com segurança, sem depender de ninguém para o básico.",
  },
  {
    titulo: "Aprende na prática",
    descricao:
      "Com o seu dinheiro e os seus objetivos, não com teoria solta.",
  },
];

export default function ConsultoriaPageEducacaoFinanceira() {
  return (
    <section className="consultoria-educacao">
      <div className="consultoria-educacao-container">

        <header className="consultoria-educacao-header">
          <span className="consultoria-educacao-eyebrow">
            EDUCAÇÃO FINANCEIRA JUNTO
          </span>

          <h2>
            Você não recebe só um plano. Você aprende a fazer o seu.
          </h2>

          <p>
            Em cada encontro eu explico o porquê das coisas, para que você
            ganhe autonomia e saiba tomar as suas próprias decisões mesmo
            depois do acompanhamento.
          </p>
        </header>

        <div className="consultoria-educacao-cards">
          {beneficios.map((beneficio) => (
            <article
              className="consultoria-educacao-card"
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
