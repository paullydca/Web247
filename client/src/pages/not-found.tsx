import { Link } from "wouter";
import { AlertCircle } from "lucide-react";
import SEO from "@/components/seo";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] w-full flex flex-col items-center justify-center bg-background text-foreground px-4 text-center">
      <SEO title="404 Not Found" description="Page not found" />
      
      <h1 className="text-8xl font-serif font-medium mb-4 text-primary opacity-20">404</h1>
      <h2 className="text-4xl font-serif mb-6">Page Not Found</h2>
      <p className="text-muted-foreground max-w-md mb-8 leading-relaxed">
        The page you are looking for might have been moved, deleted, or possibly never existed.
      </p>
      
      <Link href="/">
        <a className="px-8 py-4 bg-foreground text-background hover:bg-primary hover:text-foreground transition-all duration-300 font-medium text-sm uppercase tracking-widest">
          Return Home
        </a>
      </Link>
    </div>
  );
}