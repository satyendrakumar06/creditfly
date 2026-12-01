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


{/* <link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet"></link>
font-family: "Inter", sans-serif; */}