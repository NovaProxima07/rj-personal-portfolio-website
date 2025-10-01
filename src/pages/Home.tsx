import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ParallaxSection from "@/components/ParallaxSection";
import { ArrowRight, Braces, Code, Lightbulb, Palette, ShieldCheck, Users, Zap } from "lucide-react";

import heroBgVideo from "@/assets/hero-bg.mp4";
import meImage from "@/assets/me.png";


const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: <Code className="h-8 w-8" />,
      title: "Web & Application Development",
      description: "Building secure, maintainable, and scalable web and mobile applications.",
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "UI/UX Design",
      description: "Designing responsive, intuitive, and visually engaging interfaces that provide seamless user experiences.",
    },
    {
      icon: <ShieldCheck className="h-8 w-8" />,
      title: "System Security",
      description: "Applying cybersecurity principles and best practices to ensure data protection, reliable applications, and secure user interactions.",
    },
       {
      icon: <Braces className="h-8 w-8" />,
      title: "Clean Code",
      description: "Writing maintainable, efficient, and structured code following modern best practices.",
    },
       {
      icon: <Users className="h-8 w-8" />,
      title: "Project Leadership",
      description: "Leading teams and coordinating cross-functional efforts to deliver innovative digital solutions from concept to deployment.",
    },
       {
      icon: <Lightbulb className="h-8 w-8" />,
      title: "Problem-Solving & Innovation",
      description: "Transforming complex challenges into practical solutions while optimizing systems for performance, stability, and scalability.",
    },
    
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden parallax-container">
        {/* Background Video */}
        <video
          className="absolute inset-0 z-0 w-full h-full object-cover"
          src={heroBgVideo}
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        />
        {/* Layered Image moved above overlays for full visibility */}
        
        {/* Parallax Elements */}
        {/* ParallaxSection removed as parallax-elements.jpg is no longer used */}

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/70 z-10 pointer-events-none" />
  <div className="absolute inset-0 hero-gradient z-20" />

        {/* Layered Image on top of overlays */}
        <img
          src={meImage}
          alt="Me"
          className="absolute inset-0 w-full h-full object-cover z-30 pointer-events-none select-none transition-all duration-1000"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 30,
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateX(0)' : 'translateX(100px)',
          }}
        />

        {/* Content */}
  <div className="container mx-auto">
  <div className={`relative z-30 text-center px-4 max-w-4xl -ml-40 ${isVisible ? 'slide-in-up' : ''}`}>
    <h1 className="text-5xl md:text-7xl font-bold mb-6">
  <span className="text-gradient">RJ P. DELARIARTE</span>
  <br />
  <span className="text-4xl md:text-6xl font-light">&lt;Full-Stack Developer&gt;</span>
    </h1>
    <p className="text-xl md:text-2xl text-muted-foreground mb-8 stagger-2 slide-in-up">
      Creating chaos into structure — one line of code at a time.
    </p>
  <div className="flex flex-col sm:flex-row gap-4 justify-center stagger-3 slide-in-up">
       <Button variant="outline" asChild className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
        <Link to="/contact">About Me</Link>
      </Button>
      <Button asChild className="bg-primary hover:bg-primary/80 glow-effect">
        <Link to="/projects">
          View My Work
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
   
      
    </div>
  </div>
</div>
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 floating-animation">
          <div className="w-16 h-16 border border-primary/30 rounded-lg rotate-12" />
        </div>
        {/* Removed floating green circle */}
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">WHAT I DO</h2>
            <p className="text-xl text-muted-foreground">
              Passionate about creating exceptional digital experiences
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className={`p-8 text-center card-gradient border-border/50 hover:border-primary/50 smooth-transition hover:shadow-glow group slide-in-up stagger-${index + 1}`}
              >
                <div className="text-primary mb-4 flex justify-center group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      

      {/* CTA Section */}
      <section className="py-20 px-4 bg-card/50">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start a Project?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's work together to bring your ideas to life
          </p>
          <Button asChild className="bg-accent hover:bg-accent/80 text-accent-foreground glow-effect">
            <Link to="/contact">
              Let's Talk
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;