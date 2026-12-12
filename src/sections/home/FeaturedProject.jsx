import { ArrowUpRight, CheckCircle2, ExternalLink } from "lucide-react";
import Badge from "../../components/common/Badge";
import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import Button from '../../components/common/Button';
import { Link } from "react-router";

const technologies = ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'];

const implementedFeatures = [
    'Responsive public-facing website',
    'Dynamic services management',
    'Production enquiry submission workflow',
    'Admin authentication and protected routes',
    'Enquiry and lead management',
    'Dashboard with enquiry statistics',
];

const FeaturedProject = () => {
    return(
        <section className="bg-slate-50 py-20 md:py-28">
            <Container>
                <SectionHeading eyebrow='Featured Project' title='Engineering solutions for real business requirements.' description="A full-stack business platform developed to improve a company's digital presence and streamline its enquiry management workflow."/>
                <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <div className="grid lg:grid-cols-2">
                        <div className="p-7 md:p-10 lg:p-12">
                            <div className="flex flex-wrap items-center gap-3">
                                <Badge variant="primary">Full-Stack Development</Badge>
                                <Badge variant="success">Deployed Application</Badge>
                            </div>
                            <h3 className="mt-6 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Greenx Platform V2</h3>
                            <p className="mt-4 text-sm leading-7 text-slate-600">
                                A business website and administrative platform developed for Greenx Pest Control & Bird Netting Services.
                                The application connects public service discovery and customer enquiries with an internal lead-management workflow.
                            </p>
                            <div className="mt-8">
                                <h4 className="text-sm font-semibold text-slate-950">Implemented Features</h4>
                                <ul className="mt-4 space-y-3">
                                    {implementedFeatures.map((feature) => (
                                        <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                                            <CheckCircle2 size={18} className="mt-1 shrink-0 text-green-600"/>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mt-8">
                                <h4 className="text-sm font-semibold text-slate-950">Technology Stack</h4>
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {technologies.map((technology) => (
                                        <Badge key={technology} variant="secondary">{technology}</Badge>
                                    ))}
                                </div>
                            </div>
                            <div className="mt-9 flex flex-wrap gap-3">
                                <Button asChild>
                                    <a href="https://www.greenxpcs.com" target="_blank" rel="noopener noreferrer">Visit Live Website <ExternalLink size={16} className="ml-2"/></a>
                                </Button>
                                <Link to='/projects/greenx-platform-v2' className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50">View Case Study <ArrowUpRight size={16}/></Link>
                            </div>
                        </div>
                        <div className="flex flex-col justify-center bg-slate-900 p-7 text-white md:p-10 lg:p-12">
                            <span className="text-sm font-semibold uppercase tracking-wider text-blue-400">Engineering Overview</span>
                            <h4 className="mt-5 text-2xl font-bold">From business requirements to a deployed application.</h4>
                            <div className="mt-8 space-y-7">
                                <div>
                                    <h5>The Challenge</h5>
                                    <p className="mt-2 text-sm leading-7 text-slate-300">
                                        Build a professional digital presence while providing the business with a structured 
                                        way to receive and manage customer enquiries.
                                    </p>
                                </div>
                                <div>
                                    <h5>The Approach</h5>
                                    <p className="mt-2 text-sm leading-7 text-slate-300">
                                        Develop a React frontend, an Express and Node.js backend, and MongoDB data integration.
                                        Separate public-facing functionality from authenticated administrative workflows.
                                    </p>
                                </div>
                                <div>
                                    <h5 className="font-semibold text-white">Engineering Focus</h5>
                                    <p className="mt-2 text-sm leading-7 text-slate-300">
                                        Component-based frontend development, layered backend architecture, API integration, authentication,
                                        data management and deployment.
                                    </p>
                                </div>
                            </div>
                            <div className="mt-10 border-t border-slate-700 pt-6">
                                <p className="text-sm text-slate-400">Project Category</p>
                                <p className="mt-2 font-medium text-white">Real-Client Full-Stack Application</p>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
};

export default FeaturedProject;