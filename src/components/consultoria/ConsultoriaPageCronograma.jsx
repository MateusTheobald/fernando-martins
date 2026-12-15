
import "./ConsultoriaPageCronograma.css";

const etapas = [
  {
    numero: 1,
    descricao: "Início da parceria: reunião de análise financeira",
  },
  {
    numero: 2,
    descricao:
      "Estratégias macro + fluxo de caixa: planejamento financeiro anual prático",
  },
  {
    numero: 3,
    descricao: "Fluxo de caixa + investimentos + proteção",
  },
  {
    numero: 4,
    descricao: "Fluxo e investimentos + objetivos",
  },
  {
    numero: 5,
    descricao: "Fluxo e investimentos + cartões de crédito e milhas",
  },
  {
    numero: 6,
    descricao: "Fluxo e investimentos + aquisição de bens",
  },
  {
    numero: 7,
    descricao: "Fluxo de caixa e investimentos + aposentadoria",
  },
  {
    numero: 8,
    descricao: "Fluxo e investimentos + Investimentos 1",
  },
  {
    numero: 9,
    descricao: "Fluxo e investimentos + Investimentos 2",
  },
  {
    numero: 10,
    descricao: "Fluxo e investimentos + Planejamento de viagens",
  },
  {
    numero: 11,
    descricao: "Fluxo e investimentos + Revisão da Carteira de investimentos",
  },
  {
    numero: 12,
    descricao: "Balanço anual + apresentação de um novo cronograma para o próximo ano",
  },
];

export default function ConsultoriaPageCronograma() {
  return (
    <section className="consultoria-cronograma">
      <div className="consultoria-cronograma-container">

        <header className="consultoria-cronograma-header">
          <span>EXEMPLO DE CRONOGRAMA</span>

          <h2>Um ano de acompanhamento, passo a passo.</h2>

          <p>
            O acompanhamento é anual e cada etapa tem um foco definido.
            Este é um exemplo: o seu cronograma é montado para a sua família.
          </p>
        </header>

        <div className="consultoria-cronograma-etapas">
          {etapas.map((etapa) => (
            <article
              className="consultoria-cronograma-etapa"
              key={etapa.numero}
            >
              <span className="consultoria-cronograma-numero">
                {etapa.numero}
              </span>

              <p>{etapa.descricao}</p>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
