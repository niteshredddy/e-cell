import Header from '@/components/Header'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Programs from '@/components/Programs'
import Events from '@/components/Events'
import Team from '@/components/Team'
import Startups from '@/components/Startups'
import JoinForm from '@/components/JoinForm'
import Footer from '@/components/Footer'

export const dynamic = 'force-dynamic'

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Programs />
      <Events />
      <Team />
      <Startups />
      <JoinForm />
      <Footer />
    </>
  )
}
