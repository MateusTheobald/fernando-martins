
import "./ConsultoriaPageComoFunciona.css";

const etapas = [
  {
    numero: "1",
    titulo: "Conversa inicial",
    descricao:
      "Conversamos pelo WhatsApp para entender o seu momento e o que você quer conquistar.",
  },
  {
    numero: "2",
    titulo: "Diagnóstico financeiro",
    descricao:
      "Reunião de cerca de 2 horas para mapear a sua situação. Você recebe um relatório em PDF.",
  },
  {
    numero: "3",
    titulo: "Proposta",
    descricao:
      "Apresento o plano e o cronograma de acompanhamento para o seu caso.",
  },
  {
    numero: "4",
    titulo: "Acompanhamento",
    descricao:
      "Reuniões a cada 45 dias, com pauta definida, e canal direto comigo entre elas.",
  },
];

export default function ConsultoriaPageComoFunciona() {
  return (
    <section className="consultoria-como-funciona">
      <div className="wrap">
        <h2>Como funciona</h2>

        <div className="steps">
          {etapas.map((etapa) => (
            <article className="step" key={etapa.numero}>
              <span className="step-numero">{etapa.numero}</span>

              <h3>{etapa.titulo}</h3>

              <p>{etapa.descricao}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
