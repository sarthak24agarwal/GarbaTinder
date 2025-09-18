import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { Heart, Users, Instagram, MessageSquare, ArrowLeft, Sparkles } from "lucide-react";
import garbaLogo from "@/assets/garba-logo.png";

interface Registration {
  id: number;
  name: string;
  mobile: string;
  instagram: string;
  snapchat: string;
  type: "boys" | "girls";
  hobbies: string;
  destination: string;
  introvertExtrovert: string;
  weekends: string;
  travel: string;
  schedule: string;
  activities: string;
  festivals: string;
  entertainment: string;
  preferences: string;
  timestamp: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        if (data) {
          setRegistrations(data);
        }
      } catch (error) {
        console.error('Error fetching profiles:', error);
      }
    };
    fetchProfiles();
  }, []);

  const boysCount = registrations.filter(r => r.type === "boys").length;
  const girlsCount = registrations.filter(r => r.type === "girls").length;

  const filteredRegistrations = activeTab === "all" 
    ? registrations 
    : registrations.filter(r => r.type === activeTab);

  const getPersonalityBadges = (registration: Registration) => {
    const badges = [];
    if (registration.introvertExtrovert) badges.push(registration.introvertExtrovert);
    if (registration.schedule) badges.push(registration.schedule);
    if (registration.travel === "Love traveling") badges.push("Travel Lover");
    if (registration.festivals === "Absolutely love them") badges.push("Festival Enthusiast");
    return badges.slice(0, 3); // Show max 3 badges
  };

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

            <Button 
        variant="outline" 
        onClick={() => navigate("/")}
        className="button-nav"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
      </Button>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 pt-16">
          
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-2">
              Garba Partner Dashboard
            </h1>
            <p className="text-white/80">
              Find your perfect dance partner
            </p>
          </div>
          
          <Button 
            variant="glow" 
            onClick={() => navigate("/register")}
            className="nav-button"
          >
            <Sparkles size={16} className="mr-2" />
            Register
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white shadow-card">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-2">
                <Users size={24} className="text-white" />
              </div>
              <CardTitle className="text-2xl font-bold">{boysCount}</CardTitle>
              <CardDescription className="text-white/80">Boys Registered</CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white shadow-card">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center mb-2">
                <Heart size={24} className="text-white" />
              </div>
              <CardTitle className="text-2xl font-bold">{girlsCount}</CardTitle>
              <CardDescription className="text-white/80">Girls Registered</CardDescription>
            </CardHeader>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white shadow-card">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-gradient-accent rounded-full flex items-center justify-center mb-2">
                <Sparkles size={24} className="text-white" />
              </div>
              <CardTitle className="text-2xl font-bold">{registrations.length}</CardTitle>
              <CardDescription className="text-white/80">Total Profiles</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Profiles Section */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-card">
          <CardHeader>
            <CardTitle className="text-white text-2xl text-center">
              Registered Profiles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white/10">
                <TabsTrigger value="all" className="text-white data-[state=active]:bg-white/20">
                  All ({registrations.length})
                </TabsTrigger>
                <TabsTrigger value="boys" className="text-white data-[state=active]:bg-white/20">
                  Boys ({boysCount})
                </TabsTrigger>
                <TabsTrigger value="girls" className="text-white data-[state=active]:bg-white/20">
                  Girls ({girlsCount})
                </TabsTrigger>
              </TabsList>

              <TabsContent value={activeTab} className="mt-6">
                {filteredRegistrations.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="mx-auto w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mb-4">
                      <Heart size={32} className="text-white/60" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      No profiles yet
                    </h3>
                    <p className="text-white/80 mb-6">
                      Be the first to register and find your Garba partner!
                    </p>
                    <Button 
                      variant="festive" 
                      onClick={() => navigate("/register")}
                    >
                      Register Now
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRegistrations.map((registration) => (
                      <Card 
                        key={registration.id} 
                        className="bg-white/5 border-white/20 text-white hover-lift cursor-pointer group"
                      >
                        <CardHeader>
                          <div className="flex items-center space-x-3">
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                              registration.type === "boys" ? "bg-gradient-primary" : "bg-gradient-secondary"
                            }`}>
                              {registration.type === "boys" ? 
                                <Users size={20} className="text-white" /> : 
                                <Heart size={20} className="text-white" />
                              }
                            </div>
                            <div>
                              <CardTitle className="text-lg">{registration.name}</CardTitle>
                              <CardDescription className="text-white/60">
                                {registration.type === "boys" ? "Boy" : "Girl"}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent className="space-y-4">
                          {/* Personality Badges */}
                          <div className="flex flex-wrap gap-2">
                            {getPersonalityBadges(registration).map((badge, index) => (
                              <Badge 
                                key={index} 
                                variant="secondary" 
                                className="text-xs bg-white/10 text-white/90 border-white/20"
                              >
                                {badge}
                              </Badge>
                            ))}
                          </div>

                          {/* Hobbies */}
                          {registration.hobbies && (
                            <div>
                              <p className="text-sm text-white/60 mb-1">Hobbies:</p>
                              <p className="text-sm text-white/90 line-clamp-2">
                                {registration.hobbies}
                              </p>
                            </div>
                          )}

                          {/* Dream Destination */}
                          {registration.destination && (
                            <div>
                              <p className="text-sm text-white/60 mb-1">Dream Destination:</p>
                              <p className="text-sm text-white/90">{registration.destination}</p>
                            </div>
                          )}

                          {/* Social Links */}
                          <div className="flex space-x-2 pt-2">
                            {registration.instagram && (
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="bg-white/5 backdrop-blur-md text-white border-white/20 hover:bg-white/10"
                                asChild
                              >
                                <a 
                                  href={`https://instagram.com/${registration.instagram.replace('@', '')}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  <Instagram size={16} />
                                </a>
                              </Button>
                            )}
                            {registration.snapchat && (
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="bg-white/5 backdrop-blur-md text-white border-white/20 hover:bg-white/10"
                              >
                                <MessageSquare size={16} />
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;