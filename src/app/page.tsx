import HeroSlider from "@/components/home/HeroSlider"
import BenefitsBar from "@/components/home/BenefitsBar"
import CategoryGrid from "@/components/home/CategoryGrid"
import SocialMedia from "@/components/home/SocialMedia"

export default function Home() {
  return (
    <>
      <HeroSlider />
      <CategoryGrid />
      <BenefitsBar />
      <SocialMedia />
    </>
  )
}