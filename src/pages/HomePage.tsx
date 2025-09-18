import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Users, Sparkles, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import garbaLogo from "@/assets/garba-logo.png";

const HomePage = () => {
  const navigate = useNavigate();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const features = [
    {
      icon: Heart,
      title: "Find Your Perfect Match",
      description: "Connect with compatible Garba partners based on personality and interests"
    },
    {
      icon: Users,
      title: "Safe & Verified",
      description: "All profiles are verified with social media links for authentic connections"
    },
    {
      icon: Sparkles,
      title: "Personality Matching",
      description: "Smart matching based on fun personality questions and preferences"
    },
    {
      icon: Calendar,
      title: "Navratri Ready",
      description: "Perfect timing to find your dance partner for this Navratri season"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header with Logo */}
      <div className="absolute top-6 left-6 z-10">
        <div className="flex items-center space-x-3 cursor-pointer hover-lift" onClick={() => navigate("/")}>
          <img 
            src={garbaLogo} 
            alt="Garba Tinder Logo" 
            className="w-12 h-12 md:w-16 md:h-16 animate-pulse-glow rounded-full shadow-glow"
          />
          <div className="text-white">
            <h2 className="text-xl md:text-2xl font-bold">Garba Tinder</h2>
            <p className="text-xs md:text-sm text-white/80">Find Your Partner</p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-8 pt-16">
          {/* Main Title */}
          <div className="animate-float">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-4">
              Garba
              <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent animate-pulse-glow">
                {" "}Tinder
              </span>
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Find your perfect Garba partner this Navratri! Connect with like-minded people who share your love for dance, culture, and celebration.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8">
            <Button 
              size="lg" 
              variant="festive"
              onClick={() => navigate("/register/boys")}
              className="text-lg px-8 py-6 hover-lift"
            >
              Boys Registration
            </Button>
            <Button 
              size="lg" 
              variant="secondary-festive"
              onClick={() => navigate("/register/girls")}
              className="text-lg px-8 py-6 hover-lift"
            >
              Girls Registration
            </Button>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className={`bg-white/10 backdrop-blur-md border-white/20 text-white hover-lift transition-all duration-300 ${
                hoveredCard === index ? 'bg-white/20 shadow-glow' : ''
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <CardHeader className="text-center">
                <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4 animate-float">
                  <feature.icon size={32} className="text-white" />
                </div>
                <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-white/80 text-center">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/20 shadow-card">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to Find Your Garba Partner?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join hundreds of others looking for their perfect dance partner. Register now and make this Navratri unforgettable!
            </p>
            <Button 
              size="lg" 
              variant="glow"
              onClick={() => navigate("/register")}
              className="text-xl px-12 py-6 animate-pulse-glow"
            >
              Start Your Journey ✨
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;