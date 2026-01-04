import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";
import { AuthProvider } from "@/contexts/AuthContext";
import ScrollToTop from "@/components/ScrollToTop";
import NotFound from "@/pages/not-found";

// User Pages
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import Customize from "@/pages/Customize";
import HowItWorks from "@/pages/HowItWorks";
import ProductDetail from "@/pages/ProductDetail";
import Cart from "@/pages/Cart";
import Register from "@/pages/Register";
import Login from "@/pages/Login";
import Checkout from "@/pages/Checkout";
import OrderConfirmation from "@/pages/OrderConfirmation";
import Profile from "@/pages/Profile";
import Orders from "@/pages/Orders";
import Wishlist from "@/pages/Wishlist";
import Settings from "@/pages/Settings";
import FAQ from "@/pages/FAQ";
import Shipping from "@/pages/Shipping";
import Returns from "@/pages/Returns";
import Contact from "@/pages/Contact";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsOfService from "@/pages/TermsOfService";
import CookiePolicy from "@/pages/CookiePolicy";

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        {/* User Routes */}
        <Route path="/" component={Home} />
        <Route path="/products" component={Products} />
        <Route path="/products/:id" component={ProductDetail} />
        <Route path="/customize" component={Customize} />
        <Route path="/how-it-works" component={HowItWorks} />
        <Route path="/cart" component={Cart} />
        <Route path="/register" component={Register} />
        <Route path="/login" component={Login} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/order-confirmation" component={OrderConfirmation} />
        <Route path="/profile" component={Profile} />
        <Route path="/orders" component={Orders} />
        <Route path="/wishlist" component={Wishlist} />
        <Route path="/settings" component={Settings} />
        <Route path="/faq" component={FAQ} />
        <Route path="/shipping" component={Shipping} />
        <Route path="/returns" component={Returns} />
        <Route path="/contact" component={Contact} />
        
        {/* Legal Pages */}
        <Route path="/privacy-policy" component={PrivacyPolicy} />
        <Route path="/terms-of-service" component={TermsOfService} />
        <Route path="/cookie-policy" component={CookiePolicy} />
        
        {/* 404 */}
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
function EnvTest() {
  const key = import.meta.env.VITE_RESEND_API_KEY;
  return (
    <div style={{
      position: 'fixed', top: 10, right: 10,
      background: 'black', color: 'white',
      padding: '10px', zIndex: 9999
    }}>
      API Key: {key ? '✅ Loaded' : '❌ Missing'}
    </div>
  );
}
export default App;