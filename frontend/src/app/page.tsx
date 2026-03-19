import Header from '@/components/Header'
import Inicio from '@/components/Inicio'
import Instrucciones from '@/components/Instrucciones'
import Comparador from '@/components/Comparador'
import Contacto from '@/components/Contacto'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div>
      <Header />

      <section id="inicio">
        <Inicio />
      </section>

      <section id="instrucciones">
        <Instrucciones />
      </section>

      <section id="comparador">
        <Comparador />
      </section>

      <section id="contacto">
        <Contacto />
      </section>

      <Footer />
    </div>
  )
}