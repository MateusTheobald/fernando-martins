
import "./PalestrasPageNaPratica.css";

const fotos = [
  {
    src: "/assets/palestra-evento-1.webp",
    alt: "Fernando ministrando palestra sobre planejamento financeiro",
  },
  {
    src: "/assets/palestra-evento-2.webp",
    alt: "Fernando apresentando para colaboradores",
  },
  {
    src: "/assets/palestra-evento-3.webp",
    alt: "Fernando durante palestra de educação financeira",
  },
  {
    src: "/assets/palestra-evento-4.webp",
    alt: "Fernando apresentando conteúdo financeiro",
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
            {[0, 1].map((grupo) => (
              <div
                className="palestras-pratica-grupo"
                key={grupo}
                aria-hidden={grupo === 1}
              >
                {fotos.map((foto) => (
                  <div
                    className="palestras-pratica-foto"
                    key={`${grupo}-${foto.src}`}
                  >
                    <img
                      src={foto.src}
                      alt={grupo === 0 ? foto.alt : ""}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
