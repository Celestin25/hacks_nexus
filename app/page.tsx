import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import HowItWorks from '@/components/HowItWorks'
import WhyNexus from '@/components/WhyNexus'
import UseCases from '@/components/UseCases'
import Industries from '@/components/Industries'
import Impact from '@/components/Impact'
import Team from '@/components/Team'
import Waitlist from '@/components/Waitlist'
import Footer from '@/components/Footer'
import ScrollReveal from '@/components/ScrollReveal'

export default function Home() {
  return (
    <main>
      <ScrollReveal />
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <WhyNexus />
      <UseCases />
      <Industries />
      <Impact />
      <Team />
      <Waitlist />
      <Footer />
    </main>
  )
}
