import Container from "../../components/common/Container";
import Badge from '../../components/common/Badge'
import { ArrowDown } from "lucide-react";
import ProfileImage from '../../assets/Gemini_Generated_Image_ud21hkud21hkud21.png';

const AboutIntro = () => {
    return(
        <section className="bg-white py-20 md:py-28">
            <Container>
                <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
                    <div>
                        <Badge variant="primary">About me</Badge>
                        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl">
                            Building my path through
                            <span className="block text-brand-600">software engineering.</span>
                        </h1>
                        <div className="mt-6 space-y-4 text-base leading-8 text-slate-600">
                            <p>
                                I'm a Full-Stack Developer focused on building practical
                                web applications using React, Node.js and modern web technologies.
                            </p>
                            <p>
                                My development work spans frontend interfaces, backend services, database integration
                                and application deployment. I enjoy understanding business
                                requirements and translating them into functional software
                                solutions.
                            </p>
                            <p>Through hands-on project development, I continue 
                                strengthening my engineering fundamentals, problem-solving 
                                ability and understanding of production application
                                architecture.
                            </p>
                        </div>
                        <a href="#my-journey" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700">Explore My Journey <ArrowDown size={17}/></a>
                    </div>
                    <div className="flex justify-center lg:justify-end">
                        <div className="w-full max-w-md overflow-hidden rounded-2xl bg-slate-100 shadow-lg">
                            <img src={ProfileImage} alt="Professional Portrait of Adarsh Jayasanker" className="aspect-4/5 w-full object-cover object-center" />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
};

export default AboutIntro;