import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Heart, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import garbaLogo from "@/assets/garba-logo.png";

const RegisterPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center p-4">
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

      

      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-float">
            Choose Registration Type
          </h1>
          <p className="text-xl text-white/90">
            Select your registration category to get started
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Boys Registration */}
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white hover-lift cursor-pointer group"
                onClick={() => navigate("/register/boys")}>
            <CardHeader className="text-center pb-8">
              <div className="mx-auto w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mb-6 group-hover:animate-festive-bounce">
                <Users size={48} className="text-white" />
              </div>
              <CardTitle className="text-3xl font-bold mb-2">Boys</CardTitle>
              <CardDescription className="text-white/80 text-lg">
                Register as a boy looking for a Garba partner
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button variant="festive" size="lg" className="w-full text-lg py-6">
                Register as Boy
              </Button>
            </CardContent>
          </Card>

          {/* Girls Registration */}
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white hover-lift cursor-pointer group"
                onClick={() => navigate("/register/girls")}>
            <CardHeader className="text-center pb-8">
              <div className="mx-auto w-24 h-24 bg-gradient-secondary rounded-full flex items-center justify-center mb-6 group-hover:animate-festive-bounce">
                <Heart size={48} className="text-white" />
              </div>
              <CardTitle className="text-3xl font-bold mb-2">Girls</CardTitle>
              <CardDescription className="text-white/80 text-lg">
                Register as a girl looking for a Garba partner
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button variant="secondary-festive" size="lg" className="w-full text-lg py-6">
                Register as Girl
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            onClick={() => navigate("/")}
            className="button-nav-bottom"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;