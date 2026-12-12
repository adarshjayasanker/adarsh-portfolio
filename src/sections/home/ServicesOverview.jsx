import { ArrowUpRight, Layers3, Monitor, Server } from "lucide-react";
import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";
import { Link } from "react-router";

const services = [
    {
        title: 'Full-Stack Web Development',
        description: 'Developing complete web applications that connect intuitive frontend experiences with structured backend systems and database integration.',
        icon: Layers3,
        technologies: ['React', 'Node.js', 'Express.js', 'MongoDB'],
    },
    {
        title: 'Frontend Development',
        description: 'Creating responsive, accessible and maintainable user interfaces that provide clear and consistent experiences across devices.',
        icon: Monitor,
        technologies: ['React', 'JavaScript', 'Tailwind CSS', 'Responsive Design'],
    },
    {
        title: 'Backend & API Development',
        description: 'Building server-side application logic, REST APIs, authentication workflows and database integrations.',
        icon: Server,
        technologies: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
    },
]

const ServicesOverview = () => {
    return(
        <section className="bg-white py-20 md:py-28">
            <Container>
                <SectionHeading eyebrow='Services' title='Development services focused on practical business needs.' description='From user interfaces to backend systems, I help translate application requirements into functional web solutions.'/>
                <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => {
                        const Icon = service.icon
                        return(
                            <Card key={service.title} className='flex h-full flex-col'>
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                                    <Icon size={24}/>
                                </div>
                                <h3 className="mt-6 text-xl font-semibold text-slate-950">{service.title}</h3>
                                <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{service.description}</p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {service.technologies.map((technology) => (
                                        <Badge key={technology} variant="secondary">{technology}</Badge>
                                    ))}
                                </div>
                            </Card>
                        )
                    })}
                </div>
                <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl bg-slate-50 p-8 text-center sm:flex-row sm:text-left">
                    <div>
                        <h3 className="text-lg font-semibold text-slate-950">Have a project in mind?</h3>
                        <p className="mt-2 text-sm leading-7 text-slate-600">Let's discuss your requirements and explore a practical solution.</p>
                    </div>
                    <Link to='/contact' className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700">Discuss Your Project <ArrowUpRight size={17}/></Link>
                </div>
            </Container>
        </section>
    )
};

export default ServicesOverview;