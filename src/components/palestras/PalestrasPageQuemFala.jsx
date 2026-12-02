
import "./PalestrasPageQuemFala.css";

export default function PalestrasPageQuemFala() {
  return (
    <section className="palestras-quem-fala">
      <div className="palestras-quem-fala-container">

        <div className="palestras-quem-fala-foto">
          <img
            src="/assets/fernando-martins-palestras.webp"
            alt="Fernando Martins, planejador financeiro"
            loading="lazy"
          />
        </div>

        <div className="palestras-quem-fala-conteudo">
          <span className="palestras-quem-fala-eyebrow">
            QUEM FALA
          </span>

          <h2>
            Fernando Martins, planejador financeiro.
          </h2>

          <p>
            Criador do método Revolução Financeira, já ajudou mais de
            500 famílias a organizar o dinheiro e dar data aos seus
            sonhos. Nas palestras, leva essa mesma conversa para
            dentro das empresas.
          </p>
        </div>

      </div>
    </section>
  );
}
