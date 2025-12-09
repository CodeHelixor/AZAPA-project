import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Leaf } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center max-w-lg mx-auto px-4">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-primary/20 rounded-full mb-8">
            <Leaf className="h-12 w-12 text-olive-dark animate-bounce" />
          </div>
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-4">404</h1>
          <p className="font-mono text-xl text-muted-foreground mb-8">
            Oops! This page seems to have slipped away like olive oil.
          </p>
          <Button variant="hero" size="lg" asChild>
            <Link to="/">Go Back Home</Link>
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
