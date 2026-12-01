import "./SobrePageChamadaFinal.css";

const markup = `<section class="dark finalcta">
<div class="wrap">
<h2>Seu sonho já tem nome. Agora ele precisa de um plano.</h2>
<a class="btn lg wa" data-msg="geral" data-note="WhatsApp · WA-GERAL" href="#" rel="noopener" target="_blank">Quero meu Diagnóstico</a>
</div>
</section>`;

export default function SobrePageChamadaFinal() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
