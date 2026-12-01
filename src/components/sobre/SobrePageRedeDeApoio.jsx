
import "./SobrePageRedeDeApoio.css";

const markup = `
<section class="sobre-rede-apoio">

  <div class="sobre-rede-apoio-container">

    <div class="sobre-rede-apoio-foto">
      <img
        src="/assets/foto_familia.jpeg"
        alt="Fernando Martins ao lado da esposa e dos filhos"
      />
    </div>

    <div class="sobre-rede-apoio-conteudo">

      <span class="sobre-rede-apoio-eyebrow">
        ALÉM DOS NÚMEROS, EXISTE UMA HISTÓRIA
      </span>

      <h2>Pai de quatro, casado e planejador financeiro.</h2>

      <p class="sobre-rede-apoio-descricao">
        Eu planejo as finanças das famílias como planejo as da minha.
        Planejar não é cortar sonhos, é dar data para eles.
      </p>

      <a
        class="sobre-rede-apoio-link"
        href="#/sobre"
      >
        Conheça minha história <span>→</span>
      </a>

    </div>

  </div>

</section>
`;

export default function SobrePageRedeDeApoio() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
