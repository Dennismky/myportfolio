import { Phone, Mail, Globe, ExternalLink, Github, Server, Code, Database, Shield, ServerCog, Bolt, Laptop, PaintbrushVertical, Cloud, GraduationCap, Tag, AlertTriangle, Dumbbell, Bot, CalendarCheck } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { ProfileImageUpload } from "@/components/profile-image-upload";
import { useLanguage } from "@/components/language-provider";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Portfolio() {
  const { t } = useLanguage();

  const frontendSkills = ["HTML5", "CSS3", "Tailwind CSS", "JavaScript (ES6+)", "React", "Responsive Design"];
  const backendSkills = ["Python (Flask)", "SQLAlchemy", "REST APIs", "JSON Server"];
  const databaseSkills = ["MySQL", "SQLite", "PostgreSQL"];
  const practiceSkills = ["CI/CD workflows", "Git/GitHub", "Agile (ClickUp)", "Environment Config"];
  const securitySkills = ["JWT implementation", "Route protection", "User role management", "Error handling"];
  const otherSkills = ["API integration", "Maps & Data Visualization", "Debugging & Performance"];

  const projects = [
    {
      title: "Jiseti – Corruption Reporting Platform",
      description: "A platform for reporting corruption cases with user/admin roles, JWT authentication, and media uploads.",
      icon: <AlertTriangle className="w-16 h-16 text-primary-foreground" />,
      gradient: "from-primary to-secondary",
      technologies: ["React", "Redux Toolkit", "Flask", "PostgreSQL", "JWT", "Tailwind CSS"],
      links: [
        { label: "Live Demo", icon: <ExternalLink className="w-4 h-4" />, href: "#" },
        { label: "GitHub", icon: <Github className="w-4 h-4" />, href: "#" },
        { label: "API", icon: <Server className="w-4 h-4" />, href: "#" }
      ]
    },
    {
      title: "Fit App – Gym Member Management", 
      description: "A CRUD-based app to manage gym members with search and filter features.",
      icon: <Dumbbell className="w-16 h-16 text-primary-foreground" />,
      gradient: "from-secondary to-accent",
      technologies: ["React", "Tailwind CSS", "Flask", "SQLAlchemy"],
      links: [
        { label: "GitHub Repo", icon: <Github className="w-4 h-4" />, href: "#" }
      ]
    },
    {
      title: "Bot Battlr – Bot Army Game",
      description: "A fun app where users can enlist, battle, and manage a collection of bots.",
      icon: <Bot className="w-16 h-16 text-primary-foreground" />,
      gradient: "from-accent to-primary",
      technologies: ["React", "Tailwind CSS", "JSON Server"],
      links: [
        { label: "GitHub Repo", icon: <Github className="w-4 h-4" />, href: "#" }
      ]
    }
  ];

  const services = [
    {
      icon: <Laptop className="w-12 h-12 text-primary" />,
      title: t("service-1-title"),
      description: t("service-1-desc")
    },
    {
      icon: <PaintbrushVertical className="w-12 h-12 text-secondary" />,
      title: t("service-2-title"),
      description: t("service-2-desc")
    },
    {
      icon: <Database className="w-12 h-12 text-accent" />,
      title: t("service-3-title"),
      description: t("service-3-desc")
    },
    {
      icon: <Shield className="w-12 h-12 text-primary" />,
      title: t("service-4-title"),
      description: t("service-4-desc")
    },
    {
      icon: <Cloud className="w-12 h-12 text-secondary" />,
      title: t("service-5-title"),
      description: t("service-5-desc")
    },
    {
      icon: <CalendarCheck className="w-12 h-12 text-accent" />,
      title: t("service-6-title"),
      description: t("service-6-desc")
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header Section */}
      <header className="pt-24 pb-16 bg-gradient-to-br from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-4" data-testid="text-header-name">
              {t("header-name")}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90" data-testid="text-header-title">
              {t("header-title")}
            </p>
            
            <ProfileImageUpload />

            <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 text-primary-foreground/90">
              <div className="flex items-center space-x-2" data-testid="contact-phone-header">
                <Phone className="w-4 h-4" />
                <span>+254746906609</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="contact-email-header">
                <Mail className="w-4 h-4" />
                <span>dennismky@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2" data-testid="contact-website-header">
                <Globe className="w-4 h-4" />
                <span>denniskyaloportfolio.vercel.app</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-foreground" data-testid="text-about-title">
              {t("about-title")}
            </h2>
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <p className="text-lg leading-relaxed text-muted-foreground" data-testid="text-about-description">
                  {t("about-description")}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-16 bg-muted">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground" data-testid="text-skills-title">
              {t("skills-title")}
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Frontend Skills */}
              <Card className="shadow-lg hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Code className="w-6 h-6 text-primary mr-3" />
                    <h3 className="text-xl font-semibold" data-testid="text-skills-frontend-title">
                      {t("skills-frontend")}
                    </h3>
                  </div>
                  <div className="space-y-2" data-testid="container-frontend-skills">
                    {frontendSkills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-primary/10 text-primary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Backend Skills */}
              <Card className="shadow-lg hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Server className="w-6 h-6 text-secondary mr-3" />
                    <h3 className="text-xl font-semibold" data-testid="text-skills-backend-title">
                      {t("skills-backend")}
                    </h3>
                  </div>
                  <div className="space-y-2" data-testid="container-backend-skills">
                    {backendSkills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-secondary/10 text-secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Database Skills */}
              <Card className="shadow-lg hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Database className="w-6 h-6 text-accent mr-3" />
                    <h3 className="text-xl font-semibold" data-testid="text-skills-database-title">
                      {t("skills-database")}
                    </h3>
                  </div>
                  <div className="space-y-2" data-testid="container-database-skills">
                    {databaseSkills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-accent/10 text-accent">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Development Practices */}
              <Card className="shadow-lg hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <ServerCog className="w-6 h-6 text-primary mr-3" />
                    <h3 className="text-xl font-semibold" data-testid="text-skills-practices-title">
                      {t("skills-practices")}
                    </h3>
                  </div>
                  <div className="space-y-2" data-testid="container-practices-skills">
                    {practiceSkills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-primary/10 text-primary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Authentication & Security */}
              <Card className="shadow-lg hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Shield className="w-6 h-6 text-secondary mr-3" />
                    <h3 className="text-xl font-semibold" data-testid="text-skills-security-title">
                      {t("skills-security")}
                    </h3>
                  </div>
                  <div className="space-y-2" data-testid="container-security-skills">
                    {securitySkills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-secondary/10 text-secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Other Skills */}
              <Card className="shadow-lg hover-lift">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Bolt className="w-6 h-6 text-accent mr-3" />
                    <h3 className="text-xl font-semibold" data-testid="text-skills-other-title">
                      {t("skills-other")}
                    </h3>
                  </div>
                  <div className="space-y-2" data-testid="container-other-skills">
                    {otherSkills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="bg-accent/10 text-accent">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground" data-testid="text-services-title">
              {t("services-title")}
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="shadow-lg hover-lift text-center">
                  <CardContent className="p-8">
                    <div className="mb-4 flex justify-center" data-testid={`icon-service-${index}`}>
                      {service.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-4" data-testid={`text-service-title-${index}`}>
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground" data-testid={`text-service-desc-${index}`}>
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 bg-muted">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground" data-testid="text-projects-title">
              {t("projects-title")}
            </h2>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Card key={index} className="shadow-lg overflow-hidden hover-lift">
                  <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                    <div data-testid={`icon-project-${index}`}>
                      {project.icon}
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-3" data-testid={`text-project-title-${index}`}>
                      {t(`project-${index + 1}-title`)}
                    </h3>
                    <p className="text-muted-foreground mb-4" data-testid={`text-project-desc-${index}`}>
                      {t(`project-${index + 1}-desc`)}
                    </p>
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2" data-testid={`container-project-tech-${index}`}>
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs bg-primary/10 text-primary">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div className="flex space-x-3" data-testid={`container-project-links-${index}`}>
                      {project.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          className="text-accent hover:text-accent/80 text-sm font-medium flex items-center"
                          data-testid={`link-project-${index}-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          {link.icon}
                          <span className="ml-1">{link.label}</span>
                        </a>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-foreground" data-testid="text-education-title">
              {t("education-title")}
            </h2>
            
            <div className="space-y-8">
              {/* Software Engineering Tag */}
              <Card className="shadow-lg hover-lift">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-accent/10 p-3 rounded-full">
                      <Tag className="w-6 h-6 text-accent" data-testid="icon-education-1" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2" data-testid="text-education-1-title">
                        {t("education-1-title")}
                      </h3>
                      <p className="text-muted-foreground mb-2" data-testid="text-education-1-school">
                        {t("education-1-school")}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span data-testid="text-education-1-date">{t("education-1-date")}</span>
                        <Badge className="bg-accent/10 text-accent" data-testid="badge-education-1-status">
                          {t("education-1-status")}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Medical Engineering */}
              <Card className="shadow-lg hover-lift">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/10 p-3 rounded-full">
                      <GraduationCap className="w-6 h-6 text-primary" data-testid="icon-education-2" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2" data-testid="text-education-2-title">
                        {t("education-2-title")}
                      </h3>
                      <p className="text-muted-foreground mb-2" data-testid="text-education-2-school">
                        {t("education-2-school")}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span data-testid="text-education-2-date">{t("education-2-date")}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-foreground" data-testid="text-contact-title">
              {t("contact-title")}
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="shadow-lg hover-lift">
                <CardContent className="p-6 text-center">
                  <Phone className="w-8 h-8 text-primary mb-4 mx-auto" data-testid="icon-contact-phone" />
                  <h3 className="font-semibold mb-2" data-testid="text-contact-phone-label">
                    {t("contact-phone")}
                  </h3>
                  <p className="text-muted-foreground" data-testid="text-contact-phone-value">
                    +254746906609
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover-lift">
                <CardContent className="p-6 text-center">
                  <Mail className="w-8 h-8 text-secondary mb-4 mx-auto" data-testid="icon-contact-email" />
                  <h3 className="font-semibold mb-2" data-testid="text-contact-email-label">
                    {t("contact-email")}
                  </h3>
                  <p className="text-muted-foreground" data-testid="text-contact-email-value">
                    dennismky@gmail.com
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover-lift">
                <CardContent className="p-6 text-center">
                  <Globe className="w-8 h-8 text-accent mb-4 mx-auto" data-testid="icon-contact-website" />
                  <h3 className="font-semibold mb-2" data-testid="text-contact-website-label">
                    {t("contact-website")}
                  </h3>
                  <p className="text-muted-foreground" data-testid="text-contact-website-value">
                    denniskyaloportfolio.vercel.app
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover-lift">
                <CardContent className="p-6 text-center">
                  <Github className="w-8 h-8 text-primary mb-4 mx-auto" data-testid="icon-contact-github" />
                  <h3 className="font-semibold mb-2" data-testid="text-contact-github-label">
                    {t("contact-github")}
                  </h3>
                  <p className="text-muted-foreground" data-testid="text-contact-github-value">
                    @denniskyalo
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-8">
        <div className="container mx-auto px-6 text-center">
          <p data-testid="text-footer">
            {t("footer-text")}
          </p>
        </div>
      </footer>
    </div>
  );
}
