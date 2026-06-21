import Nav from './components/Nav'
import Hero from './components/Hero'
import Pipeline from './components/Pipeline'
import ArchitectureDiagram from './components/ArchitectureDiagram'
import Features from './components/Features'
import Generations from './components/Generations'
import DeploySteps from './components/DeploySteps'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import Background from './components/Background'

export default function App() {
  return (
    <div className="grain relative">
      <Background />

      <Nav />
      <main>
        <Hero />
        <Pipeline />
        <Features />
        <Generations />
        <DeploySteps />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
