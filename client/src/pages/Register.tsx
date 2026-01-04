import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Mail, Loader2, ArrowRight, Shield, User, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Register() {
  const [, setLocation] = useLocation();
  const { register, verifyOTP, sendLoginOTP, isAuthenticated, isEmailRegistered } = useAuth();
  const { toast } = useToast();
  
  const [step, setStep] = useState<'details' | 'otp'>('details');
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  if (isAuthenticated) {
    setLocation("/");
    return null;
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast({
        title: "Error",
        description: "Please enter your name",
        variant: "destructive",
      });
      return;
    }

    if (!email.trim()) {
      toast({
        title: "Error",
        description: "Please enter your email",
        variant: "destructive",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email",
        variant: "destructive",
      });
      return;
    }

    // Check if email already registered
    if (isEmailRegistered(email)) {
      toast({
        title: "Email Already Registered",
        description: "This email is already registered. Redirecting to login...",
        variant: "destructive",
      });
      setTimeout(() => {
        setLocation('/login');
      }, 1500);
      return;
    }

    setLoading(true);

    try {
      const result = await register(email, name);
      
      if (result.success) {
        toast({
          title: "OTP Sent!",
          description: "Check your email for the verification code",
        });
        
        setStep('otp');
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to send OTP. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Registration failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!otp || otp.length !== 6) {
      toast({
        title: "Error",
        description: "Please enter a valid 6-digit OTP",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      // Verify OTP for registration
      const verified = await verifyOTP(email, otp, true); // true = registration

      if (verified) {
        toast({
          title: "Registration Successful!",
          description: "Logging you in...",
        });

        // Now send login OTP and auto-login
        const loginResult = await sendLoginOTP(email);
        
        if (loginResult.success) {
          // Auto-verify to login (using same OTP concept, but for login)
          // Actually, let's just directly login the user after registration
          // The AuthContext should handle this by setting the user
          
          // Redirect to home after 1 second
          setTimeout(() => {
            setLocation('/');
          }, 1000);
        } else {
          // Fallback: redirect to login
          setTimeout(() => {
            setLocation('/login');
          }, 1000);
        }
      } else {
        toast({
          title: "Error",
          description: "Invalid or expired OTP. Please try again.",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Verification failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setLoading(true);
    try {
      const result = await register(email, name);
      if (result.success) {
        toast({
          title: "OTP Resent!",
          description: "Check your email for the new code",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to resend OTP",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#FF6B35] rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-heading font-bold text-[#492c28] mb-2">
              {step === 'details' && 'Create Your Account'}
              {step === 'otp' && 'Verify Your Email'}
            </h1>
            <p className="text-gray-600">
              {step === 'details' && 'Join VAARA to start ordering custom 3D prints'}
              {step === 'otp' && `We've sent a 6-digit code to ${email}`}
            </p>
          </div>

          <Card className="p-8">
            {step === 'details' && (
              <form onSubmit={handleRegister} className="space-y-6">
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <div className="relative mt-1">
                    <User className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <div className="relative mt-1">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#FF6B35] hover:bg-[#ff8c42] h-12 text-lg"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Sending OTP...
                    </>
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </>
                  )}
                </Button>

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setLocation('/login')}
                      className="text-[#FF6B35] hover:underline font-semibold"
                    >
                      Login here
                    </button>
                  </p>
                </div>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={handleVerifyOTP} className="space-y-6">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-sm text-blue-800">
                    📧 Check your email inbox for the verification code.
                    <br />
                    <span className="text-xs">
                      (Also check spam/junk folder if you don't see it)
                    </span>
                  </p>
                </div>

                <div>
                  <Label htmlFor="otp">Enter 6-Digit OTP</Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="000000"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="mt-1 text-center text-2xl font-mono tracking-widest"
                    maxLength={6}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#FF6B35] hover:bg-[#ff8c42] h-12 text-lg"
                  disabled={loading || otp.length !== 6}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    'Verify & Get Started'
                  )}
                </Button>

                <div className="text-center space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStep('details');
                      setOtp('');
                    }}
                    className="text-sm text-gray-600 hover:text-gray-900"
                  >
                    ← Change email address
                  </button>
                  
                  <br />
                  
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    className="text-sm text-[#FF6B35] hover:underline"
                    disabled={loading}
                  >
                    Didn't receive code? Resend OTP
                  </button>
                </div>

                <p className="text-xs text-gray-500 text-center">
                  OTP valid for 5 minutes
                </p>
              </form>
            )}
          </Card>

          <div className="mt-6 text-center">
            <button
              onClick={() => setLocation('/')}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}