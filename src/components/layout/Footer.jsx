import { Link } from "react-router";
import {Mail} from 'lucide-react';
import {SiGithub, SiLogmein} from 'react-icons/si';

const Footer = () => {
    return(
        <footer className="border-t border-slate-200 bg-slate-50">
            <div className="mx-auto max-w-300 px-5 py-12 md:px-8">
                <div className="grid gap-10 md:grid-cols-2">
                    <div>
                        <Link to='/' className="text-lg font-bold tracking-tight text-slate-950">ADARSH JAYASANKER</Link>
                        <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600">Full-Stack Developer focused on building responsive business websites, web applications and backend systems.</p>
                    </div>
                    <div className="flex flex-col gap-4 md:items-end">
                        <h2 className="text-sm font-semibold text-slate-950">Connect</h2>
                        <div className="flex gap-5">
                            <a href="https://github.com/adarshjayasanker" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><SiGithub size={20}/></a>
                            <a href="https://www.linkedin.com/in/adarsh-jayasanker-76b376398/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">{<SiLogmein size={20}/>}</a>
                            <a href="mailto:dev.adarshjayasanker@gmail.com" aria-label="Email"><Mail size={20}/></a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
};

export default Footer;