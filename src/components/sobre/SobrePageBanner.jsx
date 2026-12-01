
import "./SobrePageBanner.css";

const markup = `
<section class="sobre-hero">

  <div class="sobre-hero__main">

    <div class="sobre-hero__content">

      <span class="sobre-hero__eyebrow">
        SOBRE FERNANDO MARTINS · PLANEJADOR FINANCEIRO
      </span>

      <h1>
        Planejar não é cortar sonhos.
        <em>É dar data para eles.</em>
      </h1>

      <p>
        Ajudo famílias a sair do aperto e transformar sonhos
        em um plano com prazo para acontecer.
      </p>

    </div>

    <div class="sobre-hero__photo">
      <img
        src="/assets/4bb2d9e3f384.jpg"
        alt="Fernando Martins sorrindo"
      />
    </div>

  </div>

  <div class="sobre-hero__numbers">

    <div class="sobre-hero__item">
      <strong>Desde 2020</strong>
      <span>planejando finanças</span>
    </div>

    <div class="sobre-hero__item">
      <strong>+500 famílias</strong>
      <span>atendidas</span>
    </div>

    <div class="sobre-hero__item">
      <strong>Palestras</strong>
      <span>para empresas e sindicatos</span>
    </div>

    <div class="sobre-hero__item">
      <strong>Criador do método</strong>
      <span>Revolução Financeira</span>
    </div>

  </div>

</section>
`;

export default function SobrePageBanner() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
