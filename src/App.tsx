import Header from "./components/Header";
import Hero from "./components/Hero";
import Consultoria from "./components/Consultoria";
import Antivenda from "./components/Antivenda";
import Infoproduto from "./components/Infoproduto";
import ConsultivaDigital from "./components/ConsultivaDigital";
import Simulador from "./components/Simulador";
import ProvaSocial from "./components/ProvaSocial";
import Produtos from "./components/Produtos";
import Sobre from "./components/Sobre";
import Faq from "./components/Faq";
import CtaFinal from "./components/CtaFinal";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <Hero />
      <Consultoria />
      <Infoproduto />
      <Antivenda />
      <ConsultivaDigital />
      <ProvaSocial />
      <Simulador />
      <Produtos />
      <Sobre />
      <Faq />
      <CtaFinal />
      <Footer />
    </div>
  );
}

export default App;
