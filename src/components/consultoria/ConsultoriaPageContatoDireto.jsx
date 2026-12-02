
import "./ConsultoriaPageContatoDireto.css";

const contatos = [
  "Contadores e advogados",
  "Corretores de seguros",
  "Crédito e financiamento",
  "Profissionais dentro e fora do BNI",
];

export default function ConsultoriaPageContatoDireto() {
  return (
    <section className="consultoria-contato-direto">
      <div className="consultoria-contato-container">

        <header className="consultoria-contato-header">
          <span>MINHA REDE</span>

          <h2>Minha rede à sua disposição</h2>

          <p>
            Dentro e fora do planejamento, eu vou atrás por você:
            faço cotações e busco os melhores profissionais para te ajudar.
          </p>
        </header>

        <div className="consultoria-contato-lista">
          {contatos.map((contato) => (
            <span className="consultoria-contato-item" key={contato}>
              {contato}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
