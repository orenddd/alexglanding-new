import { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

interface FormData {
  name: string;
  email: string;
  phone: string;
  marketingConsent: boolean;
}

const Salesman = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showFooter, setShowFooter] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    marketingConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});

  const WEBHOOK_URL = "https://hook.eu1.make.com/5lsib5gx4dyduwl6ca36lw1qbql8kfff";

  // Extract UTM parameters from URL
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

  // Show footer after scrolling past section 2
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      // Show footer after scrolling approximately 2 screen heights
      setShowFooter(scrollPosition > windowHeight * 2);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Facebook Pixel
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

    (window as any).fbq('init', '831459265935365');
    (window as any).fbq('track', 'PageView');
  }, []);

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

  const handleCTAClick = () => {
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone && formData.marketingConsent) {
      setIsSubmitting(true);
      await sendToWebhook({ 
        page: "salesman",
        name: formData.name, 
        email: formData.email,
        phone: formData.phone,
        marketingConsent: formData.marketingConsent,
        timestamp: new Date().toISOString(),
        ...utmParams
      });
      setIsSubmitting(false);
      
      // Redirect to thank you page
      window.location.href = "/typ-salesman";
    }
  };

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* Sticky Footer CTA */}
      {showFooter && (
        <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-sm border-t-2 border-[#D4AF37] py-4 px-4 z-50 shadow-2xl">
          <div className="container mx-auto max-w-4xl flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xl md:text-2xl font-bold text-white text-center md:text-right">
              🎯 מוכן להתחיל את המסע שלך למכירות?
            </p>
            <button
              onClick={handleCTAClick}
              className="bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#D4AF37] px-8 py-4 rounded-xl text-xl font-black transition-all duration-300 shadow-xl transform hover:scale-105 whitespace-nowrap"
            >
              השאר פרטים עכשיו →
            </button>
          </div>
        </div>
      )}

      {/* Lead Collection Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-gradient-to-br from-gray-900 to-black border-4 border-white text-white p-0 overflow-hidden" dir="rtl">
          <div className="relative p-8">
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-3xl font-black text-center bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent mb-6">
                כמעט שם! 🎯
              </h3>
              <p className="text-xl text-center mb-8">
                השאר פרטים ומישהו מהצוות שלי יחזור אליך
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    type="text"
                    placeholder="השם שלך"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-xl p-6 bg-gray-800 border-2 border-white text-white placeholder:text-gray-400 rounded-xl"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                
                <div>
                  <Input
                    type="email"
                    placeholder="המייל שלך"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-xl p-6 bg-gray-800 border-2 border-white text-white placeholder:text-gray-400 rounded-xl"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                
                <div>
                  <Input
                    type="tel"
                    placeholder="מספר הטלפון שלך"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full text-xl p-6 bg-gray-800 border-2 border-white text-white placeholder:text-gray-400 rounded-xl"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                
                <div className="flex items-start gap-3 bg-gray-800/50 p-4 rounded-xl border-2 border-white">
                  <input
                    type="checkbox"
                    id="marketingConsent"
                    checked={formData.marketingConsent}
                    onChange={(e) => setFormData({ ...formData, marketingConsent: e.target.checked })}
                    className="mt-1 w-5 h-5 text-red-600 border-red-600 rounded focus:ring-red-500"
                    required
                    disabled={isSubmitting}
                  />
                  <label htmlFor="marketingConsent" className="text-base text-white leading-relaxed cursor-pointer">
                    אני מאשר/ת קבלת תכנים שיווקיים ומידע על מוצרים ושירותים חדשים באמצעות דואר אלקטרוני וטלפון
                  </label>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#D4AF37] py-5 rounded-xl text-2xl font-bold transition-all duration-300 shadow-xl disabled:opacity-50"
                >
                  {isSubmitting ? "שולח..." : "← שלח פרטים"}
                </button>
              </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hero Section */}
      <section 
        className="relative py-20 px-4 overflow-hidden" 
        dir="rtl"
        style={{
          backgroundImage: "url('/lovable-uploads/Free_lesson_hero_bg.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70 z-0"></div>
        
        <div className="container mx-auto max-w-6xl relative z-10">
          <ScrollReveal delay={100}>
            <div className="text-center mb-16">
              <h1 className="leading-tight mb-8">
                <div className="text-2xl md:text-3xl lg:text-4xl mb-4">
                  בזמן שכל החברים שלך עובדים במלצרות או שליחויות,
                </div>
                <div className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                  אתה יכול להביא 20,000 ש״ח בחודש הביתה
                </div>
                <div className="text-4xl md:text-5xl lg:text-6xl font-black">
                  מעבודה במכירות.
                </div>
              </h1>
              
              <div className="bg-gradient-to-br from-red-900 to-red-950 border-4 border-red-600 rounded-3xl p-8 md:p-10 mb-8 shadow-2xl">
                <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-white">
                  במקום לרדוף אחרי טיפים או שעות נוספות<br />
                  תלמד איך למכור, איך לדבר עם אנשים<br />
                  <span className="font-black">ואיך להפוך את זה למקצוע שמכניס לך כסף אמיתי.</span>
                </p>
              </div>
              
              <div className="mt-12">
                <button
                  onClick={handleCTAClick}
                  className="bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#D4AF37] px-12 py-8 rounded-2xl text-2xl md:text-3xl font-black transition-all duration-300 shadow-2xl transform hover:scale-105"
                >
                  אלכס, אני רוצה ללמוד למכור את עצמי לעולם
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2 - The Reality */}
      <section className="py-32 px-4 bg-gradient-to-b from-black to-gray-900" dir="rtl">
        <div className="container mx-auto max-w-7xl">
          <ScrollReveal delay={100}>
            <h2 className="text-3xl md:text-5xl font-black text-center mb-16 leading-tight">
              רוב האנשים בגילך עושים את מה שכולם עושים...
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Text Content - Right Side */}
              <div className="space-y-10 text-2xl md:text-3xl lg:text-4xl leading-relaxed text-right">
                <p>
                  הם יודעים שלפני התואר שלהם<br />
                  הם צריכים להכניס קצת כסף<br />
                  <span className="font-bold text-white">אז הם הולכים לעבוד בתור<br />
                  מלצרים, ברמנים, שליחים או מאבטחים.</span>
                </p>
                
                <p>
                  ואני בטוח ששמעת את החבר׳ה שלך לפחות 200 פעם<br />
                  מתלוננים על המנהל,<br />
                  על זה שהם לא מרוויחים מספיק<br />
                  <span className="font-black text-white text-3xl md:text-4xl lg:text-5xl">או על כמה קשה להם לצאת מהבית למשמרת</span>
                </p>
              </div>

              {/* Image - Left Side */}
              <div className="flex justify-center">
                <img 
                  src="https://alexgorbachov.co.il/wp-content/uploads/2025/11/1e828b5c-5d5b-4f4c-b71c-f714c5b030f7.png" 
                  alt="איור" 
                  className="w-full max-w-md h-auto rounded-3xl shadow-2xl"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3 - About Alex */}
      <section className="py-32 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h2 className="text-3xl md:text-5xl font-black text-center mb-12">
              אם אתה עדיין לא מכיר אותי אז נעים מאוד,<br />
              <span className="bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">אני אלכס גורבצ'וב.</span>
            </h2>
          </ScrollReveal>

          {/* Alex Image */}
          <ScrollReveal delay={150}>
            <div className="flex justify-center mb-12">
              <div className="max-w-md">
                <img 
                  src="/lovable-uploads/Alex-Pic2-1-1.jpg" 
                  alt="אלכס גורבצ'וב" 
                  className="w-full h-auto rounded-3xl shadow-2xl border-4 border-white"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-12 text-2xl md:text-3xl lg:text-4xl leading-relaxed mb-16">
              <p className="text-center">
                אחרי שהכשרתי מעל 10,000 אנשי מכירות ובעלי עסקים<br />
                למכור ולהכניס סכומים של חמש ספרות הביתה כל חודש,<br />
                אני יכול להגיד לך בוודאות (Take it or leave it)<br />
                <span className="font-black bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent text-3xl md:text-4xl lg:text-5xl">שזה לא חייב להיות ככה בשבילך,</span>
              </p>
              
              <p className="text-center font-bold text-white text-2xl md:text-3xl lg:text-4xl">
                בהמשך הדף אני הולך לספר לך על תחום אחד<br />
                <span className="font-black text-4xl md:text-5xl lg:text-6xl">שבונה לאנשים קריירה אמיתית בגיל צעיר.</span>
              </p>
              
              <p className="text-center text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                תחום המכירות.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="bg-gradient-to-br from-gray-900/50 to-black/50 border-4 border-white rounded-3xl p-8 md:p-12 mb-16">
              <p className="text-2xl md:text-4xl lg:text-5xl leading-relaxed text-center">
                ואם אתה אחד מהחבר׳ה שכבר מרגיש<br />
                שהוא לא הולך במסלול הרגיל,<br />
                שהוא לא עובד 9-5 במשרד:<br />
                <span className="font-black bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent text-3xl md:text-5xl lg:text-6xl">אז זה כבר 98% מתאים לך.</span>
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="space-y-6 text-2xl md:text-3xl lg:text-4xl leading-relaxed text-center">
              <p>
                עבודה במכירות זו לא "עוד עבודה".<br />
                זו הזדמנות ללמוד איך לדבר עם אנשים,<br />
                להבין מה מניע אותם<br />
                <span className="font-black bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent text-3xl md:text-4xl lg:text-5xl">ולהרוויח כסף על היכולת שלך להשפיע.</span>
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={450}>
            <div className="mt-12 space-y-6">
              <div className="bg-gray-800/50 border-2 border-white rounded-2xl p-8">
                <p className="text-xl md:text-2xl font-bold text-center bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                  והכי חשוב – עבודה בסוף הקורס.
                </p>
                <p className="text-lg md:text-xl text-center mt-4">
                  כבר מהמפגש הראשון מתחילים "לצוד" אותך מוקדי מכירות מובילים בארץ.<br />
                  שתבינו שזה הקורס היחיד בארץ שיש לנו תלמידים שכבר אחרי המפגש השני<br />
                  הייתה להם עבודה מובטחת בסוף הקורס.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Salary Slips Grid */}
          <ScrollReveal delay={500}>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12 max-w-4xl mx-auto">
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/11122-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-[#D4AF37]" />
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/22813-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-[#D4AF37]" />
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/14213-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-[#D4AF37]" />
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/22081-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-[#D4AF37]" />
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/28812-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-[#D4AF37]" />
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/18790-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-[#D4AF37]" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4 - Success Pattern */}
      <section className="py-32 px-4 bg-gradient-to-b from-black to-gray-900" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 border-4 border-yellow-700 rounded-3xl p-12 md:p-16 shadow-2xl mb-12">
              <h3 className="text-3xl md:text-5xl font-black text-black text-center leading-tight mb-8">
                אם תסתכלו על האנשים הכי מצליחים בעולם (בכל תחום)<br />
                אתם תראו ש90% מהם הם אנשי מכירות.
              </h3>
              
              <p className="text-2xl md:text-4xl font-bold text-black text-center">
                כי ברגע שאתה מבין אנשים,<br />
                אתה יודע לגרום לדברים לזוז.
              </p>
            </div>
          </ScrollReveal>

          {/* Famous Salespeople Grid */}
          <ScrollReveal delay={200}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-2xl border-2 border-yellow-400">
                <div className="bg-red-600 text-white text-center py-4 font-black text-xl">
                  גם הוא
                </div>
                <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/03/Untitled-design-37.webp" alt="איש מכירות מצליח" className="w-full h-auto" />
                <div className="bg-red-600 text-white text-center py-4 font-black text-xl">
                  היה איש מכירות
                </div>
              </div>
              <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-2xl border-2 border-yellow-400">
                <div className="bg-red-600 text-white text-center py-4 font-black text-xl">
                  גם הוא
                </div>
                <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/03/Untitled-design-38.webp" alt="איש מכירות מצליח" className="w-full h-auto" />
                <div className="bg-red-600 text-white text-center py-4 font-black text-xl">
                  היה איש מכירות
                </div>
              </div>
              <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-2xl border-2 border-yellow-400">
                <div className="bg-red-600 text-white text-center py-4 font-black text-xl">
                  גם הוא
                </div>
                <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/03/Untitled-design-40.webp" alt="איש מכירות מצליח" className="w-full h-auto" />
                <div className="bg-red-600 text-white text-center py-4 font-black text-xl">
                  היה איש מכירות
                </div>
              </div>
              <div className="relative bg-gradient-to-b from-gray-800 to-gray-900 rounded-xl overflow-hidden shadow-2xl border-2 border-yellow-400">
                <div className="bg-red-600 text-white text-center py-4 font-black text-xl">
                  גם הוא
                </div>
                <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/03/Untitled-design-41.webp" alt="איש מכירות מצליח" className="w-full h-auto" />
                <div className="bg-red-600 text-white text-center py-4 font-black text-xl">
                  היה איש מכירות
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 5 - The Course */}
      <section className="py-32 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
                אם יש בך טיפת יזמות,<br />
                אם אתה רואה את עצמך בעתיד מנהל,<br />
                בעל עסק או מוביל אנשים<br />
                <span className="bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">אתה צריך ללמוד מכירות.</span>
              </h3>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="border-4 border-dashed border-[#D4AF37] rounded-3xl p-8 md:p-12 mb-12 bg-gradient-to-br from-gray-900 via-black to-gray-900 shadow-2xl">
              <p className="text-xl md:text-2xl mb-8 text-center">
                אם קראת עד לכאן ומשהו בזה דיבר אליך,<br />
                אני שמח לספר לך על קורס המכירות
              </p>
              
              <h2 className="text-4xl md:text-6xl font-black mb-8 text-center bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                BEST SELLER
              </h2>
              
              <h3 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                של אלכס גורבצ׳וב
              </h3>
              
              <p className="text-xl md:text-2xl font-bold mb-12 text-center">
                5 מפגשים פרונטליים בהם תלמד שלב־אחרי־שלב איך למכור,<br />
                לשכנע ולסגור עסקאות גם אם אין לך ניסיון קודם.
              </p>

              <div className="space-y-6 mb-12">
                <div className="bg-gray-800/50 border-2 border-white rounded-2xl p-8">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                    ✅ תרגולים חיים בכיתה:
                  </h4>
                  <p className="text-xl md:text-2xl">
                    כדי לדמות שיחות אמיתיות כדי שתצא מהשיעור עם ביטחון לדבר עם כל אדם.
                  </p>
                </div>

                <div className="bg-gray-800/50 border-2 border-white rounded-2xl p-8">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                    ✅ ללמוד מאלכס גורבצ׳וב עצמו:
                  </h4>
                  <p className="text-xl md:text-2xl">
                    אחד מאנשי המכירות המובילים בישראל שהכשיר כבר מעל 10,000 אנשי מכירות ובעלי עסקים.
                  </p>
                </div>

                <div className="bg-gray-800/50 border-2 border-white rounded-2xl p-8">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                    ✅ כלים פרקטיים:
                  </h4>
                  <p className="text-xl md:text-2xl">
                    להתמודדות עם התנגדויות, להבין את הצורך של האדם שמולך ולהוביל שיחה למכירה בצורה טבעית.
                  </p>
                </div>

                <div className="bg-gray-800/50 border-2 border-white rounded-2xl p-8">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                    ✅ גישה לקהילה סגורה:
                  </h4>
                  <p className="text-xl md:text-2xl">
                    מקום שבו ממשיכים להתפתח, לשתף ולצמוח עם תלמידים ובוגרים אחרים.
                  </p>
                </div>
              </div>

              <div className="text-center">
                <p className="text-2xl md:text-3xl font-bold mb-8">
                  אם אתה יודע שאתה הולך להשיג דברים גדולים בחיים<br />
                  תן לעצמך את הכלים להגיע לשם.<br />
                  לחץ עכשיו על הכפתור למטה והשאר פרטים<br />
                  ומישהו מהצוות שלי יחזור אליך כדי להראות לך איך זה עובד.
                </p>
                
                <button
                  onClick={handleCTAClick}
                  className="bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#D4AF37] px-12 py-8 rounded-2xl text-2xl md:text-3xl font-black transition-all duration-300 shadow-2xl transform hover:scale-105 animate-pulse"
                >
                  כאן לוחצים כדי להשאיר פרטים ←
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Student Messages */}
          <ScrollReveal delay={500}>
            <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black border-4 border-[#D4AF37] rounded-3xl p-8 md:p-12 mt-12 shadow-2xl">
              <h3 className="text-2xl md:text-4xl font-black text-center mb-8 bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                הודעות אמיתיות מתלמידים
              </h3>
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-8">
                <div className="bg-gradient-to-b from-gray-700 to-gray-800 rounded-2xl p-2 shadow-xl border-2 border-white">
                  <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/03/5-4.webp" alt="הודעה מתלמיד" className="w-full h-auto rounded-xl" />
                </div>
                <div className="bg-gradient-to-b from-gray-700 to-gray-800 rounded-2xl p-2 shadow-xl border-2 border-red-600">
                  <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/03/22.webp" alt="הודעה מתלמיד" className="w-full h-auto rounded-xl" />
                </div>
                <div className="bg-gradient-to-b from-gray-700 to-gray-800 rounded-2xl p-2 shadow-xl border-2 border-red-600">
                  <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/03/3-3.webp" alt="הודעה מתלמיד" className="w-full h-auto rounded-xl" />
                </div>
              </div>
              
              {/* WhatsApp Collage */}
              <div className="flex justify-center mt-8">
                <img 
                  src="https://alexgorbachov.co.il/wp-content/uploads/2023/05/%D7%A7%D7%95%D7%9C%D7%90%D7%96-%D7%95%D7%95%D7%98%D7%A1%D7%90%D7%A4.png"
                  alt="קולאז' המלצות WhatsApp"
                  className="max-w-full h-auto rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 6 - The Vision */}
      <section className="py-32 px-4 bg-gradient-to-b from-black to-red-950" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-5xl font-black text-center mb-12 leading-tight">
              הגיע הזמן להתחיל את הדרך שלך לקריירה אמיתית,<br />
              עם הכנסה שמבוססת על הערך שאתה נותן.
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="text-center mb-12">
              <p className="text-2xl md:text-4xl lg:text-5xl mb-8">
                פעם הבאה שתשב עם החברים בבר<br />
                אתה לא תשוויץ.<br />
                <span className="font-black bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">אבל אתה כן תדע שלך יש עבודה שהיא:</span>
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="space-y-6 mb-12">
              <div className="bg-gray-800/50 border-2 border-green-600 rounded-2xl p-8">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-center">
                  ✅ <span className="font-black text-green-400">מכניסה לך סכומים שרוב האנשים בגילך רק חולמים עליהם</span>
                </p>
              </div>

              <div className="bg-gray-800/50 border-2 border-green-600 rounded-2xl p-8">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-center">
                  ✅ <span className="font-black text-green-400">גורמת לך להרגיש שאתה חלק ממשהו גדול, עם משמעות וכיוון</span>
                </p>
              </div>

              <div className="bg-gray-800/50 border-2 border-green-600 rounded-2xl p-8">
                <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-center">
                  ✅ <span className="font-black text-green-400">משדרת לכל מי שמסתכל עליך שאתה כבר במקום אחר בחיים</span>
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-black text-red-600 mb-8">
                שים לב - מספר המקומות מוגבל!
              </p>
              
              <button
                onClick={handleCTAClick}
                className="bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#D4AF37] px-12 py-8 rounded-2xl text-2xl md:text-3xl font-black transition-all duration-300 shadow-2xl transform hover:scale-105"
              >
                לחץ כאן והשאר פרטים עכשיו ←
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 7 - Sales in Life */}
      <section className="py-32 px-4 bg-gradient-to-b from-red-950 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-5xl font-black text-center mb-12">
              אנחנו מוכרים כל הזמן.<br />
              לפעמים רעיון, דעה וגם את עצמנו.
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-8 text-2xl md:text-3xl lg:text-4xl leading-relaxed text-center mb-12">
              <p>
                כשאתה מנסה לשכנע חבר לבוא איתך לסיני,<br />
                כשאת מבקשת העלאה בעבודה,<br />
                כשאתה עומד מול מראיין,<br />
                או מנסה לשכנע מישהו לתת בך הזדמנות<br />
                <span className="font-black text-red-600 text-3xl md:text-4xl lg:text-5xl">אתה מוכר.</span>
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 border-4 border-yellow-700 rounded-3xl p-12 shadow-2xl mb-12">
              <p className="text-3xl md:text-4xl lg:text-5xl font-black text-black text-center leading-relaxed mb-6">
                ללמוד מכירות זו לא ללמוד מקצוע,<br />
                <span className="text-4xl md:text-5xl lg:text-6xl">זה ללמוד תקשורת אנושית ברמה הכי גבוהה שיש.</span>
              </p>
              <p className="text-2xl md:text-3xl lg:text-4xl text-black text-center leading-relaxed">
                זה לשמוע ״לא״ 30 פעם ביום ולהתפתח אישית,<br />
                זו היכולת להבין מה חשוב לצד השני,<br />
                לדבר אליו בגובה העיניים,<br />
                <span className="font-black">ולגרום לו לרצות לשתף פעולה.</span>
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="text-center mb-12">
              <p className="text-2xl md:text-3xl font-bold mb-8">
                לחץ על הכפתור למטה<br />
                ותגלה איך תוך כמה שבועות אתה יכול לעבור<br />
                מעבודה זמנית למקצוע אמיתי<br />
                שמכניס לך כסף, ביטחון וכלים לעתיד.
              </p>
              
              <button
                onClick={handleCTAClick}
                className="bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#D4AF37] px-12 py-8 rounded-2xl text-2xl md:text-3xl font-black transition-all duration-300 shadow-2xl transform hover:scale-105"
              >
                השאר פרטים עכשיו ←
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* New Section About Alex - From AlexFreeBook */}
      <section 
        className="relative py-32 px-4 bg-black"
        dir="rtl"
      >
        <div 
          className="container mx-auto max-w-6xl bg-cover bg-center bg-no-repeat rounded-3xl border-4 border-white/30 p-8 md:p-12"
          style={{ 
            backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('https://alexgorbachov.co.il/wp-content/uploads/2023/11/WhatsApp-Image-2023-11-22-at-17.44.52.webp')"
          }}
        >
          {/* Logo */}
          <ScrollReveal delay={100}>
            <div className="text-center mb-12">
              <div className="flex justify-center mb-8">
                <img 
                  src="/lovable-uploads/LOGO.webp" 
                  alt="אלכס גורבצ'וב לוגו" 
                  className="h-20 md:h-24"
                />
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                תגיד, שאלת את עצמך פעם:
              </h3>
              <p className="text-4xl md:text-5xl font-black text-red-600 leading-tight">
                למה הרבה אנשים מוכשרים לא מצליחים להגיע לאן
                <br />
                שהם באמת יכולים להגיע?
              </p>
            </div>
          </ScrollReveal>

          {/* Main Content */}
          <ScrollReveal delay={200}>
            <div className="mb-8">
              <p className="text-2xl md:text-3xl text-white font-bold mb-8 leading-relaxed">
                "אני רואה את זה כל יום.<br />
                שני סוגים של אנשים שתקועים במקום שהם לא אמורים להיות בו:
              </p>

              <div className="mb-8">
                <h4 className="text-3xl md:text-4xl font-black text-red-600 mb-6">מצד אחד:</h4>
                <ul className="space-y-4 text-xl md:text-2xl text-white mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 text-2xl">•</span>
                    <span>בעלי עסקים ואנשי מכירות שיודעים שהם מעולים במה שהם עושים, אבל לא מצליחים לייצר כסף.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 text-2xl">•</span>
                    <span>מומחים בתחומם שנאבקים להסביר את הערך שלהם ומתפשרים על מחירים נמוכים או הנחות מוגזמות.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 text-2xl">•</span>
                    <span>אנשי מקצוע שרוצים לפרוץ קדימה אבל תקועים בעסקאות קטנות.</span>
                  </li>
                </ul>

                <h4 className="text-3xl md:text-4xl font-black text-red-600 mb-6">ומצד שני:</h4>
                <ul className="space-y-4 text-xl md:text-2xl text-white">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 text-2xl">•</span>
                    <span>אנשים צעירים עם פוטנציאל אדיר, שפשוט לא יודעים איך להתחיל</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 text-2xl">•</span>
                    <span>שכירים שחולמים על עצמאות אבל חוששים לעשות את הצעד</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 text-2xl">•</span>
                    <span>אנשים שיודעים שיש בהם יותר, אבל לא בטוחים איך לממש את זה</span>
                  </li>
                </ul>
              </div>

              {/* Frustration Section */}
              <div className="border-t-2 border-red-600 pt-8">
                <p className="text-2xl md:text-3xl text-white font-bold mb-4">
                  והתסכול? הוא תמיד אותו תסכול:
                </p>
                <p className="text-xl md:text-2xl text-white leading-relaxed mb-2">
                  אתה יודע שיש בך יותר.
                </p>
                <p className="text-xl md:text-2xl text-white leading-relaxed mb-2">
                  אתה רואה אחרים מצליחים.
                </p>
                <p className="text-xl md:text-2xl text-white leading-relaxed mb-2">
                  אתה מרגיש שאתה יכול להגיע רחוק – אבל משהו תוקע אותך.
                </p>
                <p className="text-xl md:text-2xl text-red-600 font-bold leading-relaxed">
                  ואתה לא באמת יודע מה זה…
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Why Section */}
          <ScrollReveal delay={300}>
            <div className="bg-black/70 rounded-3xl p-8 md:p-12 border-2 border-red-600">
              <h3 className="text-4xl md:text-5xl font-black text-white mb-6 text-center">
                למה זה קורה?
              </h3>
              <p className="text-2xl md:text-3xl text-white font-bold leading-relaxed mb-6">
                כי אף אחד לא לימד אותנו את הדבר החשוב ביותר להצלחה:
              </p>
              <ul className="space-y-4 text-xl md:text-2xl text-white">
                <li className="flex items-start gap-3">
                  <span className="text-yellow-400 text-2xl">✓</span>
                  <span>איך לתקשר, לשכנע ולהשפיע.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-yellow-400 text-2xl">✓</span>
                  <span>איך להבין באמת איך אנשים חושבים ומחליטים.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-yellow-400 text-2xl">✓</span>
                  <span>איך לקחת את הכישרון שלנו ולהפוך אותו להצלחה אמיתית.</span>
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section - The Painful Truth & Vision */}
      <section className="py-32 px-4 bg-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          
          {/* Centered Top Section */}
          <ScrollReveal delay={100}>
            <div className="mb-12 text-center max-w-3xl mx-auto">
              <h3 className="text-3xl md:text-4xl font-bold text-red-600 mb-6">
                והאמת הכואבת?
              </h3>
              <div className="space-y-4 text-xl md:text-2xl text-white leading-relaxed">
                <p>זה לא משנה כמה אתה מוכשר.</p>
                <p>זה לא משנה כמה ידע יש לך.</p>
                <p>אם אתה לא יודע איך לתקשר את הערך שלך – אתה תישאר תקוע במקום.</p>
                <p className="text-red-600 font-bold">אבל יש דרך אחרת…</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <div className="mb-12 text-center max-w-3xl mx-auto">
              <p className="text-2xl md:text-3xl font-bold text-white mb-8 leading-relaxed">
                תאר לעצמך איך החיים שלך יראו כשאתה באמת תשלוט בתקשורת ובהשפעה ושכנוע...
              </p>
              
              <div className="space-y-4 text-xl md:text-2xl text-white leading-relaxed mb-8">
                <p>אתה מתעורר בבוקר עם ביטחון מוחלט ביכולות שלך</p>
                <p>כל שיחה היא הזדמנות – כי אתה יודע בדיוק איך להעביר את המסר שלך</p>
                <p>אתה רואה הזדמנויות עסקיות בכל מקום – ויודע איך לייצר מהם אשכרה כסף בכיס!</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Centered Bottom Section */}
          <ScrollReveal delay={300}>
            <div className="mb-12 text-center max-w-3xl mx-auto">
              <div className="space-y-4 text-xl md:text-2xl text-white leading-relaxed mb-6">
                <p>כי כשאתה באמת מבין איך אנשים חושבים ומחליטים…</p>
                <p>כשאתה יודע איך לגעת ברגש הנכון ולהוביל לפעולה…</p>
                <p>כשיש לך שיטה מדויקת שעובדת בכל מצב…</p>
              </div>
              <p className="text-3xl md:text-4xl font-black text-red-600 mb-8">
                המשחק משתנה לגמרי.
              </p>
              <div className="space-y-4 text-xl md:text-2xl text-white leading-relaxed">
                <p>זה לא רק מכירות – זה לקחת שליטה ואחריות על החיים שלך.</p>
                <p>זה על להפסיק לחכות שמישהו ייתן לך הזדמנות.</p>
                <p>וזה להפוך את החלומות שלך למציאות – בדרך שלך.</p>
              </div>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* Large Final Message Section with Alex Background */}
      <section 
        className="relative py-32 px-4 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.85)), url('https://alexgorbachov.co.il/wp-content/uploads/2025/01/Alex-Pic2-1-1.jpg')"
        }}
        dir="rtl"
      >
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal delay={100}>
            <div className="text-center py-16">
              <p className="text-3xl md:text-7xl font-black text-white leading-tight mb-12">
                כי בינינו <span className="text-red-600">זה החיים שלך והעתיד שלך</span>
              </p>
              <p className="text-2xl md:text-5xl text-white font-bold leading-tight mb-10">
                ואם אתה לא תדאג היום לחיים שלך
              </p>
              <p className="text-3xl md:text-7xl font-black text-red-600 leading-tight">
                אף אחד לא יעשה את זה במקומך
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 8 - The System */}
      <section className="py-32 px-4 bg-gradient-to-b from-black to-gray-900" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-5xl font-black text-center mb-12 leading-tight">
              בקורס המכירות של אלכס גורבצ׳וב
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-8 text-2xl md:text-3xl lg:text-4xl leading-relaxed text-center mb-12">
              <p>
                אתה תלמד את השיטה שהכניסה<br />
                כבר אלפי צעירים לשוק העבודה הנחשק ביותר<br />
                <span className="font-black bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">תוך כמה שבועות בלבד.</span>
              </p>
              
              <p>
                וזה לא רק מה שתלמד<br />
                <span className="font-black text-red-600 text-3xl md:text-4xl lg:text-5xl">זו ההזדמנות שתיפתח לך.</span>
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="bg-gradient-to-br from-red-900/50 to-red-950/50 border-4 border-red-600 rounded-3xl p-12 shadow-2xl">
              <p className="text-2xl md:text-4xl lg:text-5xl font-bold text-center leading-relaxed mb-6">
                כי כבר מהמפגש הראשון<br />
                <span className="font-black bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">מוקדי מכירות מובילים בארץ מתחילים לעקוב אחריך.</span>
              </p>
              <p className="text-2xl md:text-3xl lg:text-4xl text-red-400 text-center font-bold">
                יש תלמידים שכבר לפני המפגש השני<br />
                <span className="font-black">הייתה להם עבודה מובטחת.</span>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 px-4 bg-black" dir="rtl">
        <div className="container mx-auto max-w-4xl">
          {/* Video Interview with Alex */}
          <ScrollReveal delay={100}>
            <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border-4 border-red-600 p-4 mb-12">
              <div style={{ padding: "56.25% 0 0 0", position: "relative" }}>
                <iframe
                  src="https://player.vimeo.com/video/864397454?title=0&byline=0&portrait=0"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%"
                  }}
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </ScrollReveal>

          {/* Logo */}
          <ScrollReveal delay={200}>
            <div className="text-center mb-12">
              <img 
                src="https://lp.alexgorbachov.co.il/wp-content/uploads/2023/11/%D7%9C%D7%95%D7%92%D7%95-%D7%90%D7%95%D7%A7%D7%98%D7%95%D7%91%D7%A8-%D7%90%D7%95%D7%A8%D7%9A-small-.webp"
                alt="לוגו אלכס גורבצ'וב"
                className="h-32 md:h-40 mx-auto"
              />
            </div>
          </ScrollReveal>

          {/* Testimonial Video */}
          <ScrollReveal delay={300}>
            <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border-4 border-red-600 p-4">
              <div style={{ padding: "56.25% 0 0 0", position: "relative" }}>
                <iframe
                  src="https://player.vimeo.com/video/921965863?title=0&byline=0&portrait=0"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%"
                  }}
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 9 - The Freedom */}
      <section className="py-32 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="space-y-8 mb-12">
              <div className="bg-gray-800/50 border-2 border-red-600 rounded-2xl p-8 text-center">
                <h4 className="text-2xl md:text-3xl font-black mb-4 text-red-600">
                  ❌ אתה לא צריך לעבוד בעבודות זמניות.
                </h4>
              </div>

              <div className="bg-gray-800/50 border-2 border-red-600 rounded-2xl p-8 text-center">
                <h4 className="text-2xl md:text-3xl font-black mb-4 text-red-600">
                  ❌ לא צריך לקוות לטיפ בסוף המשמרת.
                </h4>
              </div>

              <div className="bg-gray-800/50 border-2 border-red-600 rounded-2xl p-8 text-center">
                <h4 className="text-2xl md:text-3xl font-black mb-4 text-red-600">
                  ❌ ולא צריך לחכות לסוף השבוע כדי ״לנשום״
                </h4>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="bg-gradient-to-br from-green-900/50 to-green-950/50 border-4 border-green-600 rounded-3xl p-12 shadow-2xl mb-12">
              <p className="text-3xl md:text-4xl lg:text-5xl font-black text-center leading-relaxed text-green-400">
                בעבודה במכירות אתה קובע את הקצב ואת השכר.<br />
                <span className="text-4xl md:text-5xl lg:text-6xl">כי אתה מרוויח על הערך שאתה נותן</span><br />
                ולא על כמה שעות עמדת על הרגליים.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="text-center">
              <h3 className="text-3xl md:text-5xl font-black mb-8">
                הגיע הזמן להתחיל לשנות את החיים 👇
              </h3>
              
              <button
                onClick={handleCTAClick}
                className="bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#D4AF37] px-12 py-8 rounded-2xl text-2xl md:text-3xl font-black transition-all duration-300 shadow-2xl transform hover:scale-105"
              >
                לחץ כאן ←
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Salesman;
