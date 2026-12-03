
import "./VendasPageQuemVaiGuiar.css";

export default function VendasPageQuemVaiGuiar() {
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
            QUEM VAI TE GUIAR
          </span>

          <h2>
            Fernando Martins, planejador financeiro.
          </h2>

          <p>
            Criador do método Revolução Financeira, com mais de 500
            famílias atendidas. Criei este curso para levar o que
            funciona no planejamento financeiro das famílias a quem
            quer organizar a vida financeira.
          </p>
        </div>

      </div>
    </section>
  );
}
