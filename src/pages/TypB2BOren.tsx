import { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import LazyBunnyVideo from "@/components/LazyBunnyVideo";
import { Input } from "@/components/ui/input";
import { Lock } from "lucide-react";

const TypB2BOren = () => {
  const [userName, setUserName] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    phone: "",
    businessName: "",
    niche: "",
    revenue: "",
    goal: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes in seconds
  const [isLocked, setIsLocked] = useState(true);

  const WEBHOOK_URL = "https://hook.eu1.make.com/nwzuhguwzbjdyvv63v66wfld64g14xua";

  useEffect(() => {
    if (timeLeft > 0 && isLocked) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setIsLocked(false);
    }
  }, [timeLeft, isLocked]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    // Get name from URL or localStorage
    const searchParams = new URLSearchParams(window.location.search);
    const nameFromUrl = searchParams.get('name');
    const nameFromStorage = localStorage.getItem('userName');
    const emailFromStorage = localStorage.getItem('userEmail') || "";
    const phoneFromStorage = localStorage.getItem('userPhone') || "";
    
    if (nameFromUrl) {
      setUserName(decodeURIComponent(nameFromUrl));
    } else if (nameFromStorage) {
      setUserName(nameFromStorage);
    }

    setFormData(prev => ({
      ...prev,
      email: emailFromStorage,
      phone: phoneFromStorage
    }));

    // Extract UTMs
    const utms: Record<string, string> = {};
    const utmKeys = ['lm_source', 'utm_campaign', 'utm_content', 'utm_medium', 'utm_source', 'utm_term'];
    utmKeys.forEach(key => {
      const value = searchParams.get(key);
      if (value) utms[key] = value;
    });
    setUtmParams(utms);

    // Track Lead event
    if ((window as any).fbq) {
      (window as any).fbq('track', 'Lead');
    }
  }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          step: "b2b_oren_ty_survey",
          userName,
          userEmail: formData.email,
          userPhone: formData.phone,
          ...formData,
          ...utmParams
        }),
      });
      // Maybe show a success message or redirect to another page
      alert("הפרטים התקבלו בהצלחה! ניצור איתך קשר בהקדם.");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const goldGradient = "bg-gradient-to-r from-[#c5a059] via-[#f1d299] to-[#c5a059]";
  const goldText = "text-[#c5a059]";

  return (
    <div className={`min-h-screen bg-black text-white font-sans`} dir="rtl">
      {/* Hero Section */}
      <section className="relative pt-20 pb-12 px-4 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 50% -20%, #ff0000 0%, transparent 70%)" }}></div>
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
        </div>

        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-7xl font-black leading-tight mb-6">
              <span className={goldText}>{userName ? `${userName}, כל הכבוד!` : "כל הכבוד!"}</span>
              <br />
              <span className="text-white">שלקחת את הצעד הבא</span>
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12">
              צפו בסרטון הממוקד כדי לדעת מה בדיוק צריך לעשות כדי להכפיל את העסק
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Video Section */}
      <section className="pb-24 px-4 relative">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="relative group">
              {/* "DALE AL PLAY" annotation */}
              <div className="absolute -top-12 left-0 md:left-10 text-[#7c7c7c] font-handwriting transform rotate-[-6deg] hidden md:block">
                <span className="text-sm uppercase tracking-widest">לחצו על הנגן</span>
                <svg className="w-8 h-8 absolute -bottom-6 -left-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 3c0 0 5 10 15 10m0 0l-4-4m4 4l-4 4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              {/* Video Container with Red Border Glow */}
              <div className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(255,0,0,0.15)] transition-all duration-500 group-hover:shadow-[0_0_70px_rgba(255,0,0,0.25)]">
                <div className="absolute inset-0 border-2 border-red-500/30 rounded-[2rem] pointer-events-none z-20"></div>
                
                <div className="relative aspect-video">
                  <LazyBunnyVideo 
                    videoUrl="https://iframe.mediadelivery.net/embed/110515/70918731-50e5-4a6c-8517-578964977465"
                    alt="Thank You Video"
                  />
                  
                  {/* Custom Play Button Overlay (Optional, if LazyBunnyVideo allows) */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                    <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.5)] transform transition-transform group-hover:scale-110">
                      <div className="w-0 h-0 border-t-[12px] border-t-transparent border-r-[20px] border-r-white border-b-[12px] border-b-transparent mr-1"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 px-4 bg-[#0a0a0a] relative border-t border-white/5">
        <div className="container mx-auto max-w-4xl relative z-10">
          <ScrollReveal>
            <div className="relative">
              {/* Lock Overlay */}
              {isLocked && (
                <div className="absolute inset-0 z-20 backdrop-blur-md bg-black/40 rounded-[2.5rem] flex flex-col items-center justify-center p-8 text-center border border-white/10">
                  <div className="w-20 h-20 bg-red-600/20 rounded-full flex items-center justify-center mb-6 border border-red-600/50 animate-pulse">
                    <Lock className="w-10 h-10 text-red-500" />
                  </div>
                  <h3 className="text-2xl md:text-4xl font-black mb-4 text-white">הטופס ייפתח בעוד כ-2 דקות</h3>
                  <p className="text-white/60 text-lg mb-8 max-w-md">
                    בינתיים, צפו בסרטון למעלה כדי להבין איך להכפיל את העסק שלכם
                  </p>
                  <div className="text-5xl md:text-7xl font-mono font-black text-red-500 tracking-tighter bg-red-500/10 px-8 py-4 rounded-2xl border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
                    {formatTime(timeLeft)}
                  </div>
                </div>
              )}

              <div className={`transition-all duration-700 ${isLocked ? 'opacity-20 pointer-events-none grayscale' : 'opacity-100'}`}>
                <div className="text-center mb-16">
                  <div className="inline-block bg-[#050b18] text-[#c5a059] border-2 border-[#c5a059] px-8 py-3 rounded-full font-black text-2xl md:text-3xl mb-6 shadow-2xl">
                    השלב השני: בדיקת התאמה לבסט סלר
                  </div>
                  <h2 className="text-3xl md:text-5xl font-black mb-6">
                    כמעט סיימנו! 🎯
                  </h2>
                  <p className="text-xl text-white/50">
                    השאירו פרטים כאן למטה כדי שהצוות של אלכס יחזור אליכם עם כל המידע על התוכנית "בסט סלר" ויבדוק התאמה לתוכנית:
                  </p>
                </div>

                <div className="bg-white/5 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-16 border border-white/10 shadow-2xl">
                  <form onSubmit={handleFormSubmit} className="space-y-10">
                    <div className="grid grid-cols-1 gap-8 max-w-2xl mx-auto">
                      <div className="space-y-3">
                        <label className="text-sm font-bold text-[#c5a059] mr-2">שם מלא</label>
                        <Input 
                          type="text"
                          required
                          value={userName}
                          onChange={(e) => setUserName(e.target.value)}
                          className="bg-white/5 border-2 border-[#c5a059]/30 focus:border-[#c5a059] text-white p-7 rounded-2xl text-lg transition-all"
                          placeholder="השם שלך..."
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="text-sm font-bold text-[#c5a059] mr-2">נייד</label>
                        <Input 
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          className="bg-white/5 border-2 border-[#c5a059]/30 focus:border-[#c5a059] text-white p-7 rounded-2xl text-lg transition-all"
                          placeholder="050-0000000"
                        />
                      </div>

                      <div className="space-y-3">
                        <label className="text-sm font-bold text-[#c5a059] mr-2">אימייל</label>
                        <Input 
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                          className="bg-white/5 border-2 border-[#c5a059]/30 focus:border-[#c5a059] text-white p-7 rounded-2xl text-lg transition-all"
                          placeholder="your@email.com"
                        />
                      </div>

                      {/* Consent Checkbox */}
                      <div className="flex items-start gap-3 bg-white/5 p-5 rounded-2xl border border-[#c5a059]/20">
                        <input 
                          type="checkbox" 
                          id="consent" 
                          required
                          className="mt-1 w-5 h-5 accent-[#c5a059] cursor-pointer"
                        />
                        <label htmlFor="consent" className="text-sm md:text-base text-white/80 leading-relaxed cursor-pointer select-none">
                          אני מאשר/ת להעביר את הפרטים שלי לאלכס גורבצ׳וב ומאשר/ת לקבל מסרים, הדרכות ומבצעים. ניתן להסיר את עצמך בכל עת.
                        </label>
                      </div>
                    </div>

                    <div className="max-w-md mx-auto">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full ${goldGradient} text-black py-6 rounded-2xl text-2xl font-black transition-all duration-300 shadow-[0_10px_30px_rgba(197,160,89,0.4)] transform hover:scale-[1.03] active:scale-[0.98] disabled:opacity-50`}
                      >
                        {isSubmitting ? "שולח..." : "אשמח שתחזרו אלי לבדיקת התאמה"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
};

export default TypB2BOren;
