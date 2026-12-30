import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SEO from "@/components/SEO";
import { isUsaPage } from "@/lib/seo";

const NotFound = () => {
  const location = useLocation();
  const usa = isUsaPage(window.location.hostname, location.pathname);

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <SEO
        title={usa ? "Page not found | iNeed Stores" : "Página não encontrada | iNeed Brasil"}
        description={
          usa
            ? "The page you are looking for does not exist."
            : "A página que você procura não existe."
        }
        noindex
      />
      <div className="text-center px-4">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-4">
          {usa ? "Oops! Page not found" : "Ops! Página não encontrada"}
        </p>
        <Link to="/" className="text-blue-500 hover:text-blue-700 underline">
          {usa ? "Return to Home" : "Voltar para a página inicial"}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
