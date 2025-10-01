import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import ParallaxSection from "@/components/ParallaxSection";
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, Facebook } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon!",
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      value: "rjdelariarte07@gmail.com",
      href: "mailto:rjdelariarte07@gmail.com"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Mobile Number",
      value: "0969-209-8961",
      href: "mobile:0969-209-8961"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      value: "Burgos-Regidor (Pob.) Dumangas, Iloilo",
      href: "#"
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="h-5 w-5" />,
      name: "GitHub",
      href: "https://github.com/NovaProxima07",
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      name: "LinkedIn",
      href: "https://linkedin.com/in/rj-delariarte-00ba48259",
    },
    {
      icon: <Facebook className="h-5 w-5" />,
      name: "Facebookr",
      href: "https://www.facebook.com/rj.delariarte/",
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
            backgroundImage: "url('/src/assets/contact.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            zIndex: 1,
          }}
        />
        <div
          className="absolute inset-0 w-full h-full bg-black/60"
          style={{ zIndex: 2 }}
        />
        <div className="relative z-10 flex flex-col items-center justify-center w-full h-full text-center">
          <h1 className={`text-5xl md:text-6xl font-bold mb-6 ${isVisible ? 'slide-in-up' : ''}`}>GET IN <span className="text-gradient">TOUCH</span></h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have a project in mind? Let's talk how we can work together to bring your ideas to life.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column: Contact Information */}
            <div>
              <Card className={`card-gradient border-border/50 slide-in-up stagger-2`}>
                <CardHeader>
                  <CardTitle className="text-2xl">CONTACT INFORMATION</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.href}
                      className="flex items-center gap-4 p-4 rounded-lg bg-background/30 hover:bg-background/50 smooth-transition group"
                    >
                      <div className="text-primary group-hover:scale-110 transition-transform">
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-medium">{info.title}</h3>
                        <p className="text-muted-foreground">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Right Column: Follow Me & Availability stacked */}
            <div className="flex flex-col gap-8">
              <Card className={`card-gradient border-border/50 slide-in-up stagger-3`}>
                <CardHeader>
                  <CardTitle className="text-2xl">FOLLOW ME</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        size="icon"
                        asChild
                        className="border-primary/30 hover:border-primary hover:bg-primary hover:text-primary-foreground group"
                      >
                        <a 
                          href={social.href} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="group-hover:scale-110 transition-transform"
                        >
                          {social.icon}
                          <span className="sr-only">{social.name}</span>
                        </a>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className={`card-gradient border-border/50 slide-in-up stagger-4`}>
                <CardHeader>
                  <CardTitle className="text-2xl">AVAILABILITY</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
                      <span className="text-accent font-medium">Available for new projects</span>
                    </div>
                    <p className="text-muted-foreground">
                      I'm currently accepting new freelance projects and full-time opportunities.
                      Expected response time: 24-48 hours.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;