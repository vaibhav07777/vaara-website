import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { FiPackage, FiTruck, FiCheck, FiClock, FiEye } from "react-icons/fi";
import placeholderImg from "@assets/generated_images/3d_printed_character_figurine_placeholder.png";

export default function Orders() {
  const [selectedTab, setSelectedTab] = useState<"all" | "pending" | "delivered">("all");

  const orders = [
    {
      id: "ORD-2024-001",
      date: "Dec 20, 2024",
      status: "delivered",
      items: [
        { title: "Cyberpunk Ronin", size: "18cm", quantity: 2, price: 12320, image: placeholderImg }
      ],
      total: 24640,
      trackingNumber: "VR123456789IN"
    },
    {
      id: "ORD-2024-002",
      date: "Dec 23, 2024",
      status: "in-transit",
      items: [
        { title: "Ethereal Dragon", size: "15cm", quantity: 1, price: 7160, image: placeholderImg },
        { title: "Mecha Suit", size: "24cm", quantity: 1, price: 17720, image: placeholderImg }
      ],
      total: 25380,
      trackingNumber: "VR987654321IN"
    },
    {
      id: "ORD-2024-003",
      date: "Dec 24, 2024",
      status: "processing",
      items: [
        { title: "Forest Spirit", size: "15cm", quantity: 3, price: 5200, image: placeholderImg }
      ],
      total: 15600,
      trackingNumber: "VR555666777IN"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "delivered":
        return <FiCheck className="w-5 h-5" />;
      case "in-transit":
        return <FiTruck className="w-5 h-5" />;
      case "processing":
        return <FiClock className="w-5 h-5" />;
      default:
        return <FiPackage className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-700";
      case "in-transit":
        return "bg-blue-100 text-blue-700";
      case "processing":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "delivered":
        return "Delivered";
      case "in-transit":
        return "In Transit";
      case "processing":
        return "Processing";
      default:
        return "Pending";
    }
  };

  const filteredOrders = orders.filter(order => {
    if (selectedTab === "all") return true;
    if (selectedTab === "pending") return order.status === "processing";
    if (selectedTab === "delivered") return order.status === "delivered";
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-20 container mx-auto px-4 md:px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-heading font-bold text-[#492c28] mb-8">
            My Orders
          </h1>

          {/* Tabs */}
          <div className="flex gap-4 mb-8">
            <Button
              variant={selectedTab === "all" ? "default" : "outline"}
              onClick={() => setSelectedTab("all")}
              className="rounded-full"
            >
              All Orders
            </Button>
            <Button
              variant={selectedTab === "pending" ? "default" : "outline"}
              onClick={() => setSelectedTab("pending")}
              className="rounded-full"
            >
              Pending
            </Button>
            <Button
              variant={selectedTab === "delivered" ? "default" : "outline"}
              onClick={() => setSelectedTab("delivered")}
              className="rounded-full"
            >
              Delivered
            </Button>
          </div>

          {/* Orders List */}
          <div className="space-y-6">
            {filteredOrders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl shadow-lg border border-border/50 overflow-hidden"
              >
                {/* Order Header */}
                <div className="p-6 border-b flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="font-heading font-bold text-xl text-[#492c28] mb-1">
                      Order {order.id}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Placed on {order.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`px-4 py-2 rounded-full flex items-center gap-2 ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span className="font-bold text-sm">
                        {getStatusText(order.status)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6 space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-20 h-20 rounded-xl object-cover bg-[#f8f5f2]"
                      />
                      <div className="flex-1">
                        <h4 className="font-heading font-bold text-[#492c28]">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Size: {item.size} • Quantity: {item.quantity}
                        </p>
                      </div>
                      <p className="font-bold text-primary">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Order Footer */}
                <div className="p-6 bg-gray-50 border-t flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      Tracking Number
                    </p>
                    <p className="font-mono font-bold text-[#492c28]">
                      {order.trackingNumber}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Total</p>
                      <p className="text-2xl font-bold text-primary">
                        ₹{order.total.toLocaleString("en-IN")}
                      </p>
                    </div>
                    <Button variant="outline" className="rounded-full">
                      <FiEye className="mr-2" />
                      View Details
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredOrders.length === 0 && (
            <div className="text-center py-20">
              <FiPackage className="w-20 h-20 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-heading font-bold text-[#492c28] mb-2">
                No Orders Found
              </h3>
              <p className="text-muted-foreground mb-6">
                You haven't placed any orders yet
              </p>
              <Button onClick={() => window.location.href = "/products"}>
                Start Shopping
              </Button>
            </div>
          )}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}