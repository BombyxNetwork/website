import { Header } from "@/components/header";
import { Metamorphosis } from "@/components/metamorphosis";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <a className="skip-links" href="#links">Skip to site links</a>
      <Metamorphosis><Header /></Metamorphosis>
      <Footer />
    </>
  );
}
