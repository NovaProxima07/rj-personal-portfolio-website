import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Badge } from "@/components/ui/badge";
import ParallaxSection from "@/components/ParallaxSection";
import { ExternalLink, Github } from "lucide-react";

const arkDemoImages = [
  '/src/assets/ARK DEMO/1.jpg',
  '/src/assets/ARK DEMO/2(1).jpg',
  '/src/assets/ARK DEMO/2.jpg',
  '/src/assets/ARK DEMO/3.jpg',
  '/src/assets/ARK DEMO/4.jpg',
  '/src/assets/ARK DEMO/5.jpg',
];
const ecoTrackDemoImages = [
  '/src/assets/ECOTRACK DEMO/1.jpg',
  '/src/assets/ECOTRACK DEMO/2.jpg',
  '/src/assets/ECOTRACK DEMO/3.jpg',
  '/src/assets/ECOTRACK DEMO/4.jpg',
  '/src/assets/ECOTRACK DEMO/5.jpg',
];

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showScreenshots, setShowScreenshots] = useState(false);
  const [screenshotIndex, setScreenshotIndex] = useState(0);
  const [ecoTrackScreenshots, setEcoTrackScreenshots] = useState(false);
  const [ecoTrackScreenshotIndex, setEcoTrackScreenshotIndex] = useState(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const projects = [
    {
      title: "AEP Systems Integration Inc. Company Website",
      description: "A responsive company website developed with HTML, CSS, JavaScript, and WordPress to showcase services, solutions, and company profile. Includes content management, bug fixes, and performance optimization for seamless user experience.",
      images: [
        "/src/assets/AEP/home.jpg",
        "/src/assets/AEP/about.jpg",
        "/src/assets/AEP/projects.jpg",
        "/src/assets/AEP/services.jpg",
        "/src/assets/AEP/getintouch.jpg"
      ],
      image: "/src/assets/AEP/home.jpg", // fallback for non-carousel usage
      technologies: ["HTML", "CSS", "JavaScript", "Wordpress"],
      liveUrl: "https://www.aepsii.com/",
      featured: true
    },
    {
      title: "ARK: Smart Flood Monitoring System",
      description: "A mobile flood monitoring and navigation app built with Flutter, Firebase, and Google Maps API. Features include real-time IoT data integration, secure user authentication, and route recommendations for vehicle drivers during flood events.",
      images: [
        "/src/assets/ARK/1.jpg",
        "/src/assets/ARK/2.jpg",
        "/src/assets/ARK/3.jpg",
      ],
      image: "/src/assets/ARK/1.jpg", // fallback for non-carousel usage
      technologies: ["Flutter (Dart)", "Firebase", "Google Maps API", "IoT Sensors (Arduino)"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },
  {
      title: "Personal Developer Portfolio Website",
      description: "Designed and developed a responsive personal portfolio to showcase professional projects and experiences. Implemented clean UI/UX with modern web technologies and optimized for performance and accessibility. Integrated features such as project previews, smooth navigation, and responsive layouts for multiple devices. Deployed using a reliable hosting pipeline to ensure uptime and scalability.",
      images: [
        "/src/assets/PORTFOLIO/1.jpg",
        "/src/assets/PORTFOLIO/2.jpg",
        "/src/assets/PORTFOLIO/2.jpg",
        "/src/assets/PORTFOLIO/4.jpg"
      ],
      image: "/src/assets/PORTFOLIO/1.jpg",
      technologies: ["React", "TypeScript", "Vite", "Node.js", "TailwindCSS"],
      liveUrl: "https://rjdelariarte.fwh.is/",
      githubUrl: "https://github.com/NovaProxima07/Umbrella-Corporation-Supply-Chain-Management-System",
      featured: false
    },
    {
      title: "CICT Collectives: E-Commerceㅤ ㅤ ㅤ ㅤ ㅤ Web Application",
      description: "A modern e-commerce platform developed using HTML5, Javascript, ReactJS, integrated with Firebase Authentication and Cloud Firestore. Features include user registration, real-time database management, and profile-based customization for enhanced shopping experience.",
      images: [
        "/src/assets/CICT/1.jpg",
        "/src/assets/CICT/2.jpg",
        "/src/assets/CICT/3.jpg",
        "/src/assets/CICT/4.jpg"
      ],
      image: "/src/assets/CICT/1.jpg",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "ReactJS", "React Router", "Framer Motion", "JSON","Firebase"],
      liveUrl: "https://cictcollectives.netlify.app/",
      githubUrl: "https://github.com/NovaProxima07/CICT-Collectives-E-Commerce-Web-Application",
      featured: false
    },
    {
      title: "CornHub: Static Website",
      description: "A parody-style static website built with HTML and CSS to demonstrate responsive layouts and creative web presentation. Features clean code structure and stylistic experimentation as a practice project for strengthening web development fundamentals. ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤㅤ ㅤ ㅤ ㅤ ㅤ ㅤㅤ ㅤ ㅤㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ",
      images: [
        "/src/assets/CORNHUB/1.jpg",
        "/src/assets/CORNHUB/2.jpg",
        "/src/assets/CORNHUB/3.jpg",
        "/src/assets/CORNHUB/4.jpg",
        "/src/assets/CORNHUB/5.jpg"

      ],
      image: "/src/assets/CORNHUB/1.jpg",
      technologies: ["HTML", "CSS"],
      liveUrl: "https://cornhub07.netlify.app/",
      githubUrl: "https://github.com/NovaProxima07/CornHub-Static-Website",
      featured: false
    },
    {
      title: "Umbrella Corporation Supply Chain Management System",
      description: "A full-stack supply chain management system developed with PHP, SQL, and HTML/CSS to handle inventory, supplier, and warehouse logistics. Features include real-time data processing, optimized backend performance, and reliable reporting for daily operations.",
      images: [
        "/src/assets/SCMS/1.jpg",
        "/src/assets/SCMS/2.jpg",
        "/src/assets/SCMS/3.jpg"
      ],
      image: "/src/assets/SCMS/1.jpg",
      technologies: ["PHP", "MySQL", "HTML", "CSS", "XAMPP"],
      liveUrl: "https://rjdelariarte.fwh.is/",
      githubUrl: "https://github.com/NovaProxima07/Umbrella-Corporation-Supply-Chain-Management-System",
      featured: false
    },
    {
      title: "EcoTrack: Carbon Footprint and Sustainability Mobile Application",
      description: "A responsive sustainability app developed with Flutter to track and manage users’ carbon footprint. Features include performance-optimized frontend design, backend integration for data tracking, and cross-device compatibility for wider accessibility.",
      images: [
        "/src/assets/ECOTRACK/1.jpg",
        "/src/assets/ECOTRACK/2.jpg",
      ],
      image: "/src/assets/ECOTRACK/1.jpg",
      technologies: ["Flutter (Dart)"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

// FeaturedProjectCard component to handle carousel logic for AEP

const FeaturedProjectCard = ({ project, index, onShowScreenshots }: { project: any; index: number; onShowScreenshots?: () => void }) => {
  const isAEP = project.title === "AEP Systems Integration Inc. Company Website";
  const isARK = project.title === "ARK: Smart Flood Monitoring System";
  const isPORTFOLIO = project.title === "Personal Developer Portfolio Website";
  const isCICT = project.title === "CICT Collectives: E-Commerceㅤ ㅤ ㅤ ㅤ ㅤ Web Application";
  const isCORN = project.title === "CornHub: Static Websiteㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ ㅤ";
  const isSCMS = project.title === "Umbrella Corporation Supply Chain Management System";
  const isECOTRACK = project.title === "EcoTrack: Carbon Footprint and Sustainability Mobile Application";
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselActive, setCarouselActive] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const [animating, setAnimating] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showDemoModal, setShowDemoModal] = useState(false);
  const [showEcoTrackDemoModal, setShowEcoTrackDemoModal] = useState(false);

  // Slide transition duration (ms)
  const SLIDE_DURATION = 400;

  useEffect(() => {
  if ((isAEP || isARK || isPORTFOLIO || isCICT || isCORN || isSCMS || isECOTRACK) && carouselActive) {
      const interval = setInterval(() => {
        setSlideDirection('right');
        setAnimating(true);
        setTimeout(() => {
          setCarouselIndex((prev) =>
            project.images && project.images.length > 0
              ? (prev + 1) % project.images.length
              : 0
          );
          setAnimating(false);
        }, SLIDE_DURATION);
      }, 1200);
      return () => clearInterval(interval);
    } else if (!carouselActive && carouselIndex !== 0) {
      setCarouselIndex(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [carouselActive, isAEP, isARK, project.images, carouselIndex]);

  // Slide-in CSS classes
  const getSlideClass = () => {
    if (!animating) return 'opacity-100 translate-x-0';
    return slideDirection === 'right'
      ? 'opacity-0 translate-x-10'
      : 'opacity-0 -translate-x-10';
  };

  // Handle Code button click
  const handleCodeClick = (e: React.MouseEvent) => {
    if (isAEP || isARK || isECOTRACK) {
      e.preventDefault();
      setShowModal(true);
    }
  };
    // Handle Live Demo button click for ARK and EcoTrack
    const handleLiveDemoClick = (e: React.MouseEvent) => {
      if (isARK) {
        e.preventDefault();
        setShowDemoModal(true);
      } else if (isECOTRACK) {
        e.preventDefault();
        setShowEcoTrackDemoModal(true);
      }
    };

  return (
    <Card
      key={index}
      className={`group overflow-hidden card-gradient border-border/50 hover:border-primary/50 smooth-transition hover:shadow-glow slide-in-up stagger-${index + 1} relative`}
    >
      {/* Modal overlay and message */}
      {(isAEP || isARK || isECOTRACK) && showModal && (
        <>
          <div className="absolute inset-0 z-40 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={() => setShowModal(false)} />
            <div className="z-50 w-full max-w-xs mx-auto bg-white dark:bg-zinc-900 rounded-lg shadow-lg p-6 flex flex-col items-center justify-center border border-red-400 animate-fade-in" style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
              <div className="text-center text-red-600 font-semibold text-base mb-4">
                {isAEP
                  ? 'Code unavailable due to company ownership and confidentiality.'
                  : isARK
                  ? 'Code unavailable due to academic intellectual property rights.'
                  : 'Code unavailable due to academic intellectual property rights.'}
              </div>
              <Button onClick={() => setShowModal(false)} className="mt-2 w-full" variant="destructive">Close</Button>
            </div>
          </div>
          <style>{`
            .animate-fade-in { animation: fadeInModal 0.2s; }
            @keyframes fadeInModal { from { opacity: 0; transform: scale(0.95) translate(-50%, -50%); } to { opacity: 1; transform: scale(1) translate(-50%, -50%); } }
          `}</style>
        </>
      )}
      <div
        className="aspect-video overflow-hidden relative"
  onMouseEnter={() => (isAEP || isARK || isPORTFOLIO || isCICT || isCORN || isSCMS || isECOTRACK) && setCarouselActive(true)}
  onMouseLeave={() => (isAEP || isARK || isPORTFOLIO || isCICT || isCORN || isSCMS || isECOTRACK) && setCarouselActive(false)}
        style={isAEP && showModal ? { filter: 'blur(4px)', pointerEvents: 'none' } : {}}
      >
  {(isAEP || isARK || isPORTFOLIO || isCICT || isCORN || isSCMS || isECOTRACK) && project.images ? (
          <img
            src={project.images[carouselIndex]}
            alt={project.title}
            className={`w-full h-full object-cover group-hover:scale-110 transition-all duration-400 ease-in-out absolute top-0 left-0 ${getSlideClass()}`}
            style={{ transitionProperty: 'opacity, transform' }}
          />
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        )}
        {/* Carousel dots for AEP/ARK */}
  {(isAEP || isARK || isPORTFOLIO || isCICT || isCORN || isSCMS || isECOTRACK) && project.images && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
            {project.images.map((_: any, i: number) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full ${i === carouselIndex ? 'bg-primary' : 'bg-white/50'} border border-white/70`}
              />
            ))}
          </div>
        )}
      </div>
      <CardHeader>
        <CardTitle className="text-xl">{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((tech: string) => (
            <Badge key={tech} variant="secondary" className="bg-muted">
              {tech}
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          {(isARK || isECOTRACK) ? (
            <Button size="sm" className="bg-primary hover:bg-primary/80" onClick={handleLiveDemoClick}>
              <ExternalLink className="h-4 w-4 mr-2" />
              Live Demo
            </Button>
          ) : project.liveUrl === "#" ? (
            <Button size="sm" className="bg-primary hover:bg-primary/80">
              <ExternalLink className="h-4 w-4 mr-2" />
              Live Demo
            </Button>
          ) : (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <Button size="sm" className="bg-primary hover:bg-primary/80">
                <ExternalLink className="h-4 w-4 mr-2" />
                Live Demo
              </Button>
            </a>
          )}
          {project.githubUrl && project.githubUrl !== "#" ? (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Button
                size="sm"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Github className="h-4 w-4 mr-2" />
                Code
              </Button>
            </a>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              onClick={handleCodeClick}
            >
              <Github className="h-4 w-4 mr-2" />
              Code
            </Button>
          )}
        </div>
      {/* ARK Demo Modal */}
      {isARK && showDemoModal && (
        <>
          <div className="absolute inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={() => setShowDemoModal(false)} />
            <div className="z-50 w-full max-w-md mx-auto bg-white dark:bg-zinc-900 rounded-lg shadow-lg p-6 flex flex-col items-center justify-center border border-primary animate-fade-in" style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
              <div className="text-center text-primary font-semibold text-base mb-4">
                Demo not available — this project runs on a mobile application paired with IoT sensors that needs to be activated before using it. <br></br> <br></br> Please view screenshots instead.
              </div>
              <div className="flex gap-2 w-full">
                <Button onClick={() => { onShowScreenshots && onShowScreenshots(); setShowDemoModal(false); }} className="flex-1" variant="default">View Screenshots</Button>
                <Button onClick={() => setShowDemoModal(false)} className="flex-1" variant="outline">Close</Button>
              </div>
            </div>
          </div>
        </>
      )}
      {/* EcoTrack Demo Modal */}
      {isECOTRACK && showEcoTrackDemoModal && (
        <>
          <div className="absolute inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onClick={() => setShowEcoTrackDemoModal(false)} />
            <div className="z-50 w-full max-w-md mx-auto bg-white dark:bg-zinc-900 rounded-lg shadow-lg p-6 flex flex-col items-center justify-center border border-primary animate-fade-in" style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}>
              <div className="text-center text-primary font-semibold text-base mb-4">
                Demo not available — this project runs on a mobile application. <br /><br /> Please view screenshots instead.
              </div>
              <div className="flex gap-2 w-full">
                <Button onClick={() => { setEcoTrackScreenshots(true); setEcoTrackScreenshotIndex(0); setShowEcoTrackDemoModal(false); }} className="flex-1" variant="default">View Screenshots</Button>
                <Button onClick={() => setShowEcoTrackDemoModal(false)} className="flex-1" variant="outline">Close</Button>
              </div>
            </div>
          </div>
        </>
      )}
      </CardContent>
    </Card>
  );
};

return (
  <>
    {/* ARK Fullscreen Screenshots Viewer (top-level, covers all content) */}
    {showScreenshots && (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95">
        <button className="absolute top-4 right-4 z-60 text-white text-2xl bg-black/60 rounded-full px-4 py-2 hover:bg-black/80" onClick={() => setShowScreenshots(false)}>
          Close
        </button>
        <button className="absolute left-4 top-1/2 -translate-y-1/2 z-60 text-white text-3xl bg-black/60 rounded-full px-3 py-1 hover:bg-black/80" onClick={() => setScreenshotIndex((screenshotIndex - 1 + arkDemoImages.length) % arkDemoImages.length)}>&lt;</button>
        <img src={arkDemoImages[screenshotIndex]} alt={`Screenshot ${screenshotIndex + 1}`} className="w-screen h-screen object-contain" />
        <button className="absolute right-4 top-1/2 -translate-y-1/2 z-60 text-white text-3xl bg-black/60 rounded-full px-3 py-1 hover:bg-black/80" onClick={() => setScreenshotIndex((screenshotIndex + 1) % arkDemoImages.length)}>&gt;</button>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-60">
          {arkDemoImages.map((_, i) => (
            <span key={i} className={`w-3 h-3 rounded-full border border-white ${i === screenshotIndex ? 'bg-primary' : 'bg-white/40'}`}></span>
          ))}
        </div>
      </div>
    )}
    {ecoTrackScreenshots && (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95">
        <button className="absolute top-4 right-4 z-60 text-white text-2xl bg-black/60 rounded-full px-4 py-2 hover:bg-black/80" onClick={() => setEcoTrackScreenshots(false)}>
          Close
        </button>
        <button className="absolute left-4 top-1/2 -translate-y-1/2 z-60 text-white text-3xl bg-black/60 rounded-full px-3 py-1 hover:bg-black/80" onClick={() => setEcoTrackScreenshotIndex((ecoTrackScreenshotIndex - 1 + ecoTrackDemoImages.length) % ecoTrackDemoImages.length)}>&lt;</button>
        <img src={ecoTrackDemoImages[ecoTrackScreenshotIndex]} alt={`Screenshot ${ecoTrackScreenshotIndex + 1}`} className="w-screen h-screen object-contain" />
        <button className="absolute right-4 top-1/2 -translate-y-1/2 z-60 text-white text-3xl bg-black/60 rounded-full px-3 py-1 hover:bg-black/80" onClick={() => setEcoTrackScreenshotIndex((ecoTrackScreenshotIndex + 1) % ecoTrackDemoImages.length)}>&gt;</button>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-60">
          {ecoTrackDemoImages.map((_, i) => (
            <span key={i} className={`w-3 h-3 rounded-full border border-white ${i === ecoTrackScreenshotIndex ? 'bg-primary' : 'bg-white/40'}`}></span>
          ))}
        </div>
      </div>
    )}
    {/* Main content is hidden when screenshots are open */}
    {!showScreenshots && (
      <div className="min-h-screen pt-16">
      {/* Header with 2:1 aspect ratio, half viewport height */}
      <section
        className="relative flex items-center justify-center overflow-hidden"
        style={{ aspectRatio: '2 / 1', height: '50vh', minHeight: '300px', width: '100%' }}
      >
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            backgroundImage: "url('/src/assets/projects.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 1,
          }}
        />
        <div
          className="absolute inset-0 w-full h-full bg-black/80"
          style={{ zIndex: 2 }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center w-full h-full text-center">
          <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${isVisible ? 'slide-in-up' : ''}`}>MY <span className="text-gradient">PROJECTS</span></h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
        A showcase of my recent work and creative solutions
          </p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Recent Projects</h2>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <FeaturedProjectCard key={index} project={project} index={index} onShowScreenshots={() => { setShowScreenshots(true); setScreenshotIndex(0); }} />
            ))}
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="py-16 px-4 bg-card/30">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">More Projects</h2>
          
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              project.images && project.images.length > 1 ? (
                <FeaturedProjectCard key={index} project={project} index={index} />
              ) : (
                <Card 
                  key={index}
                  className={`group overflow-hidden card-gradient border-border/50 hover:border-primary/50 smooth-transition hover:shadow-glow slide-in-up stagger-${index + 1}`}
                >
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <CardDescription className="text-sm">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs bg-muted">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="secondary" className="text-xs bg-muted">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                        <Button size="sm" className="w-full bg-primary hover:bg-primary/80">
                          <ExternalLink className="h-3 w-3 mr-1" />
                          Demo
                        </Button>
                      </a>
                      <Button size="sm" variant="outline" className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                        <Github className="h-3 w-3 mr-1" />
                        Code
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            ))}
          </div>
        </div>
      </section>
      </div>
    )}
  </>
);
};

export default Projects;
