
import "./SobrePageRedeDeApoio.css";

const markup = `
<section class="sobre-rede-apoio">

  <div class="sobre-rede-apoio-container">

    <div class="sobre-rede-apoio-foto">
      <img
        src="/assets/foto_familia.jpeg"
        alt="Fernando Martins ao lado da esposa e dos filhos"
      />
    </div>

    <div class="sobre-rede-apoio-conteudo">

      <span class="sobre-rede-apoio-eyebrow">
        ALÉM DOS NÚMEROS, EXISTE UMA HISTÓRIA
      </span>

      <h2>Casado, Pai de 4 filhos e planejador financeiro.</h2>

      <p class="sobre-rede-apoio-descricao">
        Passamos 7 anos esperando os filhos chegarem. Aí, em um ano e meio, 
        a nossa família foi de 2 para 6: adotamos nossos meninos e, dois meses depois, 
        Deus mandou mais um presente, a nossa menininha.
        De uma hora para outra, casa, orçamento e sonhos tiveram que caber em seis. 
        Planejo as finanças das famílias como planejo as da minha: sonho grande, orçamento real e data para acontecer. 

      </p>

    </div>

  </div>

</section>
`;

export default function SobrePageRedeDeApoio() {
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
