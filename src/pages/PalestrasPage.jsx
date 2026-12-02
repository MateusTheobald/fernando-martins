import PalestrasPageBanner from "../components/palestras/PalestrasPageBanner";
import PalestrasPagePublico from "../components/palestras/PalestrasPagePublico";
import PalestrasPageConteudoDaPalestra from "../components/palestras/PalestrasPageConteudoDaPalestra";
import PalestrasPageBeneficios from "../components/palestras/PalestrasPageBeneficios";
import PalestrasPageEmpresasAtendidas from "../components/palestras/PalestrasPageEmpresasAtendidas";
import PalestrasPageNaPratica from "../components/palestras/PalestrasPageNaPratica";
import PalestrasPageQuemFala from "../components/palestras/PalestrasPageQuemFala";
import PalestrasPageChamadaFinal from "../components/palestras/PalestrasPageChamadaFinal";

export default function PalestrasPage() {
  return <>
      <PalestrasPageBanner />
      <PalestrasPagePublico />
      <PalestrasPageConteudoDaPalestra />
      <PalestrasPageBeneficios />
      <PalestrasPageNaPratica />
      <PalestrasPageQuemFala />
      <PalestrasPageEmpresasAtendidas />
      <PalestrasPageChamadaFinal />
  </>;
}
