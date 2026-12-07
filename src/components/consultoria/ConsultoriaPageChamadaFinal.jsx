import "./ConsultoriaPageChamadaFinal.css";

const markup = `<section class="dark finalcta">
<div class="wrap">
<h2>O primeiro passo é uma conversa.</h2>
<p class="lead">Me chame e eu explico como funciona para o seu caso.</p>
<a class="btn lg wa" data-msg="consult" data-note="WhatsApp · WA-CONSULT" href="#" rel="noopener" target="_blank">Quero meu Diagnóstico</a>
</div>
</section>`;

export default function ConsultoriaPageChamadaFinal() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
