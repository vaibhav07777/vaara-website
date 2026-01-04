import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { FiFileText } from "react-icons/fi";

export default function TermsOfService() {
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
              <FiFileText className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-5xl font-heading font-bold text-[#492c28] mb-4">
              Terms of Service
            </h1>
            <p className="text-xl text-muted-foreground">
              Last updated: December 26, 2025
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-border/50 space-y-8">
            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using Vaara 3D printing services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                2. Services
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Vaara provides custom 3D printing services including:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Full-color UV 3D printing</li>
                <li>Custom product manufacturing from user-provided designs</li>
                <li>Standard catalog product sales</li>
                <li>Design consultation and file preparation services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                3. Orders and Payment
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>3.1 Order Acceptance:</strong> All orders are subject to acceptance by Vaara. We reserve the right to refuse any order for any reason.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>3.2 Pricing:</strong> All prices are in Indian Rupees (₹) and are subject to change without notice. The price confirmed at checkout is final.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>3.3 Payment:</strong> Payment must be made in full before production begins. We accept UPI, credit/debit cards, and net banking.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong>3.4 Custom Orders:</strong> Custom orders require upfront payment and cannot be cancelled once production begins.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                4. Intellectual Property
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>4.1 Your Content:</strong> You retain all rights to 3D files and designs you upload. By uploading, you grant us a license to use them solely for fulfilling your order.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>4.2 Prohibited Content:</strong> You may not upload content that:
              </p>
              <ul className="list-disc list-inside text-muted-foreground space-y-2 ml-4">
                <li>Infringes on intellectual property rights of others</li>
                <li>Contains illegal, obscene, or offensive material</li>
                <li>Violates any applicable laws or regulations</li>
                <li>Contains copyrighted or trademarked material without permission</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                <strong>4.3 Our Content:</strong> All content on our website, including text, graphics, logos, and images, is our property and protected by copyright laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                5. Custom Products Policy
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>5.1 No Returns:</strong> Custom/personalized products cannot be returned or refunded under any circumstances, except for manufacturing defects or damage during shipping.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>5.2 Approval Process:</strong> We will send you a preview of your custom design for approval before printing. Once approved, the order cannot be cancelled or modified.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong>5.3 File Requirements:</strong> You are responsible for ensuring your files meet our technical specifications. We may refuse to print files that don't meet requirements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                6. Shipping and Delivery
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>6.1 Delivery Time:</strong> Standard delivery is 24-48 hours from order confirmation. Custom orders may take longer.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>6.2 Shipping:</strong> Free shipping on all orders within India. International shipping available on request.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong>6.3 Risk of Loss:</strong> Risk of loss and title pass to you upon delivery to the carrier.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                7. Warranties and Disclaimers
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>7.1 Quality Guarantee:</strong> We guarantee the quality of our printing but cannot guarantee exact color matching due to monitor variations.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>7.2 No Warranty on Custom Designs:</strong> We are not responsible for design flaws or errors in files you provide.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong>7.3 Limitation:</strong> Our services are provided "as is" without warranties of any kind, either express or implied.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                8. Limitation of Liability
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Vaara shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services. Our total liability shall not exceed the amount you paid for the specific product or service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                9. Governing Law
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Surat, Gujarat.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                10. Changes to Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Your continued use of our services constitutes acceptance of modified terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-heading font-bold text-[#492c28] mb-4">
                11. Contact Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                For questions about these Terms, contact us at:
              </p>
              <div className="p-4 bg-gray-50 rounded-xl">
                <p className="text-muted-foreground">Email: legal@vaara3d.com</p>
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