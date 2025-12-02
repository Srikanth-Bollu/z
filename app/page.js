import Hero from "../components/Hero"
import Agenda from "../components/Agenda"
import Candidate from "../components/Candidate"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <main>
      <Hero />
      <Candidate />
      <Agenda />
      <Footer />
    </main>
  )
}