import { Link } from "react-router";
import Badge from "../../components/common/Badge";
import Container from "../../components/common/Container";
import profileImage from '../../assets/Gemini_Generated_Image_ud21hkud21hkud21.png'

const Hero = () => {
    return(
        <section className="overflow-hidden bg-white">
            <Container className="grid items-center gap-12 py-16 md:grid-cols-2 md:py-24 lg:gap-20">
                <div>
                    <Badge variant="primary">Full-Stack Developer</Badge>
                    <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">I build web applications that solve real business problems.</h1>
                    <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 md:text-lg">I develop responsive web applications and reliable backend systems using React, Node.js and modern web technologies, turning practical requirements into functional digital solutions.</p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link to='/projects' className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700">Explore Projects</Link>
                        <Link to='/contact' className="inline-flex items-center justify-center rounded-lg border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50">Get in Touch</Link>
                    </div>
                </div>
                <div className="flex justify-center md:justify-end">
                    <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-slate-100 shadow-xl">
                        <img src={profileImage} alt="Professional portrait of Adarsh Jayasanker" className="aspect-3/4 w-full object-cover object-center" fetchPriority="high" />
                    </div>
                </div>
            </Container>
        </section>
    )
};

export default Hero;