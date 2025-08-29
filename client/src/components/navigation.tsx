import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "./language-provider";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setIsMobileMenuOpen(false);
  };

  const languages = [
    { code: "en", flag: "🇺🇸", name: "English" },
    { code: "sw", flag: "🇰🇪", name: "Kiswahili" },
    { code: "es", flag: "🇪🇸", name: "Español" },
    { code: "fr", flag: "🇫🇷", name: "Français" }
  ];

  return (
    <>
      {/* Language Selector */}
      <div className="fixed top-4 right-4 z-50 no-print">
        <div className="bg-card rounded-lg shadow-lg border border-border p-2">
          <Select value={language} onValueChange={setLanguage} data-testid="select-language">
            <SelectTrigger className="w-auto border-0 focus:ring-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages.map((lang) => (
                <SelectItem key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-card/80 backdrop-blur-sm border-b border-border z-40 no-print">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-bold text-primary" data-testid="text-nav-logo">
              Dennis Kyalo
            </div>
            <div className="hidden md:flex space-x-6">
              <button 
                onClick={() => scrollToSection("about")}
                className="text-sm font-medium hover:text-primary transition-colors"
                data-testid="button-nav-about"
              >
                {t("nav-about")}
              </button>
              <button 
                onClick={() => scrollToSection("skills")}
                className="text-sm font-medium hover:text-primary transition-colors"
                data-testid="button-nav-skills"
              >
                {t("nav-skills")}
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="text-sm font-medium hover:text-primary transition-colors"
                data-testid="button-nav-services"
              >
                {t("nav-services")}
              </button>
              <button 
                onClick={() => scrollToSection("projects")}
                className="text-sm font-medium hover:text-primary transition-colors"
                data-testid="button-nav-projects"
              >
                {t("nav-projects")}
              </button>
              <button 
                onClick={() => scrollToSection("education")}
                className="text-sm font-medium hover:text-primary transition-colors"
                data-testid="button-nav-education"
              >
                {t("nav-education")}
              </button>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-sm font-medium hover:text-primary transition-colors"
                data-testid="button-nav-contact"
              >
                {t("nav-contact")}
              </button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-card z-30 md:hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            <button 
              onClick={() => scrollToSection("about")}
              className="text-lg font-medium hover:text-primary transition-colors"
              data-testid="button-mobile-about"
            >
              {t("nav-about")}
            </button>
            <button 
              onClick={() => scrollToSection("skills")}
              className="text-lg font-medium hover:text-primary transition-colors"
              data-testid="button-mobile-skills"
            >
              {t("nav-skills")}
            </button>
            <button 
              onClick={() => scrollToSection("services")}
              className="text-lg font-medium hover:text-primary transition-colors"
              data-testid="button-mobile-services"
            >
              {t("nav-services")}
            </button>
            <button 
              onClick={() => scrollToSection("projects")}
              className="text-lg font-medium hover:text-primary transition-colors"
              data-testid="button-mobile-projects"
            >
              {t("nav-projects")}
            </button>
            <button 
              onClick={() => scrollToSection("education")}
              className="text-lg font-medium hover:text-primary transition-colors"
              data-testid="button-mobile-education"
            >
              {t("nav-education")}
            </button>
            <button 
              onClick={() => scrollToSection("contact")}
              className="text-lg font-medium hover:text-primary transition-colors"
              data-testid="button-mobile-contact"
            >
              {t("nav-contact")}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
