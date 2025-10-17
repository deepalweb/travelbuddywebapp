import React, { useState, useEffect } from 'react';
import { LoadingSpinner } from './components/LoadingSpinner';
import { NewsletterForm } from './components/NewsletterForm';
import { FAQ } from './components/FAQ';
import { Pricing } from './components/Pricing';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  MapPin, 
  Compass, 
  Smartphone, 
  Brain, 
  Star, 
  Users, 
  Download,
  ChevronRight,
  Menu,
  X,
  Globe,
  Calendar,
  Camera,
  Heart
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: "AI Trip Planner & Assistant",
    description: "Advanced AI creates personalized itineraries, suggests activities based on weather and time, and provides intelligent travel recommendations with local insider tips.",
    highlight: "Smart planning with AI"
  },
  {
    icon: MapPin,
    title: "Discover Local Hidden Gems",
    description: "Find secret local spots that only locals know! Real-time discovery of authentic restaurants, hidden attractions, and off-the-beaten-path experiences across 500+ cities worldwide.",
    highlight: "Local insider secrets revealed"
  },
  {
    icon: Users,
    title: "Travel Community & Social",
    description: "Instagram-style feed, stories, and social interactions. Follow travelers, share experiences, discover content through hashtags, and get inspired by the community.",
    highlight: "Connect with travelers"
  },
  {
    icon: Globe,
    title: "Deals & Offline Features",
    description: "Access real-time deals from local businesses, offline trip data, emergency services, and comprehensive travel statistics with achievement badges.",
    highlight: "Save money & travel offline"
  }
];

const testimonials = [
  {
    name: "Sarah Chen",
    location: "Digital Nomad",
    avatar: "SC",
    rating: 5,
    text: "TravelBuddy's AI planner saved me hours of research. It found amazing local spots in Tokyo I never would have discovered on my own!"
  },
  {
    name: "Mark Rodriguez",
    location: "Adventure Traveler",
    avatar: "MR",
    rating: 5,
    text: "The smart recommendations are incredible. It suggested indoor activities when it started raining and outdoor spots when the weather cleared."
  },
  {
    name: "Emily Watson",
    location: "Family Traveler",
    avatar: "EW",
    rating: 5,
    text: "Planning family trips is now so easy. The app considers our kids' needs and finds family-friendly places with accurate timing estimates."
  }
];

