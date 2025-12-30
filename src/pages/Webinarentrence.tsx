import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import ScrollReveal from "@/components/ScrollReveal";

// Custom premium styles from AlexWebinar
const premiumStyles = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(1deg); }
  }

  @keyframes shimmer {
    0% { background-position: -1000px 0; }
    100% { background-position: 1000px 0; }
  }

  .glass-card {
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(212, 175, 55, 0.2);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    transition: all 0.3s ease;
  }

  .luxury-texture {
    background-image: url("https://www.transparenttextures.com/patterns/black-linen.png");
    background-repeat: repeat;
    opacity: 0.3;
  }

  .mesh-gradient {
    background-color: #000;
    background-image: 
      radial-gradient(at 0% 0%, rgba(212, 175, 55, 0.15) 0px, transparent 50%),
      radial-gradient(at 100% 0%, rgba(184, 148, 31, 0.1) 0px, transparent 50%),
      radial-gradient(at 100% 100%, rgba(212, 175, 55, 0.15) 0px, transparent 50%),
      radial-gradient(at 0% 100%, rgba(184, 148, 31, 0.1) 0px, transparent 50%),
      radial-gradient(at 50% 50%, rgba(212, 175, 55, 0.05) 0px, transparent 50%);
  }

  .gold-text-gradient {
    background: linear-gradient(to right, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
  }
`;

const Webinarentrence = () => {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});

  const WEBHOOK_URL = "https://hook.eu1.make.com/2ehq9yohicnuhmxmouvj8x4uvc354er8";
  const ZOOM_URL = "https://us06web.zoom.us/j/83517296991?pwd=ofoTqrZgZpl6G1fubef5P8QXTMbK4b.1";

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const phoneParam = searchParams.get("phone");
    const nameParam = searchParams.get("name");
    
    if (phoneParam) {
      setPhone(phoneParam);
    }
    if (nameParam) {
      setName(nameParam);
    }

    // Capture UTM params for the webhook
    const utms: Record<string, string> = {};
    const utmKeys = ['lm_source', 'utm_campaign', 'utm_content', 'utm_medium', 'utm_source', 'utm_term'];
    utmKeys.forEach(key => {
      const value = searchParams.get(key);
      if (value) utms[key] = value;
    });
    setUtmParams(utms);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone && name) {
      setIsSubmitting(true);
      try {
        await fetch(WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            phone,
            name,
            type: "webinar_entrance",
            ...utmParams
          }),
        });
      } catch (error) {
        console.error("Error sending to webhook:", error);
      }
      window.location.href = ZOOM_URL;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white font-['Assistant'] flex flex-col items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      <style>{premiumStyles}</style>
      
      {/* Background Layers */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="absolute inset-0 luxury-texture" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        
        {/* Animated Gold Accents */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-yellow-600/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <div className="relative z-10 w-full max-w-md text-center">
        <ScrollReveal>
          <div className="flex flex-col items-center space-y-12">
            {/* Logo */}
            <div className="relative group">
              <div className="absolute -inset-4 bg-yellow-500/20 blur-2xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              <img 
                src="/lovable-uploads/LOGO.webp" 
                alt="אלכס גורבצוב" 
                className="w-48 md:w-64 h-auto relative z-10 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]"
              />
            </div>
            
            {/* Form Card */}
            <div className="glass-card p-8 md:p-10 rounded-[2.5rem] border-yellow-500/30 shadow-2xl w-full relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-600 via-amber-400 to-yellow-600" />
              
              <div className="space-y-8">
                <div className="space-y-3">
                  <h1 className="text-2xl md:text-4xl font-black text-white leading-tight">
                    כניסה לשידור <span className="gold-text-gradient">החי</span>
                  </h1>
                  <p className="text-gray-400 font-medium">הזן את מספר הטלפון שלך כדי להתחבר לזום</p>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <Input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="השם שלך *"
                      required
                      className="h-16 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-xl text-xl text-center font-bold"
                    />
                    <Input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="מספר טלפון לכניסה *"
                      required
                      className="h-16 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-xl text-xl text-center font-bold tracking-wider"
                      dir="ltr"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-16 bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-white font-black text-xl md:text-2xl rounded-xl transition-all shadow-2xl shadow-yellow-900/20 active:scale-95 disabled:opacity-50 relative group overflow-hidden"
                  >
                    <span className="relative z-10">
                      {isSubmitting ? "מתחבר..." : "לכניסה לשידור"}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  </button>
                </form>

                <div className="flex items-center justify-center gap-2 text-yellow-500/60 text-sm font-medium">
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                  </span>
                  <span>השידור החי החל!</span>
                </div>
              </div>
            </div>
            
            {/* Footer Text */}
            <p className="text-gray-500 text-sm font-medium">
              © {new Date().getFullYear()} אלכס גורבצוב - כל הזכויות שמורות
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default Webinarentrence;

