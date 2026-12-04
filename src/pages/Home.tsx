import { Helmet } from "react-helmet-async";
import Focus from "../components/home/Focus";
import HomeExperience from "../components/home/HomeExperience";
import HomeWriting from "../components/home/HomeWriting";
import Opening from "../components/home/Opening";
import RecognitionBand from "../components/home/RecognitionBand";
import SelectedWork from "../components/home/SelectedWork";
import { useScrollToHash } from "../components/home/useScrollToHash";
import { siteDescription, siteTitle, siteUrl } from "../data/constants";

// The home page. The contact footer is the shell's (src/components/Footer.tsx).
export default function Home() {
  useScrollToHash();
  return (
    <>
      <Helmet>
        <title>{siteTitle}</title>
        <meta name="description" content={siteDescription} />
        <link rel="canonical" href={`${siteUrl}/`} />
      </Helmet>
      <Opening />
      <Focus />
      <SelectedWork />
      <HomeExperience />
      <RecognitionBand />
      <HomeWriting />
    </>
  );
}
