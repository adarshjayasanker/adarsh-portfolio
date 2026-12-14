import { ArrowUpRight, BriefcaseBusiness, Code2, GraduationCap } from "lucide-react";
import Container from "../../components/common/Container";
import SectionHeading from '../../components/common/SectionHeading';
import Card from '../../components/common/Card';
import Badge from "../../components/common/Badge";

const journeyStages = [
    {
        period: 'Professional Foundation',
        title: 'Building professional experience',
        icon: BriefcaseBusiness,
        description: 'My professional journey began with responsibilities in supervision and IT support. These experiences helped me develop an understanding of operational workflows, problem-solving and professional responsibilities.',
        highlights: ['Supervisory experience', 'IT support and troubleshooting', 'Professional communication'],
    },
    {
        period: 'Technical Development',
        title: 'Transitioning into software engineering',
        icon: GraduationCap, 
        description: 'I developed a focused interest in web development and began building my technical foundation through structured learning, practical training, and independent development.',
        highlights: ['Computer engineering background', 'Full-Stack web development training', 'Continuous technical learning'],
    },
    {
        period: 'Practical Engineering',
        title: 'Applying knowledge to real-world projects',
        icon: Code2,
        description: 'I began applying my development knowledge through practical projects, including Greenx Platform V2, a full-stack business application developed around real client requirements.',
        highlights: ['React fronend development', 'Node.js and Express backend', 'MongoDB integration', 'Application deployment']
    }
];

const Journey = () => {
    return(
        <section id="my-journey" className="bg-slate-50 py-20 md:py-28">
            <Container>
                <SectionHeading eyebrow='My Journey' title='A journey of continuous learning and practical engineering.' description='My development journey combines professional experience, structured technical learning and hands-on application development.'/>
                <div className="relative mt-14 space-y-6">
                    {journeyStages.map((stage, index) => {
                        const Icon = stage.icon
                        return(
                            <Card key={stage.period} className='relative'>
                                <div className="grid gap-6 md:grid-cols-[200px_1fr] md:gap-10">
                                    <div>
                                        <Badge variant="primary">Stage 0{index + 1}</Badge>
                                        <p className="mt-4 text-sm font-semibold text-slate-500">{stage.period}</p>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><Icon size={22}/></div>
                                            <h3 className="text-xl font-semibold text-slate-950">{stage.title}</h3>
                                        </div>
                                        <p className="mt-4 text-sm leading-7 text-slate-600">{stage.description}</p>
                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {stage.highlights.map((highlight) => (
                                                <Badge key={highlight} variant="secondary">{highlight}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        )
                    })}
                </div>
                <div className="mt-10">
                    <a href="https://github.com/adarshjayasanker" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700">Explore My Engineering Work <ArrowUpRight size={17}/></a>
                </div>
            </Container>
        </section>
    )
};

export default Journey;