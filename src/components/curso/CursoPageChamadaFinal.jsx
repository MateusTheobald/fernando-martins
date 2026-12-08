import "./CursoPageChamadaFinal.css";

export default function CursoPageChamadaFinal() {
  const mensagem = encodeURIComponent(
    "Olá! Gostaria de tirar uma dúvida sobre o curso Revolução Financeira."
  );

  const whatsapp = `https://wa.me/5519981833892?text=${mensagem}`;

  return (
    <section className="curso-finalcta">
      <div className="curso-finalcta__wrap">
        <span className="curso-finalcta__eyebrow">
          PREFERE FALAR COMIGO ANTES?
        </span>

        <h2>
          Tire sua dúvida direto no WhatsApp.
        </h2>

        <a
          className="curso-finalcta__btn"
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
        >
          Tirar dúvida sobre o curso
        </a>
      </div>
    </section>
  );
}
