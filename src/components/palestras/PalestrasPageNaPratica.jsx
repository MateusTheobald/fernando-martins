
import "./PalestrasPageNaPratica.css";

const fotos = [
  {
    src: "/assets/palestra-evento-1.webp",
    alt: "Fernando ministrando palestra para colaboradores",
  },
  {
    src: "/assets/palestra-evento-2.webp",
    alt: "Fernando apresentando conteúdo de planejamento financeiro",
  },
  {
    src: "/assets/palestra-evento-3.webp",
    alt: "Fernando durante palestra sobre educação financeira",
  },
  {
    src: "/assets/palestra-evento-4.webp",
    alt: "Fernando apresentando palestra para uma equipe",
  },
];

export default function PalestrasPageNaPratica() {
  return (
    <section className="palestras-pratica">
      <div className="palestras-pratica-container">

        <header className="palestras-pratica-header">
          <span>EM AÇÃO</span>
          <h2>Palestras que saem do papel.</h2>
        </header>

        <div className="palestras-pratica-galeria">
          <div className="palestras-pratica-track">
            {[...fotos, ...fotos].map((foto, index) => (
              <div
                className="palestras-pratica-foto"
                key={`${foto.src}-${index}`}
              >
                <img
                  src={foto.src}
                  alt={foto.alt}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
