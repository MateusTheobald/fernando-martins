
import "./HomePageSobreFernando.css";

export default function HomePageSobreFernando() {
  return (
    <section className="sobre-fernando-ref">
      <div className="sobre-fernando-ref-container">

        <div className="sobre-fernando-ref-foto">
          <img
            src="/assets/foto_familia.jpeg"
            alt="Fernando Martins ao lado da esposa e dos filhos"
          />
        </div>

        <div className="sobre-fernando-ref-conteudo">
          <h2>
            Casado, pai de quatro filhos e planejador financeiro.
          </h2>

          <p>
            Eu planejo as finanças das famílias como planejo as da minha.
            Planejar não é cortar sonhos, é dar data para eles.
          </p>

          <a href="#/sobre">
            Conheça minha história <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
