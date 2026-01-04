import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Package, Home, FileText } from "lucide-react";

export default function OrderConfirmation() {
  const [, setLocation] = useLocation();
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    // Get order ID from URL params
    const params = new URLSearchParams(window.location.search);
    const id = params.get("orderId");
    if (id) {
      setOrderId(id);
    } else {
      // Redirect to home if no order ID
      setLocation("/");
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="mb-8">
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
            <h1 className="text-4xl font-heading font-bold text-[#492c28] mb-4">
              Order Confirmed!
            </h1>
            <p className="text-xl text-gray-600">
              Thank you for your order. We've received it and will start processing soon.
            </p>
          </div>

          {/* Order Details Card */}
          <Card className="p-8 mb-8 text-left">
            <div className="mb-6 pb-6 border-b">
              <h2 className="text-sm text-gray-500 mb-2">Order Number</h2>
              <p className="text-2xl font-bold text-[#492c28]">{orderId}</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="w-6 h-6 text-[#FF6B35]" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#492c28] mb-1">
                    What happens next?
                  </h3>
                  <ul className="text-gray-600 space-y-2">
                    <li>• We'll send you an email confirmation shortly</li>
                    <li>• Your order will be processed within 24 hours</li>
                    <li>• You'll receive tracking information once shipped</li>
                    <li>• Estimated delivery: 5-7 business days</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#492c28] mb-1">
                    Order Details
                  </h3>
                  <p className="text-gray-600">
                    You can view your order details and track your shipment in the Orders section.
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setLocation("/orders")}
              className="bg-[#FF6B35] hover:bg-[#ff8c42] px-8"
              size="lg"
            >
              <Package className="w-5 h-5 mr-2" />
              View Orders
            </Button>
            <Button
              variant="outline"
              onClick={() => setLocation("/")}
              size="lg"
              className="px-8"
            >
              <Home className="w-5 h-5 mr-2" />
              Back to Home
            </Button>
          </div>

          {/* Support */}
          <div className="mt-12 p-6 bg-gray-50 rounded-lg">
            <h3 className="font-bold text-lg text-[#492c28] mb-2">
              Need Help?
            </h3>
            <p className="text-gray-600 mb-4">
              If you have any questions about your order, please contact our support team.
            </p>
            <Button variant="outline" onClick={() => setLocation("/contact")}>
              Contact Support
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}