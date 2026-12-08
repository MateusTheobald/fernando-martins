
import "./CursoPageChamadaFinal.css";

const NUMERO_WHATSAPP = "5519981833892"; // Substitua pelo número correto

const MENSAGEM = encodeURIComponent(
  "Olá! Gostaria de tirar uma dúvida sobre o curso Revolução Financeira."
);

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
      href="https://wa.me/${NUMERO_WHATSAPP}?text=${MENSAGEM}"
      rel="noopener noreferrer"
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
