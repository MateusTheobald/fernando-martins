
import "./HomePageSobreFernando.css";

const markup = `
<section class="sobre-fernando">
  <div class="sobre-fernando-container">

    <div class="sobre-fernando-foto">
      <img
        src="/assets/foto_familia.jpeg"
        alt="Fernando Martins ao lado da esposa e dos filhos"
      />
    </div>

    <div class="sobre-fernando-conteudo">

      <span class="sobre-fernando-eyebrow">
        ALÉM DOS NÚMEROS, EXISTE UMA HISTÓRIA
      </span>

      <h2>Pai de quatro, casado e planejador financeiro.</h2>

      <p class="sobre-fernando-descricao">
        Eu planejo as finanças das famílias como planejo as da minha.
        Planejar não é cortar sonhos, é dar data para eles.
      </p>

      <a
        class="sobre-fernando-link"
        href="#/sobre"
      >
        Conheça minha história <span>→</span>
      </a>

    </div>

  </div>
</section>
`;

export default function HomePageSobreFernando() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
