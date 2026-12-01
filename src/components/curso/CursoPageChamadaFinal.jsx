
import "./CursoPageChamadaFinal.css";

const markup = `
<section class="curso-finalcta">
  <div class="curso-finalcta__wrap">

    <span class="curso-finalcta__eyebrow">
      PREFERE FALAR COMIGO ANTES?
    </span>

    <h2>
      Tire sua dúvida direto no WhatsApp.
    </h2>

    <a
      class="curso-finalcta__btn"
      data-msg="curso"
      data-note="WhatsApp · WA-CURSO"
      href="#"
      rel="noopener"
      target="_blank"
    >
      Tirar dúvida sobre o curso
    </a>

  </div>
</section>
`;

export default function CursoPageChamadaFinal() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
