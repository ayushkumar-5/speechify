import { Link } from "react-router-dom";
import { config } from "@/config";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
            <img src="/favicon.ico" alt={`${config.site.name} Logo`} className="w-6 h-6" />
            </div>
            <span className="font-semibold">{config.site.name}</span>
          </div>
          
          <div className="flex space-x-6 text-sm text-muted-foreground">
            <Link to="/privacy" className="hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">
              Terms of Service
            </Link>
            <a
              href="https://github.com/ayushkumar-5/speechify-pro"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
        
        <div className="mt-6 pt-4 border-t text-center text-sm text-muted-foreground">
          © 2025 {config.site.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}