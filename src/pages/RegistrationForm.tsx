import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/lib/supabase";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Heart, Users } from "lucide-react";
import garbaLogo from "@/assets/garba-logo.png";

interface FormData {
  name: string;
  mobile: string;
  instagram: string;
  snapchat: string;
  introvertExtrovert: string;
  weekends: string;
  travel: string;
  schedule: string;
  hobbies: string;
  entertainment: string;
  activities: string;
  festivals: string;
  destination: string;
  preferences: string;
}

const RegistrationForm = () => {
  const { type } = useParams<{ type: "boys" | "girls" }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<FormData>({
    name: "",
    mobile: "",
    instagram: "",
    snapchat: "",
    introvertExtrovert: "",
    weekends: "",
    travel: "",
    schedule: "",
    hobbies: "",
    entertainment: "",
    activities: "",
    festivals: "",
    destination: "",
    preferences: ""
  });

  const [currentSection, setCurrentSection] = useState<"basic" | "personality">("basic");

  const questions = [
    {
      key: "introvertExtrovert",
      question: "Are you more of an introvert or extrovert?",
      options: ["Introvert", "Extrovert", "Ambivert"]
    },
    {
      key: "weekends",
      question: "How do you usually spend your weekends?",
      options: ["Relaxing at home", "Going out with friends", "Exploring new places", "Hobbies and personal projects"]
    },
    {
      key: "travel",
      question: "Do you enjoy traveling or do you prefer staying in one place?",
      options: ["Love traveling", "Prefer staying local", "Mix of both"]
    },
    {
      key: "schedule",
      question: "Are you more of a night owl or an early bird?",
      options: ["Night owl", "Early bird", "Flexible schedule"]
    },
    {
      key: "activities",
      question: "Are you into fitness, sports, or more laid-back activities?",
      options: ["Fitness enthusiast", "Sports lover", "Laid-back activities", "Mix of everything"]
    },
    {
      key: "festivals",
      question: "Do you enjoy festivals and cultural events?",
      options: ["Absolutely love them", "Enjoy occasionally", "Not really my thing", "Only traditional ones"]
    },
    {
      key: "entertainment",
      question: "Do you like movies, music, or reading more?",
      options: ["Movies", "Music", "Reading", "All equally"]
    },
    {
      key: "preferences",
      question: "Do you enjoy trying new things, or do you like sticking to your favorites?",
      options: ["Love new experiences", "Prefer familiar things", "Depends on the situation"]
    }
  ];

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    try {
      // Basic validation
      if (!formData.name || !formData.mobile) {
        toast({
          title: "Missing Information",
          description: "Please fill in your name and mobile number.",
          variant: "destructive"
        });
        return;
      }

      // Format the data for Supabase
      const profileData = {
        ...formData,
        type,
        introvert_extrovert: formData.introvertExtrovert // Adjust field name for database
      };

      // Store in Supabase
      console.log('Submitting profile data:', profileData); // Debug log

      const insertData = {
        name: profileData.name,
        mobile: profileData.mobile,
        instagram: profileData.instagram || '',
        snapchat: profileData.snapchat || '',
        type: type, // Using the type from URL params
        hobbies: profileData.hobbies || '',
        destination: profileData.destination || '',
        introvert_extrovert: profileData.introvert_extrovert || '',
        weekends: profileData.weekends || '',
        travel: profileData.travel || '',
        schedule: profileData.schedule || '',
        activities: profileData.activities || '',
        festivals: profileData.festivals || '',
        entertainment: profileData.entertainment || '',
        preferences: profileData.preferences || ''
      };

      console.log('Formatted data for insert:', insertData); // Debug log

      const { data, error } = await supabase
        .from('profiles')
        .insert([insertData])
        .select();

      if (error) {
        console.error('Supabase error details:', error); // Debug log
        throw error;
      }

      console.log('Registration successful:', data); // Debug log

      toast({
        title: "Registration Successful! 🎉",
        description: "Your profile has been created. Get ready to find your Garba partner!",
      });

      navigate("/dashboard");
    } catch (error: any) {
      console.error('Registration error:', error);
      
      // Get more specific error message
      const errorMessage = error.message || error.details || error.hint || 'Unknown error occurred';
      
      toast({
        title: "Registration Failed",
        description: `Error: ${errorMessage}. Please try again.`,
        variant: "destructive"
      });
    }
  };

  const isBoysRegistration = type === "boys";
  const icon = isBoysRegistration ? Users : Heart;
  const Icon = icon;
  
  return (
    <div className="min-h-screen bg-gradient-hero p-4">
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
        onClick={() => navigate("/register")}
        className="button-nav"
      >
        <ArrowLeft size={16} className="mr-2" />
        Back
      </Button>

      <div className="container max-w-2xl mx-auto py-8">
        {/* Header */}
        <div className="text-center mb-8 pt-16">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
            isBoysRegistration ? 'bg-gradient-primary' : 'bg-gradient-secondary'
          }`}>
            <Icon size={40} className="text-white" />
          </div>
          
          <h1 className="text-4xl font-bold text-white mb-2">
            {isBoysRegistration ? "Boys" : "Girls"} Registration
          </h1>
          <p className="text-white/80">
            {currentSection === "basic" ? "Basic Information" : "Personality Questions"}
          </p>
        </div>

        <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-card">
          <CardHeader>
            <CardTitle className="text-white text-center">
              {currentSection === "basic" ? "Tell us about yourself" : "Let's get to know you better"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {currentSection === "basic" ? (
              // Basic Information Section
              <div className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-white">Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/60"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <Label htmlFor="mobile" className="text-white">Mobile Number *</Label>
                  <Input
                    id="mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => handleInputChange("mobile", e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/60"
                    placeholder="Enter your mobile number"
                  />
                </div>

                <div>
                  <Label htmlFor="instagram" className="text-white">Instagram ID</Label>
                  <Input
                    id="instagram"
                    value={formData.instagram}
                    onChange={(e) => handleInputChange("instagram", e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/60"
                    placeholder="@your_instagram_handle"
                  />
                </div>

                <div>
                  <Label htmlFor="snapchat" className="text-white">Snapchat ID</Label>
                  <Input
                    id="snapchat"
                    value={formData.snapchat}
                    onChange={(e) => handleInputChange("snapchat", e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/60"
                    placeholder="Your Snapchat username"
                  />
                </div>

                <div>
                  <Label htmlFor="hobbies" className="text-white">Besides Garba, what hobbies do you enjoy?</Label>
                  <Textarea
                    id="hobbies"
                    value={formData.hobbies}
                    onChange={(e) => handleInputChange("hobbies", e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/60"
                    placeholder="Tell us about your hobbies and interests..."
                    rows={3}
                  />
                </div>

                <div>
                  <Label htmlFor="destination" className="text-white">What's your dream holiday destination?</Label>
                  <Input
                    id="destination"
                    value={formData.destination}
                    onChange={(e) => handleInputChange("destination", e.target.value)}
                    className="bg-white/10 border-white/30 text-white placeholder:text-white/60"
                    placeholder="Your dream destination"
                  />
                </div>

                <Button 
                  onClick={() => setCurrentSection("personality")}
                  variant={isBoysRegistration ? "festive" : "secondary-festive"}
                  className="w-full"
                  size="lg"
                >
                  Continue to Personality Questions →
                </Button>
              </div>
            ) : (
              // Personality Questions Section
              <div className="space-y-8">
                {questions.map((q, index) => (
                  <div key={q.key} className="space-y-3">
                    <Label className="text-white text-lg font-medium">
                      {index + 1}. {q.question}
                    </Label>
                    <RadioGroup
                      value={formData[q.key as keyof FormData]}
                      onValueChange={(value) => handleInputChange(q.key as keyof FormData, value)}
                      className="space-y-2"
                    >
                      {q.options.map((option) => (
                        <div key={option} className="flex items-center space-x-2">
                          <RadioGroupItem 
                            value={option} 
                            id={`${q.key}-${option}`}
                            className="border-white/30 text-white"
                          />
                          <Label 
                            htmlFor={`${q.key}-${option}`} 
                            className="text-white/90 cursor-pointer"
                          >
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>
                ))}

                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <Button 
                    onClick={() => setCurrentSection("basic")}
                    variant="outline"
                    className="flex-1 text-white border-white/30 hover:bg-white/10"
                  >
                    ← Back to Basic Info
                  </Button>
                  <Button 
                    onClick={handleSubmit}
                    variant="glow"
                    className="flex-1"
                    size="lg"
                  >
                    Complete Registration ✨
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RegistrationForm;