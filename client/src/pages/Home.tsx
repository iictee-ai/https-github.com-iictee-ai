import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { BookOpen, Music, Globe, Heart, Users, Utensils, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const galleryImages = [
    { src: "/academy-enhanced-2.png", alt: "Academy interior hallway with students", title: "Learning Environment" },
    { src: "/academy-enhanced-3.png", alt: "Academy exterior building with students", title: "Our Campus" },
    { src: "/IMG-20251029-WA0018.jpg", alt: "Academy building under construction", title: "Building the Future" },
    { src: "/IMG-20251029-WA0016.jpg", alt: "Academy building exterior view", title: "Exterior View" }
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const programmes = [
    {
      icon: BookOpen,
      title: "Academic Excellence",
      description: "Comprehensive curriculum with personalized learning, small class sizes, and passionate teachers.",
      color: "bg-blue-50",
      accentColor: "text-blue-600"
    },
    {
      icon: Users,
      title: "Leadership & Mentorship",
      description: "Developing confident leaders with strong values, effective communication, and decision-making skills.",
      color: "bg-green-50",
      accentColor: "text-green-600"
    },
    {
      icon: Globe,
      title: "German Language & Global Skills",
      description: "Free German classes opening doors to international opportunities and cultural awareness.",
      color: "bg-amber-50",
      accentColor: "text-amber-600"
    },
    {
      icon: Music,
      title: "Talent & Creativity",
      description: "Music, drama, art, and film studies to express creativity and discover unique potential.",
      color: "bg-purple-50",
      accentColor: "text-purple-600"
    },
    {
      icon: Utensils,
      title: "Nutrition & Welfare",
      description: "Daily nutritious lunches and holistic support ensuring every child learns with energy and joy.",
      color: "bg-orange-50",
      accentColor: "text-orange-600"
    },
    {
      icon: Heart,
      title: "Our Mission",
      description: "Building Brilliance Through Learning and Love - transforming the whole child.",
      color: "bg-red-50",
      accentColor: "text-red-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#8B2E3B] to-[#A0826D] flex items-center justify-center text-white font-bold text-lg">
                BGA
              </div>
              <div className="hidden sm:block">
                <h1 className="font-bold text-sm text-foreground">The Bennie Griffins Academy</h1>
                <p className="text-xs text-muted-foreground">Building Brilliance Through Learning and Love</p>
              </div>
            </a>
          </Link>
          <div className="flex items-center gap-6">
            <a href="#programmes" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Programmes</a>
            <a href="#gallery" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Gallery</a>
            <a href="#about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">About</a>
            <a href="#contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Contact</a>
            <a href="#enroll" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Enroll</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F5E6D3] via-white to-[#8BA89B]/10 py-20 md:py-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Welcome to <span className="text-primary">The Bennie Griffins Academy</span>
                </h1>
                <p className="text-xl text-muted-foreground font-semibold">Building Brilliance Through Learning and Love</p>
              </div>
              <p className="text-lg text-foreground/80 leading-relaxed">
                At The Bennie Griffins Academy, education is more than the classroom. It's a holistic journey that nurtures each child's mind, talent, and character. We believe true education transforms the whole child.
              </p>
              <div className="flex gap-4 pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  Learn More
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  Schedule a Tour
                </Button>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/academy-enhanced-3.png"
                  alt="Academy building"
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes Section */}
      <section id="programmes" className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Programmes</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Carefully designed to help every learner discover and develop their God-given potential — academically, socially, and creatively.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programmes.map((programme, index) => {
              const Icon = programme.icon;
              return (
                <Card key={index} className={`${programme.color} border-0 shadow-md hover:shadow-lg transition-shadow`}>
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-white flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 ${programme.accentColor}`} />
                    </div>
                    <CardTitle className="text-foreground">{programme.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80">{programme.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Campus</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore the beautiful facilities and welcoming environment of The Bennie Griffins Academy.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-br from-[#8BA89B] to-[#2C3E50] rounded-2xl overflow-hidden shadow-2xl">
              {/* Main Image */}
              <div className="relative h-96 md:h-[500px] overflow-hidden">
                <img
                  src={galleryImages[currentImageIndex].src}
                  alt={galleryImages[currentImageIndex].alt}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
              </div>

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-white text-2xl font-bold">{galleryImages[currentImageIndex].title}</h3>
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary rounded-full p-2 transition-all z-10"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-primary rounded-full p-2 transition-all z-10"
                aria-label="Next image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Image Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentImageIndex ? "bg-primary w-8" : "bg-border hover:bg-muted"
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-gradient-to-br from-[#2C3E50] to-[#1A2332] text-white">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">Why Choose BGA?</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#8B2E3B] flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Holistic Education</h3>
                    <p className="text-white/80">We teach, feed, mentor, and empower every child.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#8B2E3B] flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Personalized Learning</h3>
                    <p className="text-white/80">Small class sizes ensure no child is left behind.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#8B2E3B] flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">✓</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Global Opportunities</h3>
                    <p className="text-white/80">German language classes open international doors.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-[#8BA89B] to-[#A0826D] rounded-2xl h-96 flex items-center justify-center text-white">
              <div className="text-center">
                <div className="text-6xl mb-4">🌟</div>
                <p className="text-lg font-semibold">Excellence in Education</p>
                <p className="text-sm text-white/80">Since Day One</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enroll Section */}
      <section id="enroll" className="py-20 md:py-32 bg-gradient-to-br from-[#F5E6D3] to-white">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12 space-y-4">
              <h2 className="text-4xl font-bold text-foreground">Enroll Your Child Today</h2>
              <p className="text-lg text-muted-foreground">
                Join The Bennie Griffins Academy and give your child the gift of holistic education.
              </p>
            </div>

            <Card className="border-2 border-primary/20 shadow-lg">
              <CardHeader>
                <CardTitle>Enrollment Form</CardTitle>
                <CardDescription>Fill in your details and we'll get back to you shortly</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Parent/Guardian Name</label>
                      <input type="text" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
                      <input type="email" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your email" />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Child's Name</label>
                      <input type="text" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Child's name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Age/Grade</label>
                      <input type="text" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Age or grade level" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your phone number" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                    <textarea className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" rows={4} placeholder="Tell us about your child and why you're interested in BGA"></textarea>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white">Submit Enrollment</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-white">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12 space-y-4">
              <h2 className="text-4xl font-bold text-foreground">Get In Touch</h2>
              <p className="text-lg text-muted-foreground">
                We'd love to hear from you. Whether you're a parent, volunteer, or partner, your voice matters to us.
              </p>
            </div>

            <Card className="border-2 border-primary/20 shadow-lg">
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground flex items-center gap-2">
                      <span>📍</span> Address
                    </p>
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=7,+Onipede+Street+Shomefun+Adiyan" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-primary hover:text-primary/80 font-medium text-sm"
                    >
                      Search on Google Maps
                    </a>
                    <p className="text-muted-foreground">School Address: 7, Onipede Street Shomefun Adiyan</p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground flex items-center gap-2">
                      <span>📧</span> Email
                    </p>
                    <p className="text-muted-foreground">info@benniegriffinsacademy.org</p>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground flex items-center gap-2">
                      <span>📞</span> Phone
                    </p>
                    <a href="tel:+2349083479853" className="text-muted-foreground hover:text-primary transition-colors">+234 (0)908 347 9853</a>
                  </div>
                  <div className="space-y-2">
                    <p className="font-semibold text-foreground flex items-center gap-2">
                      <span>🕓</span> Hours
                    </p>
                    <p className="text-muted-foreground">Mon - Fri: 8:00 AM - 4:00 PM</p>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h3 className="font-semibold text-foreground mb-4">Send us a Message</h3>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Name</label>
                      <input type="text" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Email</label>
                      <input type="email" className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your email" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Message</label>
                      <textarea className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary" rows={4} placeholder="Your message"></textarea>
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-white">Send Message</Button>
                  </form>
                </div>

                <div className="border-t border-border pt-6">
                  <p className="font-semibold text-foreground mb-4">Follow Us</p>
                  <div className="flex gap-4">
                    <a href="https://facebook.com/BennieGriffinsAcademy" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 font-medium">Facebook</a>
                    <a href="https://instagram.com/BennieGriffinsAcademy" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 font-medium">Instagram</a>
                    <a href="https://linkedin.com/company/bennie-griffins-academy" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 font-medium">LinkedIn</a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-charcoal-bg bg-[#2C3E50] text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#8B2E3B] flex items-center justify-center font-bold">BGA</div>
                <span className="font-semibold">The Bennie Griffins Academy</span>
              </div>
              <p className="text-white/80">Building Brilliance Through Learning and Love</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-white/80">
                <li><a href="#programmes" className="hover:text-white transition-colors">Programmes</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <p className="text-white/80 text-sm">info@benniegriffinsacademy.org</p>
              <p className="text-white/80 text-sm">7, Onipede Street Shomefun Adiyan</p>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/80">
            <p>&copy; 2024 The Bennie Griffins Academy. All rights reserved. | It takes a village to raise a child, and a vision to raise a nation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
