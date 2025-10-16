import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black px-4 py-8 gap-8">
      <img 
        src="/lovable-uploads/LOGO.webp" 
        alt="אלכס גורבצ'וב - המכללה למכירות פרימיום" 
        className="max-w-md w-full"
      />
      
      <div className="flex flex-col items-center gap-6">
        <img 
          src="/lovable-uploads/הספר-עותק.png" 
          alt="ספר מצאתי מפת הזהב" 
          className="max-w-xs w-full"
        />
        
        <Link to="/alex-free-book">
          <Button 
            size="lg"
            className="bg-gradient-to-r from-[#FF6B35] to-[#F7931E] hover:from-[#F7931E] hover:to-[#FF6B35] text-white font-bold text-xl px-8 py-6 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            קבל את הספר בחינם
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
