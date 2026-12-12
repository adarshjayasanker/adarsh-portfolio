import { Database, Monitor, Server, Wrench } from "lucide-react";
import Container from "../../components/common/Container";
import SectionHeading from "../../components/common/SectionHeading";
import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";

const capabilityGroups = [
    {
        title: 'Frontend Development',
        description: 'Building responsive user interfaces and component-based web applications.',
        icon: Monitor,
        technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'React Router', 'Tailwind CSS'],
    },
    {
        title: 'Backend Development',
        description: 'Developing server-side applications, APIs and application workflows.',
        icon: Server,
        technologies: ['Node.js', 'Express.js', 'REST API Development', 'Authentication', 'Layered Architecture'],
    },
    {
        title: 'Database Engineering',
        description: 'Managing application data, database models and backend integration.',
        icon: Database,
        technologies: ['MongoDB', 'Mongoose', 'Data Modeling', 'Database Integration'],
    },
    {
        title: 'Tools & Deployment',
        description: 'Using development tools and deployment platforms to build and deliver applications.',
        icon: Wrench,
        technologies: ['Git', 'GitHub', 'npm', 'Vite', 'Vercel', 'Render']
    }
];

const Capabilities = () => {
    return(
        <section className="bg-white py-20 md:py-28">
            <Container>
                <SectionHeading eyebrow='Technical Capabilities' title='Technologies I use to build complete web applications.' description='My development capabilities span frontend interfaces, backend services, database integration and application deployment.'/>
                <div className="mt-12 grid gap-6 sm:grid-cols-2">
                    {capabilityGroups.map((group) => {
                        const Icon = group.icon
                        return(
                            <Card key={group.title} className='h-full'>
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                                        <Icon size={24}/>
                                    </div>
                                    <h3 className="text-lg font-semibold text-slate-950">{group.title}</h3>
                                </div>
                                <p className="mt-4 text-sm leading-7 text-slate-600">{group.description}</p>
                                <div className="mt-6 flex flex-wrap gap-2">
                                    {group.technologies.map((technology) => (
                                        <Badge key={technology} variant="secondary">{technology}</Badge>
                                    ))}
                                </div>
                            </Card>
                        )
                    })}
                </div>
            </Container>
        </section>
    )
};

export default Capabilities;