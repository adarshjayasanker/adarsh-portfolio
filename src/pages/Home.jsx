import Capabilities from "../sections/home/Capabilities";
import ContactCTA from "../sections/home/ContactCTA";
import FeaturedProject from "../sections/home/FeaturedProject";
import Hero from "../sections/home/Hero";
import Introduction from "../sections/home/Introduction";
import ServicesOverview from "../sections/home/ServicesOverview";

const Home = () => {
    return(
        <>
            <Hero/>
            <Introduction/>
            <Capabilities/>
            <FeaturedProject/>
            <ServicesOverview/>
            <ContactCTA/>
        </>
    )
};

export default Home;