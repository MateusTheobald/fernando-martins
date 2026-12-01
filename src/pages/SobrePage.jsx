import SobrePageBanner from "../components/sobre/SobrePageBanner";
import HomePageIndicadores from "../components/inicio/HomePageIndicadores";
import SobrePageHistoria from "../components/sobre/SobrePageHistoria";
import SobrePagePalestras from "../components/sobre/SobrePagePalestras";
import SobrePageRedeDeApoio from "../components/sobre/SobrePageRedeDeApoio";
import SobrePageMissaoEMetodo from "../components/sobre/SobrePageMissaoEMetodo";
import SobrePageMissaoEMetodo from "../components/sobre/SobrePageChamadaFinal.jsx";

export default function SobrePage() {
  return (
    <>
      <SobrePageBanner />
      <HomePageIndicadores />
      <SobrePageHistoria />
      <SobrePagePalestras />
      <SobrePageRedeDeApoio />
      <SobrePageMissaoEMetodo />
      <SobrePageChamadaFinal />
    </>
  );
}
