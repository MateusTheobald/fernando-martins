
import "./ConsultoriaPageImparcialidade.css";

const compromissos = [
  "Sem vínculo com nenhuma instituição financeira",
  "Sem venda de produtos financeiros",
  "Decisões pensadas a partir do seu objetivo",
];

export default function ConsultoriaPageImparcialidade() {
  return (
    <section className="consultoria-imparcialidade">
      <div className="consultoria-imparcialidade-container">

        <div className="consultoria-imparcialidade-conteudo">
          <span className="consultoria-imparcialidade-eyebrow">
            IMPARCIALIDADE
          </span>

          <h2>
            Sem vínculo com instituições.
            <br />
            Sem produto para vender.
          </h2>

          <p>
            Meu único compromisso é com o seu objetivo. Por isso, a minha
            recomendação nunca é influenciada por banco, corretora ou
            seguradora.
          </p>
        </div>

        <div className="consultoria-imparcialidade-lista">
          {compromissos.map((compromisso) => (
            <div
              className="consultoria-imparcialidade-item"
              key={compromisso}
            >
              <span
                className="consultoria-imparcialidade-check"
                aria-hidden="true"
              >
                ✓
              </span>

              <p>{compromisso}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
