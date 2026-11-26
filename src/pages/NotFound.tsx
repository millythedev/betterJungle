import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center noxian-gradient text-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4 noxian-gold-text">404</h1>
        <p className="text-xl text-red-200 mb-6">nothing in this part of the jungle</p>
        <Link to="/">
          <Button className="noxian-button">
            <ChevronLeft className="mr-2" />
            Back to Champions
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
