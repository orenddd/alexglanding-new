import { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface FormData {
  email: string;
  marketingConsent: boolean;
}

const B2BOren = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    email: "",
    marketingConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});

  const WEBHOOK_URL = "https://hook.eu1.make.com/3q6ubj78hxyvt3375aug5i9w72q1uzxb";

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const utms: Record<string, string> = {};
    const utmKeys = ['lm_source', 'utm_campaign', 'utm_content', 'utm_medium', 'utm_source', 'utm_term'];
    
    utmKeys.forEach(key => {
      const value = searchParams.get(key);
      if (value) {
        utms[key] = value;
      }
    });
    
    setUtmParams(utms);
  }, []);

  const handleCTAClick = () => {
    setIsDialogOpen(true);
  };

  const sendToWebhook = async (data: any) => {
    try {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
    } catch (error) {
      console.error("Error sending to webhook:", error);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.email && formData.marketingConsent) {
      setIsSubmitting(true);
      await sendToWebhook({ 
        step: "b2b_oren_lead",
        source: "b2b_oren",
        page: "b2b_oren",
        ...formData,
        ...utmParams
      });
      setIsSubmitting(false);
      
      // Save data for personalization
      localStorage.setItem('userEmail', formData.email);
      
      // Redirect to the new thank you page
      window.location.href = `/typ-b2b-oren?${new URLSearchParams(utmParams).toString()}`;
    }
  };

  const goldGradient = "bg-gradient-to-r from-[#c5a059] via-[#f1d299] to-[#c5a059]";
  const goldText = "text-[#c5a059]";
  const darkBg = "bg-black";

  return (
    <div className={`min-h-screen ${darkBg} text-white font-sans`} dir="rtl">
      {/* Lead Capture Dialog - ייעודי לדף B2B-Oren בלבד */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-gradient-to-br from-gray-900 via-black to-gray-900 border-4 border-[#c5a059] text-white p-0 overflow-hidden shadow-[0_0_100px_rgba(197,160,89,0.3)]" dir="rtl">
          <div className="p-8 relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <h3 className={`text-3xl md:text-4xl font-black text-center ${goldText} mb-4`}>
                לקבל גישה מיידית להדרכה:
              </h3>
              <p className="text-xl md:text-2xl text-center mb-8 font-black text-white leading-tight">
                ״איך להכפיל את העסק בלי לקנות תוכנית ליווי״
              </p>
              
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#c5a059] mr-2">אימייל למשלוח ההדרכה</label>
                  <Input
                    type="email"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-lg p-7 bg-white/5 border-2 border-[#c5a059]/30 focus:border-[#c5a059] text-white placeholder:text-gray-500 rounded-2xl transition-all"
                    required
                  />
                </div>
                
                <div className="flex items-start gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 mt-4">
                  <input
                    type="checkbox"
                    id="marketingConsent"
                    checked={formData.marketingConsent}
                    onChange={(e) => setFormData({ ...formData, marketingConsent: e.target.checked })}
                    className="mt-1 w-5 h-5 accent-red-600 cursor-pointer"
                    required
                  />
                  <label htmlFor="marketingConsent" className="text-xs text-white/70 leading-tight cursor-pointer">
                    אני מאשר/ת קבלת תכנים שיווקיים, הדרכות ומידע על שירותים חדשים. ניתן להסיר את עצמך בכל עת.
                  </label>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full ${goldGradient} text-black py-6 rounded-2xl text-2xl font-black transition-all duration-300 shadow-[0_10px_30px_rgba(197,160,89,0.4)] disabled:opacity-50 mt-4 hover:scale-[1.02] active:scale-[0.98]`}
                >
                  {isSubmitting ? "שולח גישה..." : "קבלת גישה מיידית ←"}
                </button>
                
                <p className="text-center text-white/40 text-xs mt-4 italic">
                  🛡️ הפרטיות שלך חשובה לנו. המידע מאובטח.
                </p>
              </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hero Section */}
      <section className="relative pt-12 md:pt-28 pb-12 px-4 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 50% -20%, #ff0000 0%, transparent 70%)" }}></div>
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
        </div>

        <div className="container mx-auto max-w-5xl relative z-10">
          <ScrollReveal>
            <div className="text-center space-y-6 md:space-y-8">
              <div className="inline-block px-4 py-2 rounded-full border border-[#c5a059]/30 bg-[#c5a059]/10 text-[#f1d299] text-sm md:text-base font-bold mb-4 animate-pulse">
                🔓 הדרכה בלעדית פתוחה לזמן מוגבל
              </div>
              
              <h1 className="text-4xl md:text-7xl lg:text-8xl font-black leading-tight mb-4 tracking-tighter">
                <span className="text-white">איך להכפיל את העסק</span>
                <br />
                <span className={`${goldText} drop-shadow-[0_2px_20px_rgba(197,160,89,0.4)]`}>בלי ליווי בעשרות אלפי שקלים</span>
              </h1>
              
              <h2 className="text-xl md:text-3xl text-white/70 font-medium max-w-4xl mx-auto leading-relaxed border-t border-b border-white/10 py-8">
                גלה את הדבר האחד שמונע ממך להכניס את כמות הכסף שאתה רוצה <span className="underline decoration-[#c5a059] text-white">בלי</span> המניפולציות של יועצים יקרים.
              </h2>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Video Section - VSL */}
      <section className="pb-16 px-4 relative">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal delay={200}>
            <div className="relative group">
              {/* Annotation from TypB2BOren */}
              <div className="absolute -top-12 left-0 md:left-10 text-[#7c7c7c] font-handwriting transform rotate-[-6deg] hidden md:block">
                <span className="text-sm uppercase tracking-widest">לחצו על הנגן</span>
                <svg className="w-8 h-8 absolute -bottom-6 -left-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 3c0 0 5 10 15 10m0 0l-4-4m4 4l-4 4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              <div 
                className="relative rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(255,0,0,0.15)] transition-all duration-500 group-hover:shadow-[0_0_70px_rgba(255,0,0,0.25)] cursor-pointer"
                onClick={handleCTAClick}
              >
                <div className="absolute inset-0 border-2 border-red-500/30 rounded-[2rem] pointer-events-none z-20"></div>
                
                {/* Image with Play Button Overlay */}
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
                  <img 
                    src="https://onclick.b-cdn.net/WhatsApp%20Image%202026-01-29%20at%2020.30.15.webp" 
                    alt="B2B Strategy Training"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Overlay to darken slightly */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className={`w-24 h-24 md:w-32 md:h-32 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.5)] transform transition-all duration-300 group-hover:scale-110 group-active:scale-95`}>
                      <svg 
                        className="w-12 h-12 md:w-16 md:h-16 text-white ml-2" 
                        fill="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* Animated Rings around play button */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-red-600 animate-ping opacity-30"></div>
                    <div className="absolute w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-red-600 animate-ping opacity-20 delay-300"></div>
                  </div>

                  {/* Badge overlay */}
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider animate-bounce">
                    Live Training
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="mt-12 text-center">
              <div className="inline-block relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#c5a059] via-[#f1d299] to-[#c5a059] rounded-full blur opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                <button
                  onClick={handleCTAClick}
                  className={`relative inline-flex items-center justify-center ${goldGradient} text-black px-10 md:px-16 py-5 md:py-6 rounded-full text-2xl md:text-3xl font-black transition-all duration-300 transform hover:scale-105 shadow-[0_10px_50px_rgba(197,160,89,0.5)]`}
                >
                  ⚡ לחצו כאן לצפייה בהדרכה בחינם ⚡
                </button>
              </div>
              <p className="mt-6 text-[#c5a059] font-medium animate-pulse text-lg">
                * גישה מיידית ללא עלות נוספת *
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 1: הבעיה השקטה - Dark Section */}
      <section className="py-24 px-4 bg-[#0a0a0a] relative overflow-hidden border-t border-white/5">
        {/* Subtle grid texture overlay from TypB2BOren */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }}></div>
        
        <div className="container mx-auto max-w-4xl relative z-10">
          <ScrollReveal>
            <div className="space-y-12 text-white">
              <div className="text-center space-y-4">
                <h2 className="text-3xl md:text-5xl font-black">
                  למה רוב בעלי העסקים נתקעים בתקרת זכוכית?
                </h2>
                <div className={`w-24 h-1 ${goldGradient} mx-auto rounded-full`}></div>
              </div>

              <div className="space-y-8 text-xl md:text-2xl leading-relaxed text-white/70 text-center">
                <p>
                  זה קורה לכולם: אתם משקיעים בשיווק, מביאים לידים, עובדים קשה... אבל הרווח בסוף החודש לא זז. 
                </p>
                <p>
                  אתם מרגישים שאתם ב"מירוץ עכברים" – רצים מהר רק כדי להישאר באותו מקום. 
                  הפתרון שרוב היועצים ימכרו לכם הוא "עוד שיווק" או "עוד עובדים", אבל זה רק מגדיל את ההוצאות ואת הכאב ראש.
                </p>
                <div className="bg-white/5 border-r-4 border-red-600 p-8 rounded-xl shadow-inner italic text-white">
                  "האמת היא שלא חסר לכם שיווק. חסר לכם המהלך האחד שיהפוך את מה שכבר יש לכם – למכונה משומנת של מזומנים."
                </div>
                <p className="font-bold text-white">
                  בזמן שאתם מתלבטים אם להוציא 30,000 ש"ח על "ליווי עסקי", המתחרים שלכם כבר מיישמים את המודל הזה ומכפילים את הרווח בלי להגדיל את הצוות או את תקציב הפרסום.
                </p>
              </div>

              <div className="text-center pt-8">
                <button
                  onClick={handleCTAClick}
                  className={`${goldGradient} text-black px-10 py-5 rounded-full text-xl md:text-2xl font-black transition-all duration-300 shadow-xl transform hover:scale-105`}
                >
                  💡 אני רוצה לראות את המהלך הזה &gt;&gt;
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section: What You'll Learn - Dark with gold cards */}
      <section className={`py-24 px-4 bg-black relative overflow-hidden`}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className={`text-4xl md:text-6xl font-black mb-6 ${goldText}`}>
                מה תגלו בהדרכה החינמית הזו?
              </h2>
              <p className="text-xl md:text-2xl text-white/50 max-w-2xl mx-auto leading-relaxed">
                25 דקות של תוכן פרקטי שיחסוך לכם שנים של ניסוי וטעייה ועשרות אלפי שקלים על ייעוץ מיותר.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "מנוע הרווחיות הנסתר",
                  desc: "איך למצוא את ה'כסף על הרצפה' בעסק שלכם ולחלץ רווחים גבוהים יותר מכל ליד שקיים אצלכם כבר היום.",
                  icon: "💰"
                },
                {
                  title: "להבין את המספרים באמת",
                  desc: "איך להכפיל את העסק ולהתמקד במה שחשוב באמת",
                  icon: "📊"
                },
                {
                  title: "שחרור מהתלות ביועצים",
                  desc: "הכלים שיהפכו אתכם לאסטרטגים של העסק שלכם, כך שלא תצטרכו לשלם הון למישהו שיגיד לכם מה לעשות.",
                  icon: "🔓"
                }
              ].map((item, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-[2.5rem] hover:bg-white/10 transition-all duration-500 group hover:border-[#c5a059]/30">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-4xl mb-8 group-hover:scale-110 group-hover:bg-[#c5a059]/10 transition-all duration-300">{item.icon}</div>
                  <h3 className={`text-2xl font-bold mb-4 ${goldText}`}>{item.title}</h3>
                  <p className="text-white/60 text-lg leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: הפתרון הכירורגי - Dark Section */}
      <section className={`py-24 px-4 bg-[#050505] border-t border-white/5`}>
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="space-y-12">
              <div className="text-center">
                <h2 className={`text-3xl md:text-5xl font-black ${goldText}`}>
                  למה הדרכה אחת יכולה להיות שווה עשרות ליוויים?
                </h2>
                <p className="text-white/40 mt-4 text-xl">כי היא נותנת לכם את החכה, לא רק את הדג.</p>
              </div>

              <div className="grid gap-6 mt-12">
                {[
                  "בלי להוציא הון עתק על יועצים שלא מבינים את השטח שלכם.",
                  "בלי לנפח תקציבי שיווק ולזרוק כסף על לידים קרים.",
                  "עם שיטה מוכחת שעבדה כבר על מאות עסקים בישראל."
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-6 bg-white/5 p-8 rounded-3xl border border-white/10 group hover:border-red-600/30 transition-all duration-500">
                    <div className={`flex-shrink-0 w-12 h-12 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 font-bold text-xl`}>
                      ✓
                    </div>
                    <p className="text-xl md:text-2xl font-bold text-white group-hover:text-white transition-colors">{text}</p>
                  </div>
                ))}
              </div>

              {/* Final CTA */}
              <div className="text-center pt-16">
                <div className="inline-block relative group">
                  <div className="absolute -inset-4 bg-red-600 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition duration-500"></div>
                  <button
                    onClick={handleCTAClick}
                    className={`relative ${goldGradient} text-black px-12 py-7 rounded-full text-2xl md:text-4xl font-black transition-all duration-500 shadow-[0_15px_60px_rgba(197,160,89,0.4)] transform hover:scale-105 active:scale-95`}
                  >
                    🚀 אני רוצה להתחיל להכפיל את העסק עכשיו 🚀
                  </button>
                </div>
                <p className="text-white/40 mt-8 text-lg font-medium">זמן צפייה משוער: 25 דקות | גישה מיידית</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default B2BOren;
