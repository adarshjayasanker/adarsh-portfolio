import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router";

const navigationLinks = [
    {
        label: 'Home', 
        path: '/'
    },
    {
        label: 'About',
        path: '/about'
    },
    {
        label: 'Services',
        path: '/services'
    },
    {
        label: 'projects',
        path: '/projects'
    }
]

const Navbar = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    const getLinkClass = ({isActive}) => `text-sm font-medium transition-colors duration-200 ${isActive ? 'text-brand-600' : 'text-slate-600 hover:text-slate-950'}`

    return(
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
            <nav className="mx-auto flex max-w-300 items-center justify-between px-5 py-4 md:px-8" aria-label="Main Navigation">
                <Link to='/' className="text-lg font-bold tracking-tight text-slate-950" onClick={closeMenu}>ADARSH JAYASANKER</Link>
                <div className="hidden items-center gap-8 md:flex">
                    {navigationLinks.map((link) => (
                        <NavLink key={link.path} to={link.path} end={link.path === '/'} className={getLinkClass}>{link.label}</NavLink>
                    ))}
                    <Link to='/contact' className="rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-700">Contact Me</Link>
                </div>
                <button type="button" className="rounded-md p-2 text-slate-700 hover:bg-slate-100 md:hidden" aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMenuOpen} aria-controls="mobile-navigation" onClick={() => setIsMenuOpen((previous) => !previous)}>{isMenuOpen ? <X size={22}/> : <Menu size={22}/>}</button>
            </nav>
            {isMenuOpen && (
                <div id="mobile-navigation" className="border-t border-slate-200 bg-white px-5 py-5 md:hidden">
                    <div className="mx-auto flex max-w-300 flex-col gap-5">
                        {navigationLinks.map((link) => (
                            <NavLink key={link.path} to={link.path} end={link.path === '/'} className={getLinkClass} onClick={closeMenu}>{link.label}</NavLink>
                        ))}
                        <Link to='/contact' onClick={closeMenu} className="rounded-lg bg-brand-600 px-5 py-3 text-center text-sm font-medium text-white">Contact Me</Link>
                    </div>
                </div>
            )}
        </header>
    )
};

export default Navbar;