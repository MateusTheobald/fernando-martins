import "./HomePageIndicadores.css";

const indicadores = [
  {
    destaque: "Desde 2020",
    descricao: "Planejando finanças",
  },
  {
    destaque: "+500 famílias",
    descricao: "Atendidas",
  },
  {
    destaque: "Palestras",
    descricao: "Para empresas e sindicatos",
  },
  {
    destaque: "Criador do método",
    descricao: "Revolução Financeira",
  },
];

export default function HomePageIndicadores() {
  // Duplica os itens para criar um loop contínuo.
  const itensLoop = [...indicadores, ...indicadores];

  return (
    <section className="indicadores">
      <div className="indicadores-viewport">
        <div className="indicadores-container">
          {itensLoop.map((item, index) => (
            <div className="indicador-item" key={index}>
              <h3>{item.destaque}</h3>
              <p>{item.descricao}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
