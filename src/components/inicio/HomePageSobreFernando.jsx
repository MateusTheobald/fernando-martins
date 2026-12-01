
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

      <h2>Quem é o Fernando</h2>

      <p class="sobre-fernando-descricao">
        Consultor financeiro pessoal, criador do método Revolução
        Financeira em 30 dias. Acredito que a vida não é só pagar
        boletos: todos temos sonhos, e sem planejamento eles ficam
        sempre para depois.
      </p>

      <div class="sobre-fernando-indicadores">

        <div class="sobre-fernando-indicador">
          <strong>+6</strong>
          <span>anos de experiência</span>
        </div>

        <div class="sobre-fernando-indicador">
          <strong>+300</strong>
          <span>famílias atendidas</span>
        </div>

      </div>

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
