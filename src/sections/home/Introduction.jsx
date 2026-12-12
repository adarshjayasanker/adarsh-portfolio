import {Code2, Database, Workflow, } from 'lucide-react';
import Container from '../../components/common/Container';
import Badge from '../../components/common/Badge';
import Card from '../../components/common/Card';
import SectionHeading from '../../components/common/SectionHeading';

const engineeringPrinciples = [
    {
        icon: Code2,
        title: 'Structured Development',
        description: 'Organizing application code into maintainable components and clearly defined responsibilities.',
    },
    {
        icon: Database,
        title: 'Full-Stack Thinking',
        description: 'Understanding how frontend interfaces, backend services and databases work together.',
    },
    {
        icon: Workflow,
        title: 'Problem-Oriented Engineering',
        description: 'Translating practical business requirements into functional application workflows.'
    },
];

const Introduction = () => {
    return(
        <section className='bg-slate-50 py-20 md:py-28'>
            <Container>
                <div className='grid gap-12 lg:grid-cols-2 lg:items-start'>
                    <div>
                        <SectionHeading eyebrow='About My Approach' title='Buidling software with purpose and engineering discipline.'/>
                        <div className='mt-6 space-y-4 text-base leading-8 text-slate-600'>
                            <p>I approach software development by understanding the problem first, designing practical solutions, and translating requirements into functional applications.</p>
                            <p>My work spans frontend development, backend engineering, database integration and deployment. I focus on building maintainable systems that address real business requirements rather than simply implementing features.</p>
                        </div>
                        <div className='mt-6'>
                            <Badge variant='primary'>Continuous Engineering Development</Badge>
                        </div>
                    </div>
                    <div className='grid gap-5'>
                        {engineeringPrinciples.map((principle) => {
                            const Icon = principle.icon
                            return(
                                <Card key={principle.title} className='flex gap-5'>
                                    <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600'>
                                        <Icon size={24}/>
                                    </div>
                                    <div>
                                        <h3 className='text-lg font-semibold text-slate-950'>{principle.title}</h3>
                                        <p className='mt-2 text-sm leading-7 text-slate-600'>{principle.description}</p>
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                </div>
            </Container>
        </section>
    )
};

export default Introduction;