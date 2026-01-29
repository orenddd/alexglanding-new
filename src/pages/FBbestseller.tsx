import React, { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import LazyBunnyVideo from "@/components/LazyBunnyVideo";
import { CheckCircle2, ArrowRight, TrendingUp, Users, Star, MessageSquare } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  marketingConsent: boolean;
}

const FBbestseller = () => {
  const isMobile = useIsMobile();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    marketingConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});

  const WEBHOOK_URL = "https://hook.eu1.make.com/q78flbruhgo01vgk93j7trcb9om92eph";

  // Extract UTM parameters from URL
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

  const handleCTAClick = () => {
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone && formData.marketingConsent) {
      setIsSubmitting(true);
      try {
        await fetch(WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            page: "fb-best-seller",
            ...formData,
            ...utmParams,
            timestamp: new Date().toISOString(),
          }),
        });
        window.location.href = "/typ-fb-bestseller";
      } catch (error) {
        console.error("Error sending to webhook:", error);
      }
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-assistant selection:bg-red-600/30 overflow-x-hidden" dir="rtl">
      {/* Decorative background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-yellow-900/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Lead Collection Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-[#0a0a0a] border-2 border-red-600/30 text-white p-8" dir="rtl">
          <h3 className="text-3xl font-black text-center mb-6 bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent">
            השאירו פרטים 🎯
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              placeholder="השם שלך"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="bg-white/5 border-white/10 text-xl p-6 text-right focus:border-red-600 transition-colors"
              required
            />
            <Input
              type="email"
              placeholder="המייל שלך"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-white/5 border-white/10 text-xl p-6 text-right focus:border-red-600 transition-colors"
              required
            />
            <Input
              type="tel"
              placeholder="מספר הטלפון שלך"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="bg-white/5 border-white/10 text-xl p-6 text-right focus:border-red-600 transition-colors"
              required
            />
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="consent"
                checked={formData.marketingConsent}
                onChange={(e) => setFormData({ ...formData, marketingConsent: e.target.checked })}
                className="mt-1 w-5 h-5 accent-red-600"
                required
              />
              <label htmlFor="consent" className="text-sm text-gray-400">
                אני מאשר/ת קבלת תכנים שיווקיים ומידע על מוצרים ושירותים חדשים
              </label>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative w-full transition-all hover:scale-105 active:scale-95"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-xl blur opacity-70 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative px-8 py-4 bg-red-600 text-white text-xl font-black rounded-xl transition-all flex items-center justify-center gap-4">
                <span>{isSubmitting ? "שולח..." : "דברו איתי!"}</span>
              </div>
            </button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-40 md:pb-48 px-[5px] md:px-4 overflow-hidden border-b border-white/5 bg-[#050505]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://alexgorbachov.co.il/wp-content/uploads/2025/11/0001-8355789399454143388.webp" 
            alt="background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/80"></div>
        </div>

        <div className="container mx-auto max-w-7xl relative z-10 text-center">
          <ScrollReveal>
            <h1 className="text-3xl md:text-6xl font-bold mb-10 leading-snug text-white max-w-5xl mx-auto">
              אחרי מאות בוגרים ושנים של ניסיון בשטח<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
                אפשר להגיד שיש דרך אמיתית לעשות במדינת ישראל 20-30 אלף בחודש, בלי תואר ובלי בגרות
              </span>
            </h1>
            
            <div className="relative w-full max-w-[400px] mx-auto mb-12">
              <div className="absolute inset-0 bg-gradient-to-t from-red-600/30 via-yellow-500/10 to-transparent blur-[80px] rounded-full transform scale-110"></div>
              <img 
                src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/28812-1.webp" 
                alt="אלכס גורבצ'וב" 
                className="relative z-10 w-full h-auto drop-shadow-[0_20px_50px_rgba(220,38,38,0.3)] rounded-2xl"
              />
            </div>

            <div className="max-w-3xl mx-auto">
              <p className="text-lg md:text-2xl font-normal text-gray-300 leading-relaxed mb-10">
                (מתאים גם למופנים ומוחצנים וכאלה שהם חדשים בתחום.)<br />
                ואם לא ברור מדובר על מכירות פרימיום - לא של חברות סלולר או ביטוח.<br />
                מוצרים משני חיים.
              </p>
              
              <button 
                onClick={handleCTAClick}
                className="group relative w-full md:w-auto transition-all hover:scale-105 active:scale-95"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 animate-pulse-glow transition duration-1000"></div>
                <div className="relative px-8 py-5 md:px-10 md:py-6 bg-red-600 hover:bg-red-500 text-white text-lg md:text-2xl font-bold rounded-2xl transition-all flex items-center justify-center gap-4 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                  <span>אני רוצה לשמוע עוד</span>
                  <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-[-10px] transition-transform" />
                </div>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: Reality Check - Why pay 20-30k */}
      <section className="pt-8 pb-8 md:pt-48 md:pb-12 px-[5px] md:px-4 relative bg-[#080808] text-black overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>
        
        <div className="container mx-auto max-w-4xl relative z-10">
          <ScrollReveal>
            <div className="bg-white px-4 py-10 md:p-20 shadow-[0_20px_80px_rgba(0,0,0,0.5)] rounded-[2.5rem] md:rounded-[3rem] border-4 border-red-600/10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-2 md:w-3 h-full bg-red-600"></div>
              
              <h2 className="text-2xl md:text-4xl font-bold mb-10 text-center text-gray-900 leading-tight font-assistant">
                למה משלמים לשכירים 20-30 אלף שקל בלי תואר, בלי בגרות ובלי שנים של ניסיון?
              </h2>Scale-105 active:scale-95
              <div className="space-y-6 md:space-y-8 text-lg md:text-xl leading-relaxed text-gray-800 text-right font-assistant">
                <p>בואו נשים את האמת על השולחן: אף אחד לא משלם לך על הזמן שלך.</p>
                <p>חברה תהיה מוכנה לשלם לך 20-30 אלף ש"ח בחודש רק בתנאי אחד: שאתה מכניס לה הרבה יותר כסף.</p>
                <p>זה לא באמת משנה אם למדת 4 שנים הנדסה או שיש לך תואר, שניים או אפילו דוקטורט. בסוף, מבחינת כל בעל עסק, יש שאלה אחת פשוטה: האם אתה מייצר יותר כסף ממה שאתה עולה לו?</p>
                
                <div className="bg-gray-50 border-r-4 border-red-600 p-6 md:p-8 rounded-2xl my-8">
                  <p className="font-bold text-black text-xl md:text-2xl mb-4">במכירות פרימיום, המשוואה היא הכי שקופה שיש:</p>
                  <p>בעל עסק שמוכר מוצר ב-10,000 ש"ח, מוכן לשלם לך עמלה של 10% על כל סגירה.</p>
                  <p className="text-red-600 font-bold">זה אומר שעל כל מכירה אתה מכניס 1,000 ש"ח נקי לכיס.</p>
                </div>

                <div className="bg-black text-white p-8 md:p-10 rounded-[2rem] shadow-2xl relative text-center">
                  <p className="font-bold text-xl md:text-3xl leading-tight mb-6 underline decoration-red-600 decoration-2 underline-offset-8">בוא נעשה את החשבון:</p>
                  <p className="text-lg md:text-2xl mb-4">כדי להגיע ל-20,000 ש"ח בחודש, אתה צריך לסגור 20 עסקאות.<br />בחודש עבודה ממוצע יש 22 ימי עבודה.</p>
                  <p className="text-red-500 font-bold text-2xl md:text-4xl mt-6">זה אומר שכל מה שאתה צריך לעשות זה פחות מסגירה אחת ביום ואתה מגיע למשכורת שתמיד חלמת.</p>
                </div>
                
                <div className="pt-8 text-right">
                  <p>אם אתה יודע להביא לבעל העסק 200,000 ש"ח בחודש, הוא ישמח להעביר לך 20,000 ש"ח מתוכם.</p>
                  <p>למה? כי נשאר לו ביד סכום עתק שהוא לא היה רואה בלעדיך.</p>
                  <p className="font-bold text-black text-2xl md:text-3xl mt-6">וזה הכוח של להיות איש מכירות פרימיום.</p>
                </div>

                <div className="flex justify-center mt-12">
                  <button 
                    onClick={handleCTAClick}
                    className="group relative w-full md:w-auto transition-all hover:scale-105 active:scale-95"
                  >
                    <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 animate-pulse-glow transition duration-1000"></div>
                    <div className="relative px-8 py-5 md:px-10 md:py-6 bg-red-600 hover:bg-red-500 text-white text-lg md:text-2xl font-bold rounded-2xl transition-all flex items-center justify-center gap-4 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                      <span>אני רוצה לשמוע עוד</span>
                      <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-[-10px] transition-transform" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3: The Solution - BEST SELLER */}
      <section className="pt-8 pb-16 md:pt-12 md:pb-32 px-[5px] md:px-4 relative bg-[#0a0a0a] overflow-hidden">
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <ScrollReveal>
              <p className="text-xl md:text-2xl text-white font-bold mb-6 leading-relaxed">
                אבל בטח אתה כבר מבין, שזה לא כל כך פשוט ולא כל אחד יודע למכור 20 עסקאות פרימיום בחודש בשווי 10,000 ש״ח לעסקה.
              </p>
              <div className="w-16 h-1 bg-red-600 mx-auto mb-6"></div>
              <h2 className="text-2xl md:text-5xl font-bold mb-6">אבל כאן אנחנו נכנסים לתמונה</h2>
              <p className="text-lg md:text-xl text-red-500 font-bold">
                בתוך 4 שבועות נלמד אותך למכור עסקאות פרימיום בדיוק כמו שעשינו עם מאות אנשים במצב שלך (יש לך מלא עדויות בסוף)
              </p>
            </ScrollReveal>
          </div>

          <div className="mt-16">
            <ScrollReveal delay={100}>
              <div className="text-center space-y-8 text-xl md:text-3xl leading-snug text-white font-assistant max-w-4xl mx-auto mb-16">
                <h2 className="text-5xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-200 uppercase tracking-tighter mb-4">BEST SELLER</h2>
                <p className="font-bold">התוכנית היחידה בישראל שלא רק מלמדת אותך מכירות פרימיום, אלא גם מתחייבת לך בחוזה למציאת עבודה בסוף התוכנית.</p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <ScrollReveal delay={100}>
                <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-[1.5rem] hover:bg-white/10 transition-all h-full text-right">
                  <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-red-600/20">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg md:text-xl font-bold mb-3 text-white">4 מפגשים פרונטליים</h4>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">סדנה חוויתית של 16 שעות לימוד מרוכזות באנרגיה גבוהה. יוצאים מהמסכים, מגיעים לכיתה, יוצרים קשרים ולומדים למכור ולהשפיע על אנשים.</p>
                </div>
              </ScrollReveal>
              
              <ScrollReveal delay={200}>
                <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-[1.5rem] hover:bg-white/10 transition-all h-full text-right">
                  <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-red-600/20">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg md:text-xl font-bold mb-3 text-white">סימולציות חיות</h4>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">בכל מפגש אתם מתרגלים את השיטה מול השותפים שלכם לכיתה ומול הצוות. אתם תצברו ניסיון אמיתי תוך כדי התהליך, כדי שברגע האמת מול הלקוח יהיה לכם קל ותרגישו בנוח.</p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={300}>
                <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-[1.5rem] hover:bg-white/10 transition-all h-full text-right">
                  <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-red-600/20">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-lg md:text-xl font-bold mb-3 text-white">אימון אישי 1:1</h4>
                  <p className="text-gray-400 text-sm md:text-base leading-relaxed">עם מאמן מכירות בכיר לכל משתתף כדי לקבל דיוק אישי על הסגנון, החסמים ונקודות התורפה שלו. אנחנו מוודאים שהשיטה יושבת עליכם כמו כפפה.</p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Insurance vs Premium - Unique to YT Page */}
      <section className="py-20 px-4 bg-gray-50 text-black">
        <div className="container mx-auto max-w-4xl text-right">
          <ScrollReveal>
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-12 leading-tight">
              אם כבר הבנת שמכירות זאת הדרך הכי טובה להגיע לעבודה משמעותית עם שכר גבוה אז בטח עלתה לך המחשבה…
            </h2>
            <div className="space-y-8 text-lg md:text-xl text-gray-700 font-assistant">
              <p>לפני כמה ימים ראיתי פרסומת לחברת ביטוח שנותנת הכשרת מכירות בחינם, למה לבוא לבסט סלר ולא ללכת על זה?</p>
              <p>בכנות יש לא מעט הצעות ל״מכירות רגילות״ בשוק, אבל זה לא מה שאנחנו מדברים עליו ותאמין לי שזה גם לא מה שאתה רוצה.</p>
              
              <div className="bg-red-50 border-r-4 border-red-600 p-6 md:p-8 rounded-2xl shadow-lg">
                <p className="text-black font-bold text-xl md:text-2xl mb-6 leading-tight">חשוב לי שתדע את כל האמת על מכירות ביטוח, סלולר וכל שאר המוצרים בסגנון.</p>
                <p className="text-base md:text-lg">שם אתה לא מקבל עמלה שמנה על כל מכירה אלא אתה צריך להסתפק במשכורת של 7000 שקל בחודש עם אופציה לבונוס של עוד כמה עשרות שקלים לכל מכירה. זה אומר שכדי להגיע אפילו ל10,000 שקל אתה צריך עשרות של מכירות במינימום ואין לך אופק להתפתח.</p>
              </div>

              <p className="text-base md:text-lg">למה? כי כשאתה מוכר מוצר שעולה במקרה בטוב 200 שקלים אין לחברה מספיק רווח כדי לשלם לך. אם הם יתנו לך אפילו 100 שקל עמלה זה כבר חצי ממה שהכנסת (ואין מצב שזה יקרה)</p>

              <div className="bg-green-50 border-r-4 border-green-600 p-6 md:p-8 rounded-2xl shadow-lg">
                <p className="text-black font-bold text-xl md:text-2xl mb-6 leading-tight">אז כבר בטח הבנת שהדרך היחידה לקריירה במכירות זה מכירת מוצרי פרימיום כי אז:</p>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">1</span>
                    <span className="font-bold text-base md:text-lg">אתה מקבל עמלה גבוהה על כל מכירה</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">2</span>
                    <span className="font-bold text-base md:text-lg">אתה מוכר רק מוצרים שבאמת משנים חיים לאנשים</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">3</span>
                    <span className="font-bold text-base md:text-lg">אתה לא מתקשר ומציק לאנשים, אתה מתקשר לאנשים שרצו שיחזרו אליהם ואתה אשכרה מפתח איתם קשרים, צוחק, נהנה מהחיים. יש לך זמן לדבר על הלקוח.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm">4</span>
                    <span className="font-bold text-base md:text-lg">לקוחות לא באים לעשות ״סקר שוק״, במוצרי פימיום כל מוצר הוא שונה ולכן אתה לא מנסה ״לשכנע״ שאתה הכי טוב.. אתה עוזר ללקוח לקבל החלטה שתשנה לו את החיים.</span>
                  </li>
                </ul>
              </div>

              <div className="flex justify-center mt-12">
                <button 
                  onClick={handleCTAClick}
                  className="group relative w-full md:w-auto transition-all hover:scale-105 active:scale-95"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 animate-pulse-glow transition duration-1000"></div>
                  <div className="relative px-8 py-5 md:px-10 md:py-6 bg-red-600 hover:bg-red-500 text-white text-lg md:text-2xl font-bold rounded-2xl transition-all flex items-center justify-center gap-4 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                    <span>אני רוצה לשמוע עוד</span>
                    <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-[-10px] transition-transform" />
                  </div>
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 5: Why hire me? */}
      <section className="py-20 px-4 bg-[#0a0a0a] border-t border-white/5 overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal>
            <h2 className="text-2xl md:text-4xl font-bold text-center mb-16 leading-tight">למה שייקחו אותי לעבודה במכירת מוצרי פרימיום וישלמו לי כל כך הרבה כסף?</h2>
            
            <div className="flex flex-col lg:flex-row items-center gap-12 mb-16">
              <div className="flex-1 space-y-8 text-lg md:text-xl text-gray-300 text-right leading-relaxed font-assistant">
                <p>ברגע שאתה מסיים את הבסט סלר, אתה לא עוד איזה ״איש מכירות״ אתה מוכר מוצרי פרימיום עם השיטה של אלכס גורבצ׳וב. אף חברה לא בא ״לעשות לך טובה״ הם פשוט יודעים שמי שסיים את התוכנית הוא איש מכירות ברמה הגבוהה ביותר ולכן אנחנו גם מתחייבים למצוא לך עבודה עם פוטנציאל שכר גבוהה.</p>
                <p>כבר מהמפגש הראשון בעלי עסקים (פרימיום כמובן) מגיעים לכיתה כדי לדבר איתכם, להכיר ולחפש את אנשי המכירות הבאים שלהם. יש לנו אנשים שכבר מהמפגש הראשון מצאו עבודה ויש לנו אנשים שתוך כדי הקורס כבר החזירו את ההשקעה.</p>
                <p className="text-red-500 font-bold text-2xl md:text-3xl text-center lg:text-right pt-6 leading-tight">מאות בוגרים כבר יודעים - הבסט סלר זאת ההשקעה הכי טובה שהם עשו בחיים</p>
              </div>
              
              <div className="flex-1 relative">
                <div className="absolute inset-0 bg-red-600/20 blur-[80px] rounded-full scale-110"></div>
                <img 
                  src="/lovable-uploads/Alex-Pic2-1-1.jpg" 
                  alt="אלכס גורבצ'וב" 
                  className="relative z-10 w-full max-w-[400px] mx-auto rounded-[2rem] border-2 border-red-600/30 shadow-[0_0_30px_rgba(220,38,38,0.2)]"
                />
              </div>
            </div>
            
            <p className="text-xl md:text-2xl text-center font-bold text-white max-w-5xl mx-auto leading-relaxed mt-16">יש לנו המון בוגרים שהגיעו כדי לעבוד במכירות, ואחרי שנפתח להם התיאבון הם הלכו ופתחו עסק משל עצמם והיום הם בעלי עסקים מצליחים. הבסט סלר נותן לכם כלים לכל החיים, לא משנה מה תחליט לעשות.</p>
            
            <div className="flex justify-center mt-12">
              <button 
                onClick={handleCTAClick}
                className="group relative w-full md:w-auto transition-all hover:scale-105 active:scale-95"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 animate-pulse-glow transition duration-1000"></div>
                <div className="relative px-8 py-5 md:px-10 md:py-6 bg-red-600 hover:bg-red-500 text-white text-lg md:text-2xl font-bold rounded-2xl transition-all flex items-center justify-center gap-4 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                  <span>אני רוצה לשמוע עוד</span>
                  <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-[-10px] transition-transform" />
                </div>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 6: How to Join - Process */}
      <section className="py-16 md:py-32 px-[5px] md:px-4 relative overflow-hidden bg-white text-black">
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="text-center mb-16">
            <ScrollReveal>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">אז איך מצטרפים לתוכנית ה״בסט סלר״?</h2>
            </ScrollReveal>
          </div>

          <div className="relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 hidden lg:block"></div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 relative">
              {[
                {
                  step: "1",
                  title: "משאירים פרטים",
                  desc: "משאירים פרטים ועושים שיחת התאמה ללא התחייבות - בשיחה תקבלו את כל הפרטים ותבינו אם מכירות פרימיום מתאים לכם."
                },
                {
                  step: "2",
                  title: "מצטרפים לתוכנית",
                  desc: "מי שמתאים מצטרף לתוכנית הבסט סלר (התוכנית בתשלום), לומדים למכור בצורה הכי טובה שיש, צוברים ניסיון במכירת מוצרי פרימיום."
                },
                {
                  step: "3",
                  title: "מציאת עבודה",
                  desc: "אנחנו מוצאים לכם עבודה כבר במהלך התוכנית עם פוטנציאל שכר גבוהה."
                },
                {
                  step: "4",
                  title: "התפתחות ושכר",
                  desc: "ממשיכים להשתפר כל חודש ולהרוויח יותר ויותר כסף, זה לא רק כסף, הביטחון העצמי יעלה, היכולת שלכם להשפיע תעלה ואתם תהיו אנשים יותר טובים מאי פעם."
                }
              ].map((item, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <div className="text-center space-y-4 group h-full">
                    <div className="w-12 h-12 bg-red-600 text-white text-xl font-bold rounded-full flex items-center justify-center mx-auto relative z-10 shadow-lg shadow-red-600/20 group-hover:scale-110 transition-transform border-4 border-white">
                      {item.step}
                    </div>
                    <div className="bg-gray-50 border border-gray-200 p-6 rounded-[1.5rem] shadow-md group-hover:shadow-lg transition-all h-full">
                      <h4 className="text-lg font-bold mb-3 text-black leading-tight">{item.title}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Results & Testimonials */}
      <section className="py-20 px-4 bg-[#050505] overflow-hidden border-t border-white/5">
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="text-center mb-16">
            <ScrollReveal>
              <h2 className="text-3xl md:text-6xl font-bold text-white mb-6">מה הבוגרים שלנו אומרים?</h2>
              <div className="w-24 h-1 bg-red-600 mx-auto"></div>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24 max-w-5xl mx-auto">
            {[
              { icon: <TrendingUp className="w-10 h-10" />, value: "20-30K", label: "פוטנציאל שכר חודשי" },
              { icon: <Users className="w-10 h-10" />, value: "מאות", label: "בוגרים מרוצים" },
              { icon: <Star className="w-10 h-10" />, value: "100%", label: "התחייבות לעבודה" }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center justify-center text-center p-8 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-sm hover:border-red-600/30 transition-all group">
                <div className="text-red-600 mb-4 group-hover:scale-110 transition-transform duration-500">{item.icon}</div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tighter">{item.value}</div>
                <div className="text-lg font-bold text-gray-400">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Salary Slips */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-24 max-w-4xl mx-auto">
            <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/11122-1.webp" alt="תלוש משכורת" className="rounded-2xl border-2 border-white/10 shadow-xl hover:scale-105 transition-transform" />
            <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/22813-1.webp" alt="תלוש משכורת" className="rounded-2xl border-2 border-white/10 shadow-xl hover:scale-105 transition-transform" />
            <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/14213-1.webp" alt="תלוש משכורת" className="rounded-2xl border-2 border-white/10 shadow-xl hover:scale-105 transition-transform" />
            <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/22081-1.webp" alt="תלוש משכורת" className="rounded-2xl border-2 border-white/10 shadow-xl hover:scale-105 transition-transform" />
            <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/28812-1.webp" alt="תלוש משכורת" className="rounded-2xl border-2 border-white/10 shadow-xl hover:scale-105 transition-transform" />
            <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/18790-1.webp" alt="תלוש משכורת" className="rounded-2xl border-2 border-white/10 shadow-xl hover:scale-105 transition-transform" />
          </div>

          {/* Video Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {[
              { id: "1043421478", name: "דין" },
              { id: "1043421460", name: "שי" },
              { id: "1043421439", name: "אלון" }
            ].map((v) => (
              <div key={v.id} className="text-center group">
                <div className="relative bg-gray-900 rounded-[2rem] p-2 border-2 border-white/10 aspect-[9/16] overflow-hidden mb-6 shadow-xl group-hover:border-red-600/30 transition-all">
                  <iframe src={`https://player.vimeo.com/video/${v.id}?title=0&byline=0&portrait=0`} className="absolute inset-0 w-full h-full" />
                </div>
                <p className="text-xl font-bold">סיפור ההצלחה של <span className="text-red-500">{v.name}</span></p>
              </div>
            ))}
          </div>

          {/* WhatsApp Collage B2C */}
          <div className="max-w-4xl mx-auto mb-24 relative">
            <div className="absolute -inset-10 bg-red-600/10 blur-[80px] rounded-full opacity-30"></div>
            <img 
              src="https://alexgorbachov.co.il/wp-content/uploads/2023/05/%D7%A7%D7%95%D7%9C%D7%90%D7%96-%D7%95%D7%95%D7%98%D7%A1%D7%90%D7%A4.png" 
              alt="המלצות בוגרים" 
              className="relative w-full h-auto rounded-[2rem] shadow-xl border border-white/10" 
            />
          </div>

          {/* B2B Testimonials Section */}
          <div className="text-center mb-16 mt-32">
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-6">מה בעלי העסקים אומרים?</h3>
            <p className="text-lg md:text-xl text-gray-400 font-bold max-w-4xl mx-auto leading-relaxed">התוצאות של הבוגרים שלנו מדברות בעד עצמן. הנה מה שיש למעסיקים להגיד:</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
            {["921996875", "921997024", "921996791", "921997034"].map((id, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-[1.5rem] overflow-hidden shadow-xl hover:border-red-600/30 transition-all aspect-[9/16] relative">
                <iframe
                  src={`https://player.vimeo.com/video/${id}?title=0&byline=0&portrait=0`}
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ))}
          </div>

          {/* WhatsApp Collage B2B */}
          <div className="max-w-4xl mx-auto relative mb-16">
            <div className="absolute -inset-10 bg-yellow-500/10 blur-[80px] rounded-full opacity-30"></div>
            <img 
              src="https://alexgorbachov.co.il/wp-content/uploads/2023/11/קולאז-ווטסאפ-לאורך.webp" 
              alt="המלצות בעלי עסקים" 
              className="relative w-full h-auto rounded-[2rem] shadow-xl border border-white/10" 
            />
          </div>

          <div className="flex justify-center mt-20">
            <button 
              onClick={handleCTAClick}
              className="group relative w-full md:w-auto transition-all hover:scale-105 active:scale-95"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 animate-pulse-glow transition duration-1000"></div>
              <div className="relative px-8 py-5 md:px-10 md:py-6 bg-red-600 hover:bg-red-500 text-white text-lg md:text-2xl font-bold rounded-2xl transition-all flex items-center justify-center gap-4 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                <span>אני רוצה לשמוע עוד</span>
                <ArrowRight className="w-6 h-6 md:w-8 md:h-8 group-hover:translate-x-[-10px] transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Section 8: Final CTA - LIGHT SECTION */}
      <section className="py-20 px-4 bg-white text-black text-center relative overflow-hidden">
        <div className="container mx-auto max-w-4xl relative z-10">
          <ScrollReveal>
            <h2 className="text-3xl md:text-6xl font-bold mb-10 bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent leading-tight">אז איך מצטרפים לתוכנית ה״בסט סלר״?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 text-right font-assistant">
              {[
                "משאירים פרטים ועושים שיחת התאמה ללא התחייבות - בשיחה תקבלו את כל הפרטים ותבינו אם מכירות פרימיום מתאים לכם.",
                "מי שמתאים מצטרף לתוכנית הבסט סלר (התוכנית בתשלום), לומדים למכור בצורה הכי טובה שיש, צוברים ניסיון במכירת מוצרי פרימיום",
                "אנחנו מוצאים לכם עבודה כבר במהלך התוכנית עם פוטנציאל שכר גבוהה",
                "ממשיכים להשתפר כל חודש ולהרוויח יותר ויותר כסף, זה לא רק כסף, הביטחון העצמי יעלה, היכולת שלכם להשפיע תעלה ואתם תהיו אנשים יותר טובים מאי פעם."
              ].map((step, idx) => (
                <div key={idx} className="flex gap-4 items-center bg-gray-50 p-6 rounded-2xl border border-gray-200">
                  <span className="text-4xl font-bold text-red-600">{idx + 1}</span>
                  <p className="text-lg md:text-xl font-bold leading-relaxed">{step}</p>
                </div>
              ))}
            </div>

            <button 
              onClick={handleCTAClick}
              className="group relative transition-all hover:scale-105 active:scale-95"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 transition duration-1000"></div>
              <div className="relative px-12 py-6 bg-red-600 hover:bg-red-500 text-white text-xl md:text-3xl font-bold rounded-2xl transition-all flex items-center gap-6 shadow-xl">
                <span>מוכנים להתחיל? לחצו כאן!</span>
                <ArrowRight className="w-10 h-10 md:w-12 md:h-12 group-hover:translate-x-[-10px] transition-transform" />
              </div>
            </button>
            
            <div className="mt-10 flex items-center justify-center gap-3 text-gray-400 font-bold text-lg">
              <div className="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
              <p>בדיקת התאמה ללא עלות וללא התחייבות</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-white/5 bg-black px-[5px] md:px-4 text-center text-gray-500">
        <div className="container mx-auto">
          <img 
            src="/lovable-uploads/LOGO.webp" 
            alt="אלכס גורבצ'וב" 
            className="h-16 mx-auto mb-8 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" 
          />
          <p className="text-xl font-medium italic mb-4 font-assistant">"השיטה שתעשה לך סדר בכיס ובראש"</p>
          <p className="text-lg">© {new Date().getFullYear()} אלכס גורבצ׳וב - כל הזכויות שמורות</p>
        </div>
      </footer>
    </div>
  );
};

export default FBbestseller;
