
import "./PalestrasPageEmpresasAtendidas.css";

const empresas = [
  {
    nome: "SLB One Subsea",
    imagem: "/assets/slb.webp",
  },
  {
    nome: "AP Digital Services",
    imagem: "/assets/ap.png",
  },
  {
    nome: "Soedil",
    imagem: "/assets/soedil.webp",
  },
  {
    nome: "Adacamp",
    imagem: "/assets/adacamp.webp",
  },
  {
    nome: "DG Tallent",
    imagem: "/assets/dg.webp",
  },
  {
    nome: "Kasa Mais",
    imagem: "/assets/kasa.webp",
  },
  {
    nome: "Baldin Advogados",
    imagem: "/assets/baldin.webp",
  },
  {
    nome: "BNI",
    imagem: "/assets/bni.webp",
  },
  {
    nome: "RT Count",
    imagem: "/assets/rrcount.webp",
  },
  {
    nome: "Plano's Contabilidade",
    imagem: "/assets/planos.webp",
  },
];

function GrupoEmpresas({ grupo, duplicado = false }) {
  return (
    <div
      className="empresas-atendidas-grupo"
      aria-hidden={duplicado}
    >
      {empresas.map((empresa) => (
        <div
          className="empresas-atendidas-card"
          key={`${grupo}-${empresa.nome}`}
        >
          <img
            src={empresa.imagem}
            alt={duplicado ? "" : empresa.nome}
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}

export default function PalestrasPageEmpresasAtendidas() {
  return (
    <section className="empresas-atendidas-section">
      <div className="empresas-atendidas-container">
        <header className="empresas-atendidas-header">
          <span>NOSSOS PARCEIROS DE PALCO</span>
          <h2>Empresas que já receberam palestras</h2>
        </header>

        <div className="empresas-atendidas-galeria">
          <div className="empresas-atendidas-track">
            <GrupoEmpresas grupo="principal" />
            <GrupoEmpresas grupo="duplicado" duplicado />
          </div>
        </div>
      </div>
    </section>
  );
}
