import { ArrowUpRight } from 'lucide-react';
import imgMedlife from '../assets/med.png';
import imgPayment from '../assets/payment.png';
import imgGreenPista from '../assets/Home.png';
import imgFreelance from '../assets/freelance.jpg';

export default function Projects() {
  const projects = [
    {
      id: "01",
      title: "MedAI",
      category: "AI HEALTHCARE - WEB",
      description: "AI-driven disease detection with geolocation-based doctor recommendations for quick, personalized healthcare.",
      image: imgMedlife,
      overlayColor: "from-[#C4BCB0]/40",
      buttonText: "View Project",
      link: "https://www.figma.com/design/92htliiABVSkxJQSrLW3Jj"
    },
    {
      id: "02",
      title: "Payment Gateway",
      category: "FINTECH - FIGMA",
      description: "High-fidelity homepage with a clean layout, modern UI elements and a responsive, component-driven structure.",
      image: imgPayment,
      overlayColor: "from-[#C4BCB0]/40",
      buttonText: "View Project",
      link: "https://www.figma.com/design/r6H7RzfnhhQXNzsz4w8zWT/Payment-Gateway"
    },
    {
      id: "03",
      title: "Green Pista App",
      category: "MOBILE - COLLECTIBLE COMMERCE",
      description: "Designed and analyzed a working collectible-commerce mobile app experience with a focus on user retention, trust-based UX, onboarding optimization, and scalable design patterns.",
      image: imgGreenPista,
      overlayColor: "from-[#C4BCB0]/40",
      buttonText: "View Project",
      link: "https://www.figma.com/design/vzmgkrL79hQP6jzWh3ptBU/Green-Pista-Replica"
    },
    {
      id: "04",
      title: "Freelance Works",
      category: "DESIGN · VIDEO",
      description: "Reels, promos and UI concepts crafted for small brands and individual clients across varied styles.",
      image: imgFreelance,
      bgClass: "bg-gradient-to-b from-[#C4BCB0] to-[#EEE8DF]",
      buttonText: "Google Drive",
      link: "https://drive.google.com/drive/folders/1X--rfSN43BnQzi6UeK3PpBfZPW7M_nfT?usp=drive_link"
    }
  ];

  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 pt-24 w-full">
      <div className="mb-12">
        <p className="text-xs font-semibold tracking-widest text-primary/60 uppercase mb-2">RECENT WORK</p>
        <h2 className="text-5xl font-serif text-primary">Projects</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {projects.map((project) => {
          return (
            <div key={project.id} className="group relative rounded-[2.5rem] overflow-hidden bg-[#EEE8DF] border border-[#C4BCB0] flex flex-col h-[550px] md:h-[650px] cursor-pointer">

              {/* Image Section */}
              <div className="w-full h-[48%] overflow-hidden relative bg-[#EEE8DF]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                {/* Soft transition shade/gradient at the bottom of the image */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#EEE8DF] to-transparent z-10"></div>
              </div>

              {/* Content Container */}
              <div className="flex-1 flex flex-col p-8 md:p-10 justify-between bg-[#EEE8DF] z-20">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-primary/70 uppercase mb-2">
                    {project.category}
                  </p>
                  <h3 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-primary">{project.title}</h3>
                  <p className="text-sm text-primary/80 leading-relaxed max-w-[95%]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <a href={project.link || "#"} target={project.link ? "_blank" : undefined} rel={project.link ? "noopener noreferrer" : undefined} className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#C4BCB0] text-sm font-medium text-primary hover:bg-[#C4BCB0]/30 transition-colors bg-[#EEE8DF]/80 backdrop-blur-sm">
                    {project.buttonText} <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
