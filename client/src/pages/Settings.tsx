import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FiLock, FiBell, FiGlobe, FiCreditCard, FiShield, FiMail, FiCheck } from "react-icons/fi";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

export default function Settings() {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    emailNotifications: true,
    orderUpdates: true,
    promotions: false,
    newsletter: true,
    twoFactorAuth: false,
    language: "en",
    currency: "INR"
  });

  const handleSave = () => {
    toast({
      title: "Settings Saved!",
      description: "Your preferences have been updated successfully",
      duration: 3000,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-heading font-bold text-[#492c28] mb-8">
            Settings
          </h1>

          <div className="space-y-6">
            {/* Account Security */}
            <div className="bg-white rounded-3xl shadow-lg border border-border/50 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <FiLock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-bold text-[#492c28]">
                    Account Security
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Manage your password and security settings
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-[#492c28] mb-1">Password</p>
                    <p className="text-sm text-muted-foreground">
                      Last changed 30 days ago
                    </p>
                  </div>
                  <Button variant="outline" className="rounded-full">
                    Change Password
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-[#492c28] mb-1">
                      Two-Factor Authentication
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security
                    </p>
                  </div>
                  <Checkbox
                    checked={settings.twoFactorAuth}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, twoFactorAuth: checked as boolean })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-3xl shadow-lg border border-border/50 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <FiBell className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-bold text-[#492c28]">
                    Notifications
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Choose what updates you want to receive
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-[#492c28] mb-1">
                      Email Notifications
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Receive emails about your account activity
                    </p>
                  </div>
                  <Checkbox
                    checked={settings.emailNotifications}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, emailNotifications: checked as boolean })
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-[#492c28] mb-1">Order Updates</p>
                    <p className="text-sm text-muted-foreground">
                      Get notified about your order status
                    </p>
                  </div>
                  <Checkbox
                    checked={settings.orderUpdates}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, orderUpdates: checked as boolean })
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-[#492c28] mb-1">
                      Promotions & Offers
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Receive special deals and discounts
                    </p>
                  </div>
                  <Checkbox
                    checked={settings.promotions}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, promotions: checked as boolean })
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <p className="font-medium text-[#492c28] mb-1">Newsletter</p>
                    <p className="text-sm text-muted-foreground">
                      Weekly updates about new products
                    </p>
                  </div>
                  <Checkbox
                    checked={settings.newsletter}
                    onCheckedChange={(checked) =>
                      setSettings({ ...settings, newsletter: checked as boolean })
                    }
                  />
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="bg-white rounded-3xl shadow-lg border border-border/50 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <FiGlobe className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-bold text-[#492c28]">
                    Preferences
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Customize your experience
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <label className="block font-medium text-[#492c28] mb-3">
                    Language
                  </label>
                  <select
                    value={settings.language}
                    onChange={(e) => setSettings({ ...settings, language: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none"
                  >
                    <option value="en">English</option>
                    <option value="hi">हिन्दी (Hindi)</option>
                    <option value="gu">ગુજરાતી (Gujarati)</option>
                  </select>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <label className="block font-medium text-[#492c28] mb-3">
                    Currency
                  </label>
                  <select
                    value={settings.currency}
                    onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none"
                  >
                    <option value="INR">₹ INR - Indian Rupee</option>
                    <option value="USD">$ USD - US Dollar</option>
                    <option value="EUR">€ EUR - Euro</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-3xl shadow-lg border border-border/50 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <FiCreditCard className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-bold text-[#492c28]">
                    Payment Methods
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Manage your saved payment methods
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="p-4 border-2 border-primary/20 bg-primary/5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center">
                      <span className="text-xs font-bold">VISA</span>
                    </div>
                    <div>
                      <p className="font-medium text-[#492c28]">•••• 4242</p>
                      <p className="text-sm text-muted-foreground">Expires 12/25</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                      Default
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full rounded-full">
                  + Add New Payment Method
                </Button>
              </div>
            </div>

            {/* Privacy */}
            <div className="bg-white rounded-3xl shadow-lg border border-border/50 p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <FiShield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-heading font-bold text-[#492c28]">
                    Privacy & Data
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Control your data and privacy
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start rounded-xl h-auto p-4">
                  <div className="text-left">
                    <p className="font-medium text-[#492c28]">Download Your Data</p>
                    <p className="text-sm text-muted-foreground">
                      Get a copy of your account data
                    </p>
                  </div>
                </Button>

                <Button variant="outline" className="w-full justify-start rounded-xl h-auto p-4">
                  <div className="text-left">
                    <p className="font-medium text-[#492c28]">Privacy Policy</p>
                    <p className="text-sm text-muted-foreground">
                      Review our privacy policy
                    </p>
                  </div>
                </Button>

                <Button variant="outline" className="w-full justify-start rounded-xl h-auto p-4 border-red-200 text-red-600 hover:bg-red-50">
                  <div className="text-left">
                    <p className="font-medium">Delete Account</p>
                    <p className="text-sm opacity-70">
                      Permanently delete your account
                    </p>
                  </div>
                </Button>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end gap-4">
              <Button variant="outline" className="rounded-full px-8">
                Cancel
              </Button>
              <Button onClick={handleSave} className="rounded-full px-8">
                <FiCheck className="mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}