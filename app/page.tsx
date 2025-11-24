import AboutContact from '@/components/home/AboutContact'
import Hero from '@/components/home/Hero'
import SelectedWorks from '@/components/home/SelectedWorks'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Hero />
      <SelectedWorks />
      <AboutContact />
    </main>
  )
}