const stats = [
  { value: "100K+", label: "Happy Travelers" },
  { value: "4.8", label: "App Store Rating" },
  { value: "500+", label: "Cities Covered" },
  { value: "1M+", label: "Places Discovered" }
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => setIsDownloading(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 gradient-ocean rounded-lg flex items-center justify-center">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-heading text-foreground">TravelBuddy</span>
            </button>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-muted-foreground hover:text-foreground transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('pricing')} className="text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </button>
              <button onClick={() => scrollToSection('faq')} className="text-muted-foreground hover:text-foreground transition-colors">
                FAQ
              </button>
              <button onClick={() => scrollToSection('download')} className="text-muted-foreground hover:text-foreground transition-colors">
                Download
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-card border-b border-border">
            <div className="px-4 py-4 space-y-4">
              <button onClick={() => scrollToSection('features')} className="block text-muted-foreground hover:text-foreground transition-colors">
                Features
              </button>
              <button onClick={() => scrollToSection('pricing')} className="block text-muted-foreground hover:text-foreground transition-colors">
                Pricing
              </button>
              <button onClick={() => scrollToSection('faq')} className="block text-muted-foreground hover:text-foreground transition-colors">
                FAQ
              </button>
              <button onClick={() => scrollToSection('testimonials')} className="block text-muted-foreground hover:text-foreground transition-colors">
                Reviews
              </button>
              <button onClick={() => scrollToSection('download')} className="block text-muted-foreground hover:text-foreground transition-colors">
                Download
              </button>
            </div>
          </div>
        )}
      </nav>
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 gradient-hero opacity-20"></div>
          <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-up">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                🤖 Powered by AI Intelligence
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold font-heading text-foreground mb-6 leading-tight">
                Travel & Discover
                <span className="block text-primary">Hidden Local Gems</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Your ultimate travel guide to discover authentic local experiences, hidden restaurants, secret travel spots, and off-the-beaten-path adventures. Smart travel planning with local insider knowledge for unforgettable journeys.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="gradient-sunset text-white border-0 hover:opacity-90 group"
                  onClick={handleDownload}
                  disabled={isDownloading}
                >
                  {isDownloading ? (
                    <><LoadingSpinner size="sm" className="mr-2" /> Downloading...</>
                  ) : (
                    <>Download Now <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" /></>
                  )}
                </Button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative animate-float">
              {/* iPhone Mockup */}
              <div className="relative mx-auto w-72 h-[580px]">
                {/* iPhone Frame */}
                <div className="relative w-full h-full bg-gray-900 rounded-[3rem] p-2 shadow-2xl">
                  {/* Screen */}
                  <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative">
                    {/* Dynamic Island */}
                    <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full z-10"></div>
                    
                    {/* Screen Content */}
                    <div className="w-full h-full bg-gradient-to-br from-blue-50 to-green-50 relative overflow-hidden">
                      {/* Status Bar */}
                      <div className="flex justify-between items-center px-6 pt-14 pb-2 text-black text-sm font-medium">
                        <span>9:41</span>
                        <div className="flex items-center space-x-1">
                          <div className="w-4 h-2 border border-black rounded-sm">
                            <div className="w-3 h-1 bg-black rounded-sm m-0.5"></div>
                          </div>
                        </div>
                      </div>
                      
                      {/* App Header */}
                      <div className="px-6 py-4">
                        <div className="flex items-center space-x-3 mb-6">
                          <div className="w-8 h-8 gradient-ocean rounded-lg flex items-center justify-center">
                            <Compass className="w-4 h-4 text-white" />
                          </div>
                          <span className="text-xl font-bold text-gray-800">TravelBuddy</span>
                        </div>
                        
                        {/* Search Bar */}
                        <div className="bg-white rounded-2xl px-4 py-3 shadow-sm mb-4">
                          <div className="flex items-center space-x-3">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-500 text-sm">Where to next?</span>
                          </div>
                        </div>
                        
                        {/* Quick Actions */}
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div className="bg-white rounded-xl p-3 shadow-sm">
                            <Calendar className="w-5 h-5 text-blue-500 mb-2" />
                            <span className="text-xs font-medium text-gray-700">Plan Trip</span>
                          </div>
                          <div className="bg-white rounded-xl p-3 shadow-sm">
                            <Globe className="w-5 h-5 text-green-500 mb-2" />
                            <span className="text-xs font-medium text-gray-700">Explore</span>
                          </div>
                        </div>
                        
                        {/* Featured Destination Card */}
                        <div className="bg-white rounded-2xl p-4 shadow-sm">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <h3 className="font-semibold text-gray-800 text-sm">Paris, France</h3>
                              <p className="text-xs text-gray-500">5 day itinerary</p>
                            </div>
                            <div className="flex">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                          </div>
                          <div className="w-full h-20 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg mb-3 flex items-center justify-center">
                            <Camera className="w-6 h-6 text-gray-400" />
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-xs text-gray-500">AI curated</span>
                            <div className="bg-blue-100 text-blue-600 px-2 py-1 rounded-full text-xs font-medium">
                              Recommended
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Bottom Navigation */}
                      <div className="absolute bottom-8 left-0 right-0 mx-6">
                        <div className="bg-white/90 backdrop-blur-md rounded-2xl px-6 py-3 shadow-lg">
                          <div className="flex justify-around items-center">
                            <div className="flex flex-col items-center">
                              <MapPin className="w-5 h-5 text-blue-500" />
                              <span className="text-xs text-blue-500 font-medium mt-1">Explore</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <Calendar className="w-5 h-5 text-gray-400" />
                              <span className="text-xs text-gray-400 mt-1">Trips</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <Heart className="w-5 h-5 text-gray-400" />
                              <span className="text-xs text-gray-400 mt-1">Saved</span>
                            </div>
                            <div className="flex flex-col items-center">
                              <Users className="w-5 h-5 text-gray-400" />
                              <span className="text-xs text-gray-400 mt-1">Profile</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full"></div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 gradient-sunset rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
              🚀 Complete Travel Platform
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold font-heading text-foreground mb-6">
              All-in-one travel
              <span className="block text-primary">companion app</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Advanced AI planning, vibrant travel community, exclusive deals, offline maps, emergency services, and comprehensive travel management across 500+ cities worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/30 animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <div className="w-12 h-12 gradient-ocean rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl font-heading">{feature.title}</CardTitle>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge className="bg-secondary/10 text-secondary border-secondary/20">
                    {feature.highlight}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Local Places Highlight Section */}
      <section className="py-20 gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <Badge className="mb-4 bg-white/20 text-white border-white/30">
                🗺️ Local Discovery
              </Badge>
              <h2 className="text-3xl lg:text-5xl font-bold font-heading mb-6">
                Explore like a
                <span className="block">local insider</span>
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Discover authentic local experiences that tourists never find. Our AI connects you with hidden restaurants, secret viewpoints, and neighborhood gems recommended by locals.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                  <div className="text-2xl font-bold mb-1">10K+</div>
                  <div className="text-sm text-white/80">Hidden Local Spots</div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4">
                  <div className="text-2xl font-bold mb-1">Real-time</div>
                  <div className="text-sm text-white/80">Local Recommendations</div>
                </div>
              </div>
              
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                <MapPin className="mr-2 w-5 h-5" />
                Find Local Gems
              </Button>
            </div>
            
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4">🔍 Local Places Near You</h3>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-4 flex items-center space-x-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                      <span className="text-orange-600 font-bold">🍜</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">Hidden Ramen Shop</h4>
                      <p className="text-sm text-gray-500">Local favorite • 2 min walk</p>
                    </div>
                    <div className="text-yellow-500">⭐ 4.9</div>
                  </div>
                  
                  <div className="bg-white rounded-xl p-4 flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <span className="text-green-600 font-bold">🌸</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">Secret Garden View</h4>
                      <p className="text-sm text-gray-500">Hidden spot • 5 min walk</p>
                    </div>
                    <div className="text-yellow-500">⭐ 4.8</div>
                  </div>
                  
                  <div className="bg-white rounded-xl p-4 flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <span className="text-blue-600 font-bold">☕</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-800">Artisan Coffee Corner</h4>
                      <p className="text-sm text-gray-500">Local roastery • 3 min walk</p>
                    </div>
                    <div className="text-yellow-500">⭐ 4.7</div>
                  </div>
                </div>
                
                <div className="mt-4 text-center">
                  <span className="text-white/80 text-sm">+ 47 more local spots nearby</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
              💰 Simple Pricing
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold font-heading text-foreground mb-6">
              Choose your
              <span className="block text-primary">travel plan</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Start free and upgrade as you explore more. All plans include our core AI-powered trip planning features.
            </p>
          </div>
          
          <Pricing />
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-up">
            <h2 className="text-3xl lg:text-4xl font-bold font-heading text-foreground mb-4">
              Stay updated with travel tips
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get the latest travel insights, destination guides, and exclusive features delivered to your inbox.
            </p>
            
            <div className="flex justify-center">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <Badge className="mb-4 bg-secondary/10 text-secondary border-secondary/20">
              💬 What Travelers Say
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold font-heading text-foreground mb-6">
              Loved by travelers
              <span className="block text-secondary">worldwide</span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-border/50 animate-scale-in">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <blockquote className="text-lg text-muted-foreground mb-6 italic leading-relaxed">
                  "{testimonials[activeTestimonial].text}"
                </blockquote>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-semibold">
                    {testimonials[activeTestimonial].avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{testimonials[activeTestimonial].name}</div>
                    <div className="text-sm text-muted-foreground">{testimonials[activeTestimonial].location}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial indicators */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    activeTestimonial === index ? 'bg-primary' : 'bg-border hover:bg-muted-foreground'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Download Section */}
      <section id="download" className="py-20 gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-fade-up">
            <h2 className="text-3xl lg:text-5xl font-bold font-heading text-white mb-6">
              Start your next adventure
              <span className="block">today</span>
            </h2>
            <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
              Join the travel community with AI planning, social features, real-time deals, and offline maps. Complete travel companion for 500+ cities worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 min-w-48 group">
                <Download className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                Download for iOS
              </Button>
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 min-w-48 group" asChild>
                <a href="https://drive.google.com/file/d/1w2qNsg32V9rIn-CqDCG0RsDQGAIyOjtz/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 w-5 h-5 group-hover:animate-bounce" />
                  Download for Android
                </a>
              </Button>
            </div>

            <div className="text-white/75 text-sm">
              Free to download • Premium features available • No ads
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
              ❓ Got Questions?
            </Badge>
            <h2 className="text-3xl lg:text-5xl font-bold font-heading text-foreground mb-6">
              Frequently asked
              <span className="block text-accent">questions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about TravelBuddy and how it can transform your travel planning experience.
            </p>
          </div>
          
          <FAQ />
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 gradient-ocean rounded-lg flex items-center justify-center">
                  <Compass className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold font-heading">TravelBuddy</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Your intelligent travel companion for discovering amazing places and planning perfect trips.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Features</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>AI Trip Planning</li>
                <li>Place Discovery</li>
                <li>Offline Maps</li>
                <li>Smart Recommendations</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Follow us on social media</li>
                <li>Join our community</li>
                <li>Subscribe to updates</li>
              </ul>
            </div>
          </div>
          
          <Separator className="my-8" />
          
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2024 TravelBuddy. All rights reserved.</p>
            <p>Made with <Heart className="inline w-4 h-4 text-red-500" /> for travelers</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
