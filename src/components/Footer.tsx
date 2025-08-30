import { Link } from "react-router-dom";
import { Leaf, Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-primary font-heading font-bold text-xl">
              <Leaf className="w-6 h-6" />
              <span>WellNest</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              Healthy habits, made easy. Small steps you can actually stick to.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold font-heading text-foreground mb-4">Product</h4>
            <div className="space-y-2">
              <Link to="/features" className="text-muted-foreground hover:text-primary transition-colors text-sm block">
                Features
              </Link>
              <Link to="/pricing" className="text-muted-foreground hover:text-primary transition-colors text-sm block">
                Pricing
              </Link>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm block">
                Mobile App
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold font-heading text-foreground mb-4">Company</h4>
            <div className="space-y-2">
              <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors text-sm block">
                About Us
              </Link>
              <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm block">
                Contact
              </Link>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm block">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm block">
                Terms of Service
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold font-heading text-foreground mb-4">Connect</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-muted-foreground text-sm">
                <Mail className="w-4 h-4" />
                <span>hello@wellnest.app</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4" />
                <span>Australia</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground text-sm">
          <p>© 2024 WellNest. All rights reserved.</p>
          <p className="mt-2">
            WellNest provides general wellness information and is not a substitute for professional medical advice. 
            For health concerns, consult a qualified professional.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;