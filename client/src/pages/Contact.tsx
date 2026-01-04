import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend, FiMessageCircle, FiClock } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In real app, send to backend
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
      duration: 5000,
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <FiMessageCircle className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl font-heading font-bold text-[#492c28] mb-4">
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Info Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-3xl p-8 border border-border/50 text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <FiMail className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-[#492c28] mb-2 text-lg">
                Email Us
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                For general inquiries
              </p>
              <a 
                href="mailto:support@vaara3d.com"
                className="text-primary font-bold hover:underline"
              >
                support@vaara3d.com
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-3xl p-8 border border-border/50 text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <FiPhone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-[#492c28] mb-2 text-lg">
                Call Us
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Mon-Sat, 9AM-7PM IST
              </p>
              <a 
                href="tel:+919876543210"
                className="text-primary font-bold hover:underline"
              >
                +91 98765 43210
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-3xl p-8 border border-border/50 text-center hover:shadow-xl transition-shadow"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <FiMapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-bold text-[#492c28] mb-2 text-lg">
                Visit Us
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Our office location
              </p>
              <p className="text-primary font-bold">
                Surat, Gujarat, India
              </p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="bg-white rounded-3xl p-8 border border-border/50">
                <h2 className="text-3xl font-heading font-bold text-[#492c28] mb-6">
                  Send us a Message
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-[#492c28] mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-[#492c28] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-[#492c28] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-sm font-medium text-[#492c28] mb-2">
                      Subject *
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none transition-colors"
                    >
                      <option value="">Select a subject</option>
                      <option value="general">General Inquiry</option>
                      <option value="order">Order Status</option>
                      <option value="custom">Custom Order</option>
                      <option value="technical">Technical Support</option>
                      <option value="partnership">Partnership/Bulk Orders</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-[#492c28] mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary outline-none transition-colors resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-14 text-base rounded-full"
                  >
                    <FiSend className="mr-2" />
                    Send Message
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Additional Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-8"
            >
              {/* Business Hours */}
              <div className="bg-white rounded-3xl p-8 border border-border/50">
                <div className="flex items-center gap-3 mb-6">
                  <FiClock className="w-8 h-8 text-primary" />
                  <h3 className="text-2xl font-heading font-bold text-[#492c28]">
                    Business Hours
                  </h3>
                </div>
                <div className="space-y-3 text-muted-foreground">
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium">Monday - Friday</span>
                    <span>9:00 AM - 7:00 PM</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-100">
                    <span className="font-medium">Saturday</span>
                    <span>10:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="font-medium">Sunday</span>
                    <span className="text-red-500">Closed</span>
                  </div>
                </div>
              </div>

              {/* FAQ Link */}
              <div className="bg-gradient-to-br from-primary to-[#ff8c42] rounded-3xl p-8 text-white">
                <h3 className="text-2xl font-heading font-bold mb-3">
                  Looking for Quick Answers?
                </h3>
                <p className="text-white/90 mb-6">
                  Check out our FAQ page for instant answers to common questions.
                </p>
                <Button
                  onClick={() => window.location.href = "/faq"}
                  className="w-full bg-white text-primary hover:bg-white/90"
                >
                  Visit FAQ
                </Button>
              </div>

              {/* Response Time */}
              <div className="bg-blue-50 rounded-3xl p-8 border border-blue-200">
                <h3 className="text-xl font-heading font-bold text-blue-900 mb-3">
                  Response Time
                </h3>
                <p className="text-blue-800 text-sm">
                  We typically respond to all inquiries within <strong>24 hours</strong> during business days. For urgent matters, please call us directly.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Map Section (Optional) */}
          <div className="mt-12 bg-white rounded-3xl p-8 border border-border/50">
            <h2 className="text-3xl font-heading font-bold text-[#492c28] mb-6 text-center">
              Find Us
            </h2>
            <div className="aspect-video bg-gray-100 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <FiMapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <p className="text-xl font-bold text-[#492c28] mb-2">Vaara 3D Printing</p>
                <p className="text-muted-foreground">Surat, Gujarat, India</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}