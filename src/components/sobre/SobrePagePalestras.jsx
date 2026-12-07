
import "./SobrePagePalestras.css";

const markup = `
<section class="sobre-palestras">

  <div class="sobre-palestras__container">

    <div class="sobre-palestras__foto">
      <img
        src="/assets/foto_sin_saude.png"
        alt="Fernando Martins palestrando em uma empresa"
      />
    </div>

    <div class="sobre-palestras__conteudo">

      <h2>
        Também levo essa conversa
        para dentro das empresas.
      </h2>

      <p>
        Em palestras para empresas e sindicatos, ensino educação
        financeira de um jeito simples e prático, para quem trabalha
        viver com mais tranquilidade.
      </p>

      <a
        href="#/palestras"
        class="sobre-palestras__link"
      >
        Conhecer as palestras <span>→</span>
      </a>

    </div>

  </div>

</section>
`;

export default function SobrePagePalestras() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
