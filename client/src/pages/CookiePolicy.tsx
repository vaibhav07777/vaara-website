import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { FiShield } from "react-icons/fi";  // Changed from FiCookie

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
             <FiShield className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl font-heading font-bold text-[#492c28] mb-4">
              Cookie Policy
            </h1>
            <p className="text-xl text-muted-foreground">
              Last updated: December 26, 2025
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-border/50 space-y-8">
            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                1. What Are Cookies?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences and understanding how you use our site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                2. How We Use Cookies
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We use cookies for the following purposes:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li><strong>Essential Cookies:</strong> Required for the website to function properly (shopping cart, login sessions)</li>
                <li><strong>Performance Cookies:</strong> Help us understand how visitors interact with our website</li>
                <li><strong>Functionality Cookies:</strong> Remember your preferences and settings</li>
                <li><strong>Analytics Cookies:</strong> Collect information about how you use our site to improve it</li>
                <li><strong>Marketing Cookies:</strong> Track your browsing to show relevant advertisements</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                3. Types of Cookies We Use
              </h2>
              
              <div className="space-y-6">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <h3 className="font-bold text-[#492c28] mb-2">Session Cookies</h3>
                  <p className="text-muted-foreground text-sm">
                    Temporary cookies that expire when you close your browser. Used for shopping cart and login sessions.
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <h3 className="font-bold text-[#492c28] mb-2">Persistent Cookies</h3>
                  <p className="text-muted-foreground text-sm">
                    Remain on your device for a set period. Used to remember your preferences and improve your experience on return visits.
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <h3 className="font-bold text-[#492c28] mb-2">First-Party Cookies</h3>
                  <p className="text-muted-foreground text-sm">
                    Set by our website directly. Used for essential site functions and analytics.
                  </p>
                </div>

                <div className="p-4 bg-gray-50 rounded-xl">
                  <h3 className="font-bold text-[#492c28] mb-2">Third-Party Cookies</h3>
                  <p className="text-muted-foreground text-sm">
                    Set by external services we use (payment processors, analytics providers).
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                4. Managing Cookies
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You can control and manage cookies in several ways:
              </p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-bold text-[#492c28] mb-2">Browser Settings</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Most browsers allow you to refuse cookies or delete cookies. Methods for doing so vary from browser to browser. Please visit your browser's help menu for instructions.
                  </p>
                </div>

                <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <p className="text-blue-900 text-sm font-medium mb-2">⚠️ Important Note:</p>
                  <p className="text-blue-800 text-sm">
                    Blocking all cookies will impact your experience on our site. Essential features like the shopping cart and login will not work properly without cookies.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                5. Third-Party Cookies
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We use services from third parties that may set cookies on your device:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li><strong>Payment Processors:</strong> For secure payment processing</li>
                <li><strong>Analytics Services:</strong> Google Analytics for site usage analysis</li>
                <li><strong>Social Media:</strong> For social sharing features</li>
                <li><strong>Advertising Partners:</strong> For targeted advertising</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                6. Cookie Duration
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="border border-gray-200 px-4 py-2 text-left text-sm font-bold text-[#492c28]">
                        Cookie Type
                      </th>
                      <th className="border border-gray-200 px-4 py-2 text-left text-sm font-bold text-[#492c28]">
                        Duration
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-200 px-4 py-2 text-sm text-muted-foreground">
                        Session Cookies
                      </td>
                      <td className="border border-gray-200 px-4 py-2 text-sm text-muted-foreground">
                        Until browser is closed
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-2 text-sm text-muted-foreground">
                        Preference Cookies
                      </td>
                      <td className="border border-gray-200 px-4 py-2 text-sm text-muted-foreground">
                        1 year
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-2 text-sm text-muted-foreground">
                        Analytics Cookies
                      </td>
                      <td className="border border-gray-200 px-4 py-2 text-sm text-muted-foreground">
                        2 years
                      </td>
                    </tr>
                    <tr>
                      <td className="border border-gray-200 px-4 py-2 text-sm text-muted-foreground">
                        Marketing Cookies
                      </td>
                      <td className="border border-gray-200 px-4 py-2 text-sm text-muted-foreground">
                        1 year
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                7. Changes to This Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Cookie Policy from time to time to reflect changes in our practices or for operational, legal, or regulatory reasons. Please review this page periodically.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                8. Contact Us
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have questions about our use of cookies, please contact us:
              </p>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-muted-foreground">Email: privacy@vaara3d.com</p>
                <p className="text-muted-foreground">Phone: +91 98765 43210</p>
                <p className="text-muted-foreground">Address: Surat, Gujarat, India</p>
              </div>
            </section>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}