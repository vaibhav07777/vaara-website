import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { sendOTPEmail, logOTPToConsole } from '@/lib/emailService';

interface User {
  email: string;
  name: string;
  phone?: string;
  verified: boolean;
  registeredAt?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  register: (email: string, name: string) => Promise<{ success: boolean; error?: string }>;
  sendLoginOTP: (email: string) => Promise<{ success: boolean; error?: string }>;
  verifyOTP: (email: string, otp: string, isRegistration?: boolean) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isEmailRegistered: (email: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// OTP storage (in production, use backend/database)
const otpStorage: Record<string, { otp: string; expires: number; name?: string; isRegistration?: boolean }> = {};

// Registered users storage (in production, use database)
const registeredUsers: Record<string, User> = {};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load user from localStorage
    const savedUser = localStorage.getItem('vaara-user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        localStorage.removeItem('vaara-user');
      }
    }

    // Load registered users from localStorage
    const savedRegisteredUsers = localStorage.getItem('vaara-registered-users');
    if (savedRegisteredUsers) {
      try {
        Object.assign(registeredUsers, JSON.parse(savedRegisteredUsers));
      } catch (error) {
        localStorage.removeItem('vaara-registered-users');
      }
    }

    setLoading(false);
  }, []);

  const generateOTP = (): string => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  const isEmailRegistered = (email: string): boolean => {
    return !!registeredUsers[email];
  };

  const register = async (email: string, name: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Check if email already registered
      if (registeredUsers[email]) {
        return { success: false, error: 'Email already registered. Please login instead.' };
      }

      // Generate OTP
      const otp = generateOTP();
      
      // Store OTP
      otpStorage[email] = {
        otp,
        expires: Date.now() + 5 * 60 * 1000, // 5 minutes
        name,
        isRegistration: true,
      };

      // Try to send real email
      try {
        const result = await sendOTPEmail({
          email,
          otp,
          userName: name,
          isRegistration: true,
        });

        if (!result.success) {
          // Fallback to console log if email fails
          console.warn('⚠️ Email sending failed, showing OTP in console for testing');
          logOTPToConsole(email, otp, true);
        } else {
          console.log('✅ Registration OTP sent to email:', email);
          // Also log to console as backup
          logOTPToConsole(email, otp, true);
        }
      } catch (emailError) {
        // Fallback to console log
        console.warn('⚠️ Email service unavailable, showing OTP in console');
        logOTPToConsole(email, otp, true);
      }

      return { success: true };
    } catch (error) {
      console.error("Registration error:", error);
      return { success: false, error: 'Registration failed. Please try again.' };
    }
  };

  const sendLoginOTP = async (email: string): Promise<{ success: boolean; error?: string }> => {
    try {
      // Check if email is registered
      if (!registeredUsers[email]) {
        return { success: false, error: 'Email not registered. Please register first.' };
      }

      // Generate OTP
      const otp = generateOTP();
      const userRecord = registeredUsers[email];
      
      // Store OTP
      otpStorage[email] = {
        otp,
        expires: Date.now() + 5 * 60 * 1000,
        name: userRecord.name,
        isRegistration: false,
      };

      // Try to send real email
      try {
        const result = await sendOTPEmail({
          email,
          otp,
          userName: userRecord.name,
          isRegistration: false,
        });

        if (!result.success) {
          console.warn('⚠️ Email sending failed, showing OTP in console for testing');
          logOTPToConsole(email, otp, false);
        } else {
          console.log('✅ Login OTP sent to email:', email);
          // Also log to console as backup
          logOTPToConsole(email, otp, false);
        }
      } catch (emailError) {
        console.warn('⚠️ Email service unavailable, showing OTP in console');
        logOTPToConsole(email, otp, false);
      }

      return { success: true };
    } catch (error) {
      console.error("Send login OTP error:", error);
      return { success: false, error: 'Failed to send OTP. Please try again.' };
    }
  };

  const verifyOTP = async (email: string, otp: string, isRegistration: boolean = false): Promise<boolean> => {
    try {
      const stored = otpStorage[email];

      if (!stored) {
        console.error("❌ No OTP found for this email");
        return false;
      }

      if (Date.now() > stored.expires) {
        console.error("❌ OTP expired");
        delete otpStorage[email];
        return false;
      }

      if (stored.otp !== otp) {
        console.error("❌ Invalid OTP");
        return false;
      }

      // OTP verified successfully
      if (isRegistration) {
        // Create new user account
        const newUser: User = {
          email,
          name: stored.name || email.split('@')[0],
          verified: true,
          registeredAt: new Date().toISOString(),
        };

        // Save to registered users
        registeredUsers[email] = newUser;
        localStorage.setItem('vaara-registered-users', JSON.stringify(registeredUsers));

        // AUTO-LOGIN: Set user as logged in immediately after registration
        setUser(newUser);
        localStorage.setItem('vaara-user', JSON.stringify(newUser));

        console.log('✅ Registration successful! User auto-logged in.');
      } else {
        // Login existing user
        const userData = registeredUsers[email];
        if (userData) {
          setUser(userData);
          localStorage.setItem('vaara-user', JSON.stringify(userData));
          console.log('✅ Login successful!');
        }
      }
      
      // Clean up OTP
      delete otpStorage[email];

      return true;
    } catch (error) {
      console.error("Verify OTP error:", error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vaara-user');
    console.log('✅ Logged out successfully');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        sendLoginOTP,
        verifyOTP,
        logout,
        isAuthenticated: !!user,
        isEmailRegistered,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}