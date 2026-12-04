// import { Hero, Trusted, FastPlatform, Divisions, Why, BusinessSolutions, Tech, Security, Testimonials, Faq, FinalCTA } from '../components/sections';
// export default function Home() { return <><Hero /><Trusted /><FastPlatform /><Divisions /><Why /><BusinessSolutions /><Tech /><Security /><Testimonials /><Faq /><FinalCTA /></> }

import { Hero, Trusted, FastPlatform, Divisions, PlatformShowcase, BusinessSolutions, Tech, Faq } from '../components/sections';
export default function Home() {
    return <><Hero /><Trusted /><FastPlatform /><Divisions /><PlatformShowcase />
        {/* <Why /> */}
        <BusinessSolutions /><Tech />
        {/* <Security /> */}
        {/* <Testimonials /> */}
        <Faq /></>
}