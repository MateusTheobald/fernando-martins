import "./SobrePageBanner.css";

const markup = `
<section class="sobre-fernando">

  <div class="sobre-fernando-container">

    <div class="sobre-fernando-foto">
      <img
        src="/assets/4bb2d9e3f384.jpg"
        alt="Retrato de Fernando Martins"
      />
    </div>

    <div class="sobre-fernando-conteudo">

      <span class="sobre-fernando-eyebrow">
        SOBRE FERNANDO MARTINS
      </span>

      <h2>
        Sou Fernando Martins
      </h2>

      <p class="sobre-fernando-descricao">
        Consultor financeiro pessoal. Meu trabalho é ajudar você
        a conquistar mais e parar de patinar.
      </p>

    </div>

  </div>

</section>
`;

export default function SobrePageBanner() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
