import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border section-padding">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <p className="font-heading text-lg mb-3">Arlen Studio</p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Crafting memorable offline experiences for businesses, institutions, and communities.
            </p>
          </div>
          <div>
            <p className="text-label mb-4">Navigation</p>
            <div className="space-y-2">
              <Link to="/events" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Events</Link>
              <Link to="/about" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">About</Link>
              <Link to="/contact" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
            </div>
          </div>
          <div>
            <p className="text-label mb-4">Connect</p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>hello@arlenstudio.com</p>
              <p>+1 (555) 234-5678</p>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-border text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} Arlen Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
