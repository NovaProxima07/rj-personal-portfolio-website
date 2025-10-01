import { useEffect, useState } from "react";
// Simple JourneyCarousel component for About page

const journeyImages = [
  "src/assets/JOURNEY/1.jpg",
  "src/assets/JOURNEY/2.jpg",
  "src/assets/JOURNEY/3.jpg",
  "src/assets/JOURNEY/4.jpg",
  "src/assets/JOURNEY/5.jpg",
  "src/assets/JOURNEY/6.jpg",
  "src/assets/JOURNEY/7.jpg",
  "src/assets/JOURNEY/8.jpg",
  "src/assets/JOURNEY/9.jpg",
  // Add more images as needed
];

function JourneyCarousel() {
  const [current, setCurrent] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [fade, setFade] = useState(true);
  const total = journeyImages.length;
  const FADE_DURATION = 400;

  const changeImage = (nextIdx) => {
    setFade(false);
    setTimeout(() => {
      setCurrent(nextIdx);
      setImgError(false);
      setFade(true);
    }, FADE_DURATION);
  };

  const prev = () => changeImage((current - 1 + total) % total);
  const next = () => changeImage((current + 1) % total);

  useEffect(() => {
    if (isPaused) return;
    const timer = setTimeout(() => {
      next();
    }, 2500);
    return () => clearTimeout(timer);
  }, [current, isPaused]);

  return (
    <div
      className="relative w-full h-full flex-1 flex items-stretch justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {!imgError ? (
        <img
          src={journeyImages[current]}
          alt={`Journey ${current + 1}`}
          className={`object-cover w-full h-full flex-1 transition-opacity duration-[${FADE_DURATION}ms] ${fade ? 'opacity-100' : 'opacity-0'}`}
          onError={() => setImgError(true)}
          style={{ transition: `opacity ${FADE_DURATION}ms` }}
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full text-center text-white bg-black/40 flex-1">
          Image not found. Make sure your images are in <span className="ml-1 font-bold">public/assets/JOURNEY/</span> and referenced as <span className="ml-1 font-mono">/assets/JOURNEY/1.jpg</span>
        </div>
      )}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/60 text-white rounded-full p-2 hover:bg-primary/80 z-10"
        aria-label="Previous"
      >
        &#8592;
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/60 text-white rounded-full p-2 hover:bg-primary/80 z-10"
        aria-label="Next"
      >
        &#8594;
      </button>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
        {journeyImages.map((_, idx) => (
          <span
            key={idx}
            className={`inline-block w-2 h-2 rounded-full ${idx === current ? 'bg-primary' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </div>
  );
}
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ParallaxSection from "@/components/ParallaxSection";
import { Calendar, MapPin, Mail } from "lucide-react";

const About = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Skills grouped by category with icon and label
  const skillCategories = [
    {
      name: "Web Development",
      skills: [
        { icon: "🟧", label: "HTML" },
        { icon: "🎨", label: "CSS" },
        { icon: "⚡", label: "JavaScript" },
        { icon: "🐘", label: "PHP" },
        { icon: "🗄", label: "SQL" },
        { icon: "📱", label: "Flutter" },
      ],
    },
    {
      name: "Tools",
      skills: [
        { icon: "🔥", label: "Firebase" },
        { icon: "⚙️", label: "XAMPP" },
        { icon: "💻", label: "VS Code" },
        { icon: "🌍", label: "Wireshark" },
        { icon: "🛰", label: "Cisco Packet Tracer" },
      ],
    },
    {
      name: "Databases & CMS",
      skills: [
        { icon: "🗃", label: "MySQL" },
        { icon: "🗄", label: "SQL" },
        { icon: "🌐", label: "WordPress" },
      ],
    },
    {
      name: "Networking & Systems",
      skills: [
        { icon: "🛠", label: "Desktop Troubleshooting" },
        { icon: "🖥", label: "Server Configuration" },
        { icon: "🌐", label: "Network Setup" },
      ],
    },
  ];

  const experience = [
    {
      role: "IT Support Specialist & Web Developer Intern",
      company: "AEP Systems Integration Inc.",
      period: "Jan 2025 - April 2025",
      description: "Designed, developed, and maintained the company website using HTML, CSS, JavaScript, and WordPress to highlight its services, solutions, and profile. Part of my role involved performing regular updates, managing content, and fixing bugs to ensure everything ran securely. I also made sure the site was responsive and optimized for performance"
    },
  ];

  return (
       <div className="min-h-screen pt-16">
      {/* Header with 2:1 aspect ratio, half viewport height */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ aspectRatio: '2 / 1', height: '50vh', minHeight: '300px', width: '100%' }}
      >
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: "url('/src/assets/about.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 1,
          }}
        />
        <div
          className="absolute inset-0 w-full h-full bg-black/50"
          style={{ zIndex: 2 }}
        />
        <div className="container mx-auto relative z-10 flex flex-col items-center justify-center text-center">
          <div className={`mb-16 ${isVisible ? 'slide-in-up' : ''}`}> 
            <div className="inline-block rounded-3xl px-8 py-8 shadow-lg backdrop-blur-2xl backdrop-saturate-200" style={{ backgroundColor: 'rgba(15, 19, 26, 0.76)', backdropFilter: 'blur(16px) saturate(200%)' }}>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
                ABOUT <span className="text-gradient">ME</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-white/90">
                Hi! My name is RJ P. Delariarte. I’m a BSIT graduate who’s passionate about building web applications, designing solutions, and supporting IT systems. I love diving into details, learning new things, and adapting to whatever challenge comes my way.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Bio Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Journey Text */}
            <div className="slide-in-up stagger-1">
              <h2 className="text-3xl font-bold mb-6">MY JOURNEY</h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="text-justify">
                  From a young age, I’ve always been fascinated by technology and how it shapes the way we live, connect, and solve problems. That curiosity guided me to pursue a Bachelor of Science in Information Technology, majoring in Network and Information Security at West Visayas State University, where I graduated Magna Cum Laude.
                </p>
                <p className="text-justify">
                  Throughout my academic years, I embraced every opportunity to explore different areas of IT — from web development and application design to networking and cybersecurity. Along the way, I discovered a passion for building digital solutions that are not only functional but also user-friendly and meaningful.
                </p>
                <p className="text-justify">
                 My journey has been shaped by hands-on projects that challenged me to think critically, collaborate with diverse teams, and lead with purpose. From developing e-commerce platforms and supply chain management systems, to leading the ARK: Smart Flood Monitoring System, each project strengthened my skills in both the technical and creative aspects of development. These experiences taught me the importance of combining innovation with practicality — creating solutions that address real-world needs.
                </p>
                <p className="text-justify">
                 Interning at AEP Systems Integration Inc. further expanded my horizons. I worked on maintaining the company website, handling IT support, and assisting with system deployments. This experience deepened my understanding of how technology operates in a professional environment and gave me the confidence to grow into a developer who can adapt, troubleshoot, and deliver results under pressure.
                </p>
                    <p className="text-justify">
                Today, as I look back at my journey, I see not just the skills I’ve gained — HTML, CSS, JavaScript, PHP, SQL, Flutter, and more — but also the values I carry with me: analytical thinking, attention to detail, collaboration, and a drive for continuous learning. These are the foundations I stand on as I move forward, eager to take on new challenges and create impactful digital experiences.
                </p>
                
              </div>
              <div className="flex flex-wrap gap-4 mt-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  Dumangas, Iloilo
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4 text-primary" />
                  4+ Years Experience
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4 text-primary" />
                  Available for Projects
                </div>
              </div>
            </div>
            {/* Right: Journey Carousel */}
              <div className="slide-in-up stagger-2 h-full flex flex-col">
                <Card className="flex-1 p-8 card-gradient border-border/50 dark:bg-[#18181b] flex flex-col h-full justify-center">
                  <div className="flex-1 h-full flex items-stretch">
                    <JourneyCarousel />
                  </div>
                </Card>
              </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-16 px-4 bg-card/30">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">WORK EXPERIENCE</h2>
          
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <Card 
                key={index} 
                className={`p-8 card-gradient border-border/50 hover:border-primary/50 smooth-transition slide-in-up stagger-${index + 1}`}
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-primary">{exp.role}</h3>
                    <p className="text-lg text-muted-foreground">{exp.company}</p>
                  </div>
                  <Badge variant="outline" className="border-primary text-primary mt-2 md:mt-0">
                    {exp.period}
                  </Badge>
                </div>
                <p className="text-muted-foreground">{exp.description}</p>
              </Card>
            ))}
          </div>

        </div>
      </section>

      {/* Technical Skills & Certifications Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 slide-in-up stagger-2 h-full">
            {/* Certifications Section */}
            <div className="flex flex-col h-full">
              <Card className="flex-1 p-8 card-gradient border-border/50 dark:bg-[#18181b] flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-6 text-center">CERTIFICATIONS</h3>
                <ul className="space-y-6 text-left">
                  <li>
                    <span className="font-semibold text-primary block">Cisco Networking Academy - Cybersecurity Essentials</span>
                    <div className="text-xs text-muted-foreground mb-1">November 28, 2024</div>
                    <div className="text-sm text-muted-foreground">Training in cybercriminal tactics, data protection principles, and network defense technologies.</div>
                  </li>
                  <li>
                    <span className="font-semibold text-primary block">Cisco Networking Academy - CyberOps Associate</span>
                    <div className="text-xs text-muted-foreground mb-1">September 11, 2024</div>
                    <div className="text-sm text-muted-foreground">Training in virtual machine setup, cybersecurity operations, network protocols, attack classification, and incident response.</div>
                  </li>
                  <li>
                    <span className="font-semibold text-primary block">Cisco Networking Academy - Introduction to Cybersecurity</span>
                    <div className="text-xs text-muted-foreground mb-1">March 4, 2024</div>
                    <div className="text-sm text-muted-foreground">Training in global cyber threats, network vulnerabilities, and industry impact.</div>
                  </li>
                  <li>
                    <span className="font-semibold text-primary block">Cisco Networking Academy - IoT Fundamentals: Connecting Things</span>
                    <div className="text-xs text-muted-foreground mb-1">October 19, 2023</div>
                    <div className="text-sm text-muted-foreground">Training in IoT prototyping, network/fog computing, and business model design.</div>
                  </li>
                  <li>
                    <span className="font-semibold text-primary block">Cisco Networking Academy - CCNAv7: Introduction to Networks</span>
                    <div className="text-xs text-muted-foreground mb-1">August 24, 2023</div>
                    <div className="text-sm text-muted-foreground">Training in global cyber threats, network vulnerabilities, and industry impact.</div>
                  </li>
                </ul>
              </Card>
            </div>
            {/* Technical Skills Section */}
            <div className="flex flex-col h-full">
              <Card className="flex-1 p-8 card-gradient border-border/50 dark:bg-[#18181b] flex flex-col h-full">
                <h3 className="text-2xl font-bold mb-6 text-center">TECHNICAL SKILLS</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {skillCategories.map((category, catIdx) => (
                    <div key={category.name} className="flex flex-col gap-4">
                      <h4 className="text-lg font-semibold mb-2 text-primary text-center">
                        {category.name}
                      </h4>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {category.skills.map((skill, idx) => (
                          <Badge
                            key={skill.label}
                            variant="secondary"
                            className="flex items-center gap-2 px-3 py-2 rounded-full bg-[#23232a] text-white text-sm font-medium shadow-sm hover:shadow-primary/40 hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                            style={{
                              animationDelay: `${(catIdx * 5 + idx) * 0.07}s`,
                              boxShadow: "0 0 0px 0px #fff"
                            }}
                          >
                            <span className="text-lg">{skill.icon}</span>
                            <span>{skill.label}</span>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;