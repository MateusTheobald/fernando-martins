
import "./PalestrasPageBanner.css";

export default function PalestrasPageBanner() {
  return (
    <section className="palestras-banner">
      <div className="palestras-banner-conteudo">
        <div className="palestras-banner-texto">
          <span className="palestras-banner-eyebrow">
            PALESTRAS PARA EMPRESAS E SINDICATOS
          </span>

          <h1>
            Finanças em ordem,
            <span> cabeça no trabalho.</span>
          </h1>

          <p>
            Palestra de educação financeira para empresas e sindicatos.
            Descomplicando as finanças: viva além dos boletos.
          </p>

          <a
            className="palestras-banner-botao btn lg wa"
            data-msg="palestra"
            data-note="WhatsApp · WA-PALESTRA"
            href="#"
            rel="noopener"
            target="_blank"
          >
            Pedir proposta no WhatsApp
          </a>
        </div>
      </div>

      <div className="palestras-banner-imagem">
        <img
          src="/assets/foto_sin_saude.png"
          alt="Fernando Martins durante uma palestra de educação financeira para profissionais"
        />
      </div>
    </section>
  );
}
