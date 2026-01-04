import { useCart } from "@/contexts/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

export default function Cart() {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart, getTotalPrice } = useCart();
  const [, setLocation] = useLocation();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 pt-32 pb-20 container mx-auto px-4 md:px-6">
          <div className="text-center py-20">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-[#492c28] mb-4">Your Cart is Empty</h2>
            <p className="text-gray-500 mb-8">Add some amazing 3D printed products to your cart!</p>
            <Button
              onClick={() => setLocation("/products")}
              className="bg-[#FF6B35] hover:bg-[#ff8c42]"
            >
              Browse Products
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 pt-32 pb-20 container mx-auto px-4 md:px-6">
        <h1 className="text-4xl font-heading font-bold text-[#492c28] mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <Card key={item.productId} className="p-6">
                <div className="flex gap-6">
                  {/* Product Image */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-32 h-32 object-cover rounded-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1616796330056-55d8df292c6c?w=200&h=200&fit=crop";
                    }}
                  />

                  {/* Product Info */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#492c28] mb-2">{item.title}</h3>
                    <p className="text-2xl font-bold text-primary mb-4">
                      ₹{item.price.toLocaleString()}
                    </p>

                    <div className="flex items-center gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0"
                          onClick={() => decreaseQuantity(item.productId)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="font-bold min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0"
                          onClick={() => increaseQuantity(item.productId)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Remove Button */}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => removeFromCart(item.productId)}
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  </div>

                  {/* Item Total */}
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground mb-1">Subtotal</p>
                    <p className="text-xl font-bold text-[#492c28]">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-[#492c28] mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{getTotalPrice().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600">FREE</span>
                </div>
                <div className="border-t pt-3 flex justify-between text-xl font-bold text-[#492c28]">
                  <span>Total</span>
                  <span>₹{getTotalPrice().toLocaleString()}</span>
                </div>
              </div>

              <Button
                className="w-full bg-[#FF6B35] hover:bg-[#ff8c42] h-12 text-lg font-bold"
                onClick={() => setLocation("/checkout")}
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <Button
                variant="outline"
                className="w-full mt-3"
                onClick={() => setLocation("/products")}
              >
                Continue Shopping
              </Button>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}