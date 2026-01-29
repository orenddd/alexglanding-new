import { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

// Custom premium styles
const premiumStyles = `
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-20px) rotate(1deg); }
  }

  @keyframes shimmer {
    0% { background-position: -1000px 0; }
    100% { background-position: 1000px 0; }
  }

  @keyframes pulse-gold {
    0%, 100% { box-shadow: 0 0 20px rgba(212, 175, 55, 0.2); }
    50% { box-shadow: 0 0 40px rgba(212, 175, 55, 0.4); }
  }

  .premium-button {
    position: relative;
    padding: 1.25rem 2.5rem;
    font-size: 1.5rem;
    font-weight: 800;
    color: #fff;
    background: linear-gradient(135deg, #D4AF37 0%, #C5A028 50%, #B8941F 100%);
    border-radius: 9999px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    cursor: pointer;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    display: inline-flex;
    align-items: center;
    gap: 1rem;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3),
                inset 0 2px 0 rgba(255, 255, 255, 0.2);
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .premium-button:hover {
    transform: translateY(-5px) scale(1.02);
    background: linear-gradient(135deg, #E5C76B 0%, #D4AF37 50%, #C5A028 100%);
    box-shadow: 0 15px 30px rgba(212, 175, 55, 0.3),
                0 5px 15px rgba(0, 0, 0, 0.2);
  }

  .premium-button:active {
    transform: translateY(2px);
  }

  .premium-button .icon-circle {
    width: 35px;
    height: 35px;
    background: white;
    border-radius: 50%;
    display: grid;
    place-items: center;
    color: #D4AF37;
    transition: all 0.3s ease;
    transform: rotate(180deg);
  }

  .premium-button:hover .icon-circle {
    transform: rotate(225deg);
    color: #000;
  }

  .glass-card {
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(212, 175, 55, 0.2);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    transition: all 0.3s ease;
  }

  .glass-card:hover {
    border-color: rgba(212, 175, 55, 0.5);
    transform: translateY(-5px);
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

  .gold-beam {
    background: linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.1), transparent);
    transform: skewX(-45deg);
    width: 200%;
    height: 100%;
    position: absolute;
    top: 0;
    left: -150%;
    animation: beam 8s infinite linear;
    pointer-events: none;
  }

  @keyframes beam {
    0% { left: -150%; }
    100% { left: 150%; }
  }

  .gold-text-gradient {
    background: linear-gradient(to right, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.3));
  }

  .section-divider {
    height: 150px;
    width: 100%;
    position: relative;
    overflow: hidden;
  }

  .section-divider svg {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    fill: currentColor;
  }

  @media (max-width: 768px) {
    .premium-button {
      font-size: 1.25rem;
      padding: 1rem 1.5rem;
      width: 100%;
      justify-content: center;
    }
  }
`;

const Countdown = ({ variant = "light" }: { variant?: "light" | "dark" }) => {
  const calculateTimeLeft = () => {
    // 30/12/2025 at 20:00
    const targetDate = new Date(2025, 11, 30, 20, 0, 0);
    const now = new Date();
    const difference = targetDate.getTime() - now.getTime();

    if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 lg:gap-8 justify-center items-center text-center mb-6" dir="ltr">
      {[
        { label: 'ימים', value: timeLeft.days },
        { label: 'שעות', value: timeLeft.hours },
        { label: 'דקות', value: timeLeft.minutes },
        { label: 'שניות', value: timeLeft.seconds }
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className={`backdrop-blur-md border rounded-xl p-3 min-w-[70px] md:min-w-[90px] shadow-lg ${
            variant === 'dark' 
              ? 'bg-black/5 border-black/20' 
              : 'bg-white/5 border-yellow-500/20'
          }`}>
            <span className={`text-3xl md:text-5xl font-black block leading-none ${
              variant === 'dark' ? 'text-black' : 'gold-text-gradient'
            }`}>
              {String(item.value).padStart(2, '0')}
            </span>
            <span className={`text-[10px] md:text-xs uppercase font-bold mt-1 block ${
              variant === 'dark' ? 'text-black/60' : 'text-yellow-500/80'
            }`}>
              {item.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

interface FormData {
  name: string;
  email: string;
  phone: string;
  age: string;
  marketingConsent: boolean;
}

const AlexWebinar = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    age: "",
    marketingConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});
  const [showStickyFooter, setShowStickyFooter] = useState(false);

  const WEBINAR_DATE = "30/12/2025";
  const WEBINAR_TIME = "20:00";
  const WEBINAR_LOCATION = "זום";

  const WEBHOOK_URL = "https://hook.eu1.make.com/zznifkp6c3l8xclmgqqwilkreoblnvlf";

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const utms: Record<string, string> = {};
    const utmKeys = ['lm_source', 'utm_campaign', 'utm_content', 'utm_medium', 'utm_source', 'utm_term'];
    utmKeys.forEach(key => {
      const value = searchParams.get(key);
      if (value) utms[key] = value;
    });
    setUtmParams(utms);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      // Show footer after scrolling past the first two sections (approx 1.5 window heights)
      setShowStickyFooter(scrollPosition > windowHeight * 1.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    (function(f: any, b: any, e: string, v: string, n?: any, t?: any, s?: any) {
      if (f.fbq) return;
      n = f.fbq = function() {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    (window as any).fbq('init', '831459265935365', {
      em: formData.email,
      ph: formData.phone,
      fn: formData.name
    });
    (window as any).fbq('init', '1087089366841063', {
      em: formData.email,
      ph: formData.phone,
      fn: formData.name
    });
    (window as any).fbq('track', 'PageView');
  }, [formData.email, formData.phone, formData.name]);

  const sendToWebhook = async (data: any) => {
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error("Error sending to webhook:", error);
    }
  };

  const handleCTAClick = () => {
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone && formData.age && formData.marketingConsent) {
      setIsSubmitting(true);
      await sendToWebhook({
        type: "webinar_registration",
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        age: formData.age,
        marketingConsent: formData.marketingConsent,
        webinarDate: WEBINAR_DATE,
        webinarTime: WEBINAR_TIME,
        webinarLocation: WEBINAR_LOCATION,
        ...utmParams
      });

      if ((window as any).fbq) {
        (window as any).fbq('track', 'Lead', { content_name: 'Webinar Registration' });
      }
      window.location.href = `/typ-alex-webinar${window.location.search}`;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="min-h-screen bg-black text-white font-['Assistant']" dir="rtl">
      <style>{premiumStyles}</style>
      
      {/* Sticky Top Banner */}
      <div className="sticky top-0 z-[100] bg-black/80 backdrop-blur-xl border-b border-yellow-500/30 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
        <div className="container mx-auto px-4 flex justify-center items-center gap-2 lg:gap-4 text-xs md:text-sm lg:text-base font-bold text-gray-200">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
          </span>
          <span className="whitespace-nowrap">וובינר לייב ללא עלות</span>
          <span className="text-yellow-500/50">|</span>
          <span className="whitespace-nowrap">מספר המקומות מוגבל</span>
          <span className="text-yellow-500/50">|</span>
          <span className="text-yellow-500 whitespace-nowrap">{WEBINAR_DATE}</span>
        </div>
      </div>
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Layers */}
          <div className="absolute inset-0 z-0">
          {/* Base Mesh Gradient */}
          <div className="absolute inset-0 mesh-gradient" />
          
          {/* Main Background Image with advanced blending */}
            <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transition-transform duration-[20s] hover:scale-110"
              style={{
                backgroundImage: "url('https://alexgorbachov.co.il/wp-content/uploads/2025/11/0001-8355789399454143388.webp')",
              filter: "brightness(0.25) contrast(1.2) grayscale(0.2)",
              mixBlendMode: "luminosity"
            }}
          />

          {/* Abstract Luxury Overlay */}
          <div 
            className="absolute inset-0 opacity-30 mix-blend-screen"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2070&auto=format&fit=crop')",
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/40 to-black" />
          <div className="absolute inset-0 luxury-texture" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_black_90%)]" />
          
          {/* Animated Gold Beams */}
          <div className="gold-beam opacity-30" />
          <div className="gold-beam opacity-20" style={{ animationDelay: '-4s', animationDuration: '12s' }} />
          
          {/* Central Spotlight */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.15)_0%,_transparent_60%)]" />

          {/* Animated Particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div 
                key={i}
                className="absolute bg-yellow-500/30 rounded-full blur-sm animate-pulse"
                style={{
                  width: Math.random() * 4 + 2 + "px",
                  height: Math.random() * 4 + 2 + "px",
                  top: Math.random() * 100 + "%",
                  left: Math.random() * 100 + "%",
                  animationDelay: Math.random() * 5 + "s",
                  animationDuration: Math.random() * 3 + 2 + "s"
                }}
              />
            ))}
          </div>
              </div>
              
        {/* Floating Background Accents */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-yellow-600/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[120px] animate-pulse delay-700" />

        <div className="container mx-auto px-4 relative z-10 pt-20 pb-32">
          <ScrollReveal>
            <div className="flex flex-col items-center text-center space-y-10">
              <div className="bg-red-600 text-white font-black text-2xl lg:text-4xl px-10 py-4 rounded-full shadow-[0_0_30px_rgba(220,38,38,0.5)] animate-pulse border-2 border-white/20">
                הזדמנות אחרונה להירשם!
              </div>
              
              {/* Main Headline */}
              <div className="space-y-8 max-w-5xl">
                <h1 className="text-4xl lg:text-7xl font-black leading-[1.2] tracking-tight">
                  <span className="block text-white mb-2 underline decoration-yellow-500/50 decoration-4 underline-offset-8">לצפייה בחינם:</span>
                  <span className="block gold-text-gradient leading-tight">
                    איך אפשר להקים עסק במדינת ישראל בלי סיכון ובלי לקחת הלוואות מהבנק
                  </span>
                </h1>
                
                <div className="relative inline-block px-8 py-4 bg-yellow-500 text-black font-black text-2xl lg:text-4xl rounded-2xl transform -rotate-1 shadow-2xl mt-4">
                  בלי 8 שנות תואר, בלי ניסיון קודם ובלי קורות חיים
                </div>
              </div>

              <Countdown />

              {/* Webinar Info */}
              <div className="flex flex-wrap justify-center gap-4 lg:gap-8 text-white/90 text-lg lg:text-2xl font-bold bg-white/5 backdrop-blur-sm border border-white/10 px-8 py-4 rounded-full">
                <span className="flex items-center gap-2">📅 יום שלישי | {WEBINAR_DATE}</span>
                <span className="hidden lg:block text-yellow-500/50">|</span>
                <span className="flex items-center gap-2">⏰ {WEBINAR_TIME}</span>
                <span className="hidden lg:block text-yellow-500/50">|</span>
                <span className="flex items-center gap-2">📍 {WEBINAR_LOCATION}</span>
              </div>
              
              {/* No Sell Promise */}
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 to-amber-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative glass-card px-8 py-6 rounded-2xl border-yellow-500/30">
                  <p className="text-xl lg:text-2xl font-semibold text-white italic">
                    [דרך אגב - בסוף הוובינר, אני <span className="text-yellow-400 underline decoration-yellow-400/30 underline-offset-8">לא אמכור</span> לך אף תוכנית ייעוץ עסקי]
                  </p>
                </div>
              </div>

              {/* Form Section directly in page */}
              <div id="registration-form" className="w-full max-w-xl mx-auto pt-12">
                <div className="glass-card p-8 rounded-[2.5rem] border-yellow-500/30 shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-600 via-amber-400 to-yellow-600" />
                  
                  <div className="space-y-8">
                    <div className="text-center space-y-4">
                      <div className="bg-red-600 text-white font-black text-xl lg:text-2xl px-6 py-2 rounded-xl shadow-lg border-2 border-white/20 animate-bounce inline-block mb-4">
                        מספר המקומות שנשארו: 32
                      </div>
                      <h2 className="text-2xl lg:text-4xl font-black text-white">הירשם לוובינר החינמי</h2>
                      <p className="text-yellow-500 font-bold">הזן פרטים לקבלת הקישור לזום:</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="מה השם שלך? *"
                        required
                        className="h-14 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-xl text-lg"
                      />
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="מספר טלפון לקישור לזום? *"
                        required
                        className="h-14 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-xl text-lg text-right"
                        style={{ direction: formData.phone ? 'ltr' : 'rtl' }}
                      />
                      <Input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        placeholder="מה הגיל שלך? *"
                        required
                        className="h-14 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-xl text-lg"
                      />
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="מה המייל שלך? *"
                        required
                        className="h-14 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-xl text-lg"
                      />

                      <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5 group cursor-pointer hover:border-yellow-500/30 transition-colors">
                        <input
                          type="checkbox"
                          id="marketingConsentHero"
                          name="marketingConsent"
                          checked={formData.marketingConsent}
                          onChange={handleInputChange}
                          required
                          className="w-5 h-5 rounded border-gray-700 bg-gray-900 text-yellow-500 focus:ring-yellow-500 cursor-pointer"
                        />
                        <label htmlFor="marketingConsentHero" className="text-sm text-gray-400 cursor-pointer select-none">
                          אני מאשר/ת לקבל עדכונים ותכנים שיווקיים מאלכס גורבצוב *
                        </label>
                      </div>

                <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-16 bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-white font-black text-xl lg:text-2xl rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl shadow-yellow-900/20 active:scale-95 mt-4"
                      >
                        {isSubmitting ? "שולח..." : "שמור לי מקום בוובינר!"}
                  </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
          </div>

        {/* Bottom Section Divider */}
        <div className="absolute bottom-0 left-0 w-full text-black">
          <svg viewBox="0 0 1440 320" className="w-full h-24 lg:h-48">
            <path d="M0,160L80,176C160,192,320,224,480,213.3C640,203,800,149,960,133.3C1120,117,1280,139,1360,149.3L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
          </svg>
        </div>
        </section>

      {/* What You'll Learn Section */}
      <section className="py-24 bg-black relative">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_#D4AF37_0%,_transparent_40%)]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
      <ScrollReveal>
            <div className="text-center mb-20 space-y-4">
              <h2 className="text-4xl lg:text-6xl font-black text-white">
                מה תלמדו <span className="gold-text-gradient">בוובינר?</span>
            </h2>
              <div className="h-1.5 w-24 bg-gradient-to-r from-yellow-600 to-yellow-400 mx-auto rounded-full" />
            </div>
            
            <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
              {[
                { text: <>איך הקמתי עסק של <strong className="text-yellow-400">6 מיליון שקל בשנה</strong> בלי להגיע מבית עשיר ובלי לסכן את הכסף שלא היה לי</> },
                { text: <>מהי <strong className="text-yellow-400">המיומנות</strong> שאם תלמדו אותה תוכלו להקים איזה עסק שאתם רוצים?</> },
                { text: <>מה יגרום לזה שאנשים יהיו מוכנים <strong className="text-yellow-400">לשלם לכם הרבה מאוד כסף</strong>?</> }
              ].map((item, idx) => (
                <div key={idx} className="glass-card p-10 rounded-3xl group flex items-center justify-center text-center">
                  <p className="text-gray-200 text-2xl lg:text-3xl leading-relaxed font-bold">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>
          </div>
        </section>

      {/* Persuasion Section */}
      <section className="py-24 relative overflow-hidden bg-white text-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.05)_0%,_transparent_70%)]" />
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/white-diamond.png')] opacity-30" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
      <ScrollReveal>
            <div className="max-w-4xl mx-auto bg-gray-50 rounded-[3rem] p-12 lg:p-20 border border-gray-200 shadow-2xl relative">
              <div className="space-y-10 text-center lg:text-right">
                <p className="text-3xl lg:text-5xl font-black text-gray-900 leading-tight">
                  אם הייתי מציע לך מפת דרכים מדוייקת שלב אחרי שלב
                </p>
                
                <div className="bg-yellow-500/10 border-r-8 border-yellow-600 p-8 rounded-2xl">
                  <p className="text-2xl lg:text-3xl text-yellow-700 font-bold leading-relaxed">
                  איך אתה יכול לפתוח עסק במדינת ישראל שמכניס במינימום 20,000 ש״ח בחודש בלי סיכון,
                </p>
                </div>

                <p className="text-4xl lg:text-6xl font-black text-gray-900 text-center py-4 italic">
                  היית לוקח?
                </p>
                
                <div className="space-y-6 text-xl lg:text-2xl text-gray-700 font-medium">
                  <p>אם כן, הוובינר הזה בדיוק בשבילך.</p>
                  <p>בוובינר הקרוב, אני הולך לתת לך את מה שאני קורא לו:</p>
                  <p className="text-3xl lg:text-5xl font-black text-white text-center bg-gray-900 py-8 rounded-2xl border border-gray-800 shadow-2xl">
                  ״מנגנון האל-כשל לפתיחת עסק בישראל״
                </p>
                  <p className="text-center pt-4">
                  זה בעצם אומר שלא משנה מה תעשה,<br />
                    <strong className="text-gray-900 text-2xl lg:text-3xl">אתה לא יכול להיכשל ולאבד את התחתונים שלך בעסק.</strong>
                </p>
              </div>
              
                <div className="text-center pt-12 space-y-8 flex flex-col items-center">
                  <Countdown variant="dark" />
                  <div className="bg-red-600 text-white font-black text-xl lg:text-2xl px-6 py-2 rounded-xl shadow-lg border-2 border-white/20 animate-bounce">
                    מספר המקומות שנשארו: 32
                  </div>
                  <div className="w-full max-w-xl">
                    <div className="bg-white p-8 rounded-[2.5rem] border-2 border-gray-200 shadow-2xl relative overflow-hidden text-right">
                      <div className="absolute top-0 left-0 w-full h-2 bg-yellow-500" />
                      <form onSubmit={handleSubmit} className="space-y-4">
                        <Input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="מה השם שלך? *"
                          required
                          className="h-14 bg-gray-50 border-gray-200 text-black placeholder:text-gray-400 focus:border-yellow-500 rounded-xl text-lg"
                        />
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="מספר טלפון לקישור לזום? *"
                          required
                          className="h-14 bg-gray-50 border-gray-200 text-black placeholder:text-gray-400 focus:border-yellow-500 rounded-xl text-lg text-right"
                          style={{ direction: formData.phone ? 'ltr' : 'rtl' }}
                        />
                        <Input
                          type="number"
                          name="age"
                          value={formData.age}
                          onChange={handleInputChange}
                          placeholder="מה הגיל שלך? *"
                          required
                          className="h-14 bg-gray-50 border-gray-200 text-black placeholder:text-gray-400 focus:border-yellow-500 rounded-xl text-lg"
                        />
                        <Input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="מה המייל שלך? *"
                          required
                          className="h-14 bg-gray-50 border-gray-200 text-black placeholder:text-gray-400 focus:border-yellow-500 rounded-xl text-lg"
                        />
                        <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border border-gray-100">
                          <input
                            type="checkbox"
                            id="marketingConsentMiddle"
                            name="marketingConsent"
                            checked={formData.marketingConsent}
                            onChange={handleInputChange}
                            required
                            className="w-5 h-5 rounded border-gray-300 text-yellow-500 focus:ring-yellow-500"
                          />
                          <label htmlFor="marketingConsentMiddle" className="text-sm text-gray-600">
                            אני מאשר/ת לקבל עדכונים ותכנים שיווקיים מאלכס גורבצוב *
                          </label>
                        </div>
                <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full h-16 bg-black text-white font-black text-xl lg:text-2xl rounded-xl transition-all shadow-xl active:scale-95"
                        >
                          {isSubmitting ? "שולח..." : "שמור לי מקום בוובינר!"}
                </button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
          </div>
        </section>

      {/* About Alex Section */}
      <section className="py-24 bg-zinc-950 relative overflow-hidden">
        <div className="absolute inset-0 luxury-texture opacity-10" />
        <div className="absolute top-1/2 left-0 w-full h-1/2 bg-gradient-to-t from-black to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
      <ScrollReveal>
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Image Container */}
                <div className="relative">
                  <div className="absolute -inset-4 bg-yellow-500/20 blur-2xl rounded-full" />
                  <div className="relative rounded-[2rem] overflow-hidden border-4 border-yellow-500/20 shadow-2xl">
                    <img
                      src="https://alexgorbachov.co.il/wp-content/uploads/2023/09/Screenshot_6-1.png"
                      alt="אלכס גורבצ׳וב"
                      className="w-full h-auto"
                    />
                  </div>
                </div>
                
                {/* Content Container */}
                <div className="space-y-8">
                  <div className="space-y-2">
                    <h2 className="text-4xl lg:text-6xl font-black text-white">מי מעביר את הוובינר</h2>
                    <p className="text-2xl lg:text-3xl gold-text-gradient font-bold">
                      אלכס גורבצ׳וב, מחבר הספר ״הזאב מפתח תקווה״
                    </p>
                  </div>
                  
                  <div className="space-y-6 text-xl text-gray-300 leading-relaxed font-medium">
                    <p className="text-2xl text-white font-bold">הסיפור של אלכס התחיל במקום לא פשוט בכלל.</p>
                    <p>אלכס היה הילד הזה שכולם קראו לו <span className="text-red-500 font-bold">״רוסי מסריח״</span> ואמרו שלא ייצא ממנו כלום.</p>
                    <p>כשהתבגר, הוא מצא את עצמו נפלט שוב ושוב ממקומות עבודה. לא כי לא ניסה, אלא כי שום דבר לא באמת הסתדר.</p>
                    <p className="text-2xl text-yellow-500 font-bold">לפני שמונה שנים משהו השתנה.</p>
                    <p>לא בזכות מזל, לא בגלל כישרון יוצא דופן, אלא בגלל <span className="text-white border-b border-white/30">החלטה אחת עמוקה</span> לקחת אחריות על החיים שלו.</p>
                  </div>

                  <div className="glass-card p-8 rounded-3xl space-y-4 border-yellow-500/40">
                    <p className="text-2xl font-black text-white mb-6">היום, בגיל 30:</p>
                    <ul className="space-y-5">
                      {[
                        "בעלים של 3 חברות שמגלגלות מעל 6 מיליון שקל בשנה",
                        "רכש דירה במדינת ישראל בלי משכנתא",
                        "מתארח בפודקאסטים רבים ומתראיין בטלוויזיה",
                        "מחבר הספר ״הזאב מפתח תקווה״ שהפך לרב מכר",
                        "עומד על במות מול אלפי אנשים"
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-4 text-lg">
                          <div className="mt-1 w-6 h-6 rounded-full bg-yellow-500 flex-shrink-0 flex items-center justify-center">
                            <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                          </div>
                          <span className="text-gray-200">{item}</span>
                      </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
          </div>
        </section>

      {/* Final CTA Section */}
      <section className="py-32 relative overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-yellow-900/40 via-black to-black" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-yellow-500/10 rounded-full blur-[150px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
      <ScrollReveal>
            <div className="max-w-5xl mx-auto text-center space-y-12">
              <h2 className="text-4xl lg:text-7xl font-black text-white leading-tight">
                הוובינר יתקיים בזום ועקב המגבלות<br />
                <span className="gold-text-gradient">מספר המקומות מוגבל</span>
              </h2>
              
              <div className="space-y-6">
                <p className="text-2xl lg:text-3xl text-gray-300">
                אז אם חשוב לך לקחת את החיים שלך צעד אחד קדימה לכיוון המטרות האמיתיות שלך
              </p>
                <p className="text-xl text-yellow-500/60 italic font-medium">
                (כי אני משער שאתה לא רוצה להישאר ברמן או מלצר או שליח לכל החיים…)
              </p>
              </div>

              {/* Webinar Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-8">
                {[
                  { icon: "📅", label: "תאריך", value: WEBINAR_DATE },
                  { icon: "⏰", label: "שעה", value: WEBINAR_TIME },
                  { icon: "📍", label: "מיקום", value: WEBINAR_LOCATION }
                ].map((info, idx) => (
                  <div key={idx} className="glass-card p-6 rounded-2xl border-white/5">
                    <div className="text-3xl mb-2">{info.icon}</div>
                    <div className="text-sm text-yellow-500 font-bold mb-1 uppercase tracking-wider">{info.label}</div>
                    <div className="text-xl text-white font-black">{info.value}</div>
                  </div>
                ))}
                  </div>

              <div className="pt-12 space-y-12 flex flex-col items-center">
                <Countdown />
                <div className="bg-red-600 text-white font-black text-2xl lg:text-3xl px-8 py-3 rounded-xl shadow-lg border-2 border-white/20 animate-bounce">
                  מספר המקומות שנשארו: 32
                </div>
                <div className="w-full max-w-xl">
                  <div className="glass-card p-8 rounded-[2.5rem] border-yellow-500/30 shadow-2xl relative overflow-hidden text-right">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-yellow-600 via-amber-400 to-yellow-600" />
                    <h3 className="text-2xl lg:text-3xl font-black text-white text-center mb-6">הבטח את מקומך עכשיו!</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="מה השם שלך? *"
                        required
                        className="h-14 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-xl text-lg"
                      />
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="מספר טלפון לקישור לזום? *"
                        required
                        className="h-14 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-xl text-lg text-right"
                        style={{ direction: formData.phone ? 'ltr' : 'rtl' }}
                      />
                      <Input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleInputChange}
                        placeholder="מה הגיל שלך? *"
                        required
                        className="h-14 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-xl text-lg"
                      />
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="מה המייל שלך? *"
                        required
                        className="h-14 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-xl text-lg"
                      />
                      <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5">
                        <input
                          type="checkbox"
                          id="marketingConsentFinal"
                          name="marketingConsent"
                          checked={formData.marketingConsent}
                          onChange={handleInputChange}
                          required
                          className="w-5 h-5 rounded border-gray-700 bg-gray-900 text-yellow-500 focus:ring-yellow-500"
                        />
                        <label htmlFor="marketingConsentFinal" className="text-sm text-gray-400">
                          אני מאשר/ת לקבל עדכונים ותכנים שיווקיים מאלכס גורבצוב *
                        </label>
                      </div>
                <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full h-16 bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-white font-black text-xl lg:text-2xl rounded-xl transition-all shadow-2xl active:scale-95"
                      >
                        {isSubmitting ? "שולח..." : "שמור לי מקום בוובינר!"}
                </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
                </div>
        </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-black text-center text-gray-500">
        <p>© {new Date().getFullYear()} אלכס גורבצוב - כל הזכויות שמורות</p>
      </footer>

      {/* Sticky Bottom Footer CTA */}
      <div 
        className={`fixed bottom-0 left-0 w-full z-[100] transition-all duration-500 transform ${
          showStickyFooter ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
        }`}
      >
        <div className="bg-black/95 backdrop-blur-2xl border-t border-yellow-500/30 py-3 md:py-4 shadow-[0_-10px_40px_rgba(0,0,0,0.7)]">
          <div className="container mx-auto px-4 flex items-center gap-3">
            <div className="text-right min-w-0 w-[65%] md:flex-1">
              <p className="text-white font-black text-sm md:text-xl truncate leading-tight">וובינר לייב: איך להקים עסק ללא סיכון</p>
              <div className="flex items-center gap-2 text-yellow-500 font-bold text-[10px] md:text-sm mt-0.5">
                <span className="flex h-1.5 w-1.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-600"></span>
                </span>
                <span>{WEBINAR_DATE} | {WEBINAR_TIME}</span>
              </div>
            </div>
              
            <div className="w-[35%] md:w-auto md:min-w-[180px]">
              <button
                onClick={() => document.getElementById('registration-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="premium-button !py-2.5 md:!py-3 !px-1 md:!px-8 !text-[11px] md:!text-lg !gap-1.5 shadow-[0_0_20px_rgba(212,175,55,0.3)] whitespace-nowrap w-full justify-center"
              >
                <span>שמור מקום</span>
                <div className="icon-circle !w-4 !h-4 md:!w-8 md:!h-8">
                  <svg className="w-2.5 h-2.5 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Registration Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="w-[92%] max-w-[450px] bg-zinc-950 border-yellow-500/30 p-0 overflow-hidden max-h-[85vh] overflow-y-auto text-white" dir="rtl">
          <div className="relative">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-yellow-600 via-amber-400 to-yellow-600" />
            
            <div className="p-5 md:p-8 space-y-5 md:space-y-6">
              <div className="text-center space-y-2 md:space-y-3">
                <h2 className="text-xl md:text-2xl lg:text-3xl font-black text-white">
                הירשם לוובינר החינמי
              </h2>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-2.5 md:p-3">
                  <p className="text-gray-300 text-xs md:text-sm font-medium">
                  📅 {WEBINAR_DATE} | ⏰ {WEBINAR_TIME} | 📍 {WEBINAR_LOCATION}
                </p>
              </div>
            </div>

              <form onSubmit={handleSubmit} className="space-y-3 md:space-y-4">
                <div className="space-y-0">
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="מה השם שלך? *"
                    required
                    className="h-11 md:h-12 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-lg text-sm md:text-base"
                  />
                </div>

                <div className="space-y-0">
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="מספר טלפון לקישור לזום? *"
                    required
                    className="h-11 md:h-12 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-lg text-sm md:text-base text-right"
                    style={{ direction: formData.phone ? 'ltr' : 'rtl' }}
                  />
                </div>

                <div className="space-y-0">
                  <Input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    placeholder="מה הגיל שלך? *"
                    required
                    className="h-11 md:h-12 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-lg text-sm md:text-base"
                  />
                </div>

                <div className="space-y-0">
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="מה המייל שלך? *"
                    required
                    className="h-11 md:h-12 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:border-yellow-500/50 rounded-lg text-sm md:text-base"
                  />
                </div>

                <div className="flex items-center gap-2.5 md:gap-3 bg-white/5 p-2.5 md:p-3 rounded-lg border border-white/5 group cursor-pointer hover:border-yellow-500/30 transition-colors">
                  <input
                    type="checkbox"
                    id="marketingConsent"
                    name="marketingConsent"
                    checked={formData.marketingConsent}
                    onChange={handleInputChange}
                    required
                    className="w-3.5 h-3.5 md:w-4 md:h-4 rounded border-gray-700 bg-gray-900 text-yellow-500 focus:ring-yellow-500 cursor-pointer"
                  />
                  <label htmlFor="marketingConsent" className="text-[10px] md:text-xs text-gray-400 cursor-pointer select-none leading-tight">
                    אני מאשר/ת לקבל עדכונים ותכנים שיווקיים מאלכס גורבצוב *
                  </label>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 flex items-start gap-2.5">
                  <div className="text-blue-400 mt-0.5">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-[11px] md:text-xs text-blue-200/90 font-medium leading-relaxed">
                    הקישור לזום יישלח אליכם בטלפון ובמייל! וודאו ששמתם את הפרטים הנכונים
                  </p>
                </div>

                <button
                  type="submit"
                disabled={isSubmitting}
                  className="w-full h-12 md:h-14 bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-500 hover:to-amber-500 text-white font-black text-base md:text-lg rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-yellow-900/20 active:scale-95 mt-2"
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>שולח...</span>
                    </div>
                  ) : "שמור לי מקום בוובינר!"}
              </button>

                <p className="text-[9px] md:text-[10px] text-gray-600 text-center font-medium">
                  ההרשמה חינמית לחלוטין. אין תשלום ואין התחייבות.
              </p>
            </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AlexWebinar;
