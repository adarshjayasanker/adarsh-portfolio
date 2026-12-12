import { ArrowUpRight, Mail } from "lucide-react";
import {SiGithub, SiLogmein} from 'react-icons/si'
import Container from "../../components/common/Container";
import { Link } from "react-router";

const ContactCTA = () => {
    return(
        <section className="bg-slate-900 py-20 md:py-24">
            <Container>
                <div className="mx-auto max-w-3xl text-center">
                    <span className="text-sm font-semibold uppercase tracking-wider text-blue-400">Let's Connect</span>
                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Have an idea or opportunity?<span className="block text-blue-400">Let's build something meaningful.</span></h2>
                    <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">
                        I'm open to software engineering opportunities, professional collaborations and conversations about building practical web applications.
                    </p>
                    <div className="mt-9 flex flex-wrap justify-center gap-4">
                        <a href="mailto:dev.adarshjayasanker@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700"><Mail size={18}/>Email Me</a>
                        <Link to='/contact' className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800">Contact Page <ArrowUpRight size={18}/></Link>
                    </div>
                    <div className="mt-12 flex items-center justify-center gap-6 border-t border-slate-700 pt-8">
                        <a href="https://github.com/adarshjayasanker" target="_blank" rel="noopener noreferrer" aria-label="Visit GitHub profile" className="text-slate-400 transition-colors hover:text-white"><SiGithub size={22}/></a>
                        <a href="https://www.linkedin.com/in/adarsh-jayasanker-76b376398" target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile" className="text-slate-400 transition-colors hover:text-white"><SiLogmein size={22}/></a>
                    </div>
                </div>
            </Container>
        </section>
    )
};

export default ContactCTA;