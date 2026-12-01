
import "./SobrePageBanner.css";

const markup = `
<section class="sobre-fernando">

  <div class="sobre-fernando-container">

    <div class="sobre-fernando-foto">
      <img
        src="/assets/4bb2d9e3f384.jpg"
        alt="Fernando Martins"
      />
    </div>

    <div class="sobre-fernando-conteudo">

      <span class="sobre-fernando-eyebrow">
        SOBRE FERNANDO MARTINS · PLANEJADOR FINANCEIRO
      </span>

      <h1>
        Planejar não é cortar sonhos.
        <em>É dar data para eles.</em>
      </h1>

      <p class="sobre-fernando-descricao">
        Ajudo famílias a sair do aperto e transformar sonhos
        em um plano com prazo para acontecer.
      </p>

    </div>

  </div>

</section>
`;

export default function SobrePageBanner() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
