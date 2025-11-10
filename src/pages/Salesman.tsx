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
    <div className="min-h-screen bg-black text-white">
      {/* Lead Collection Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-gradient-to-br from-gray-900 to-black border-4 border-red-600 text-white p-0 overflow-hidden" dir="rtl">
          <div className="relative p-8">
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-3xl font-black text-center text-red-600 mb-6">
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
                    className="w-full text-xl p-6 bg-gray-800 border-2 border-red-600 text-white placeholder:text-gray-400 rounded-xl"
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
                    className="w-full text-xl p-6 bg-gray-800 border-2 border-red-600 text-white placeholder:text-gray-400 rounded-xl"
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
                    className="w-full text-xl p-6 bg-gray-800 border-2 border-red-600 text-white placeholder:text-gray-400 rounded-xl"
                    required
                    disabled={isSubmitting}
                  />
                </div>
                
                <div className="flex items-start gap-3 bg-gray-800/50 p-4 rounded-xl border-2 border-red-600">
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
                  className="w-full bg-gradient-to-r from-red-600 to-red-800 hover:from-red-500 hover:to-red-700 text-white py-5 rounded-xl text-2xl font-bold transition-all duration-300 shadow-xl disabled:opacity-50"
                >
                  {isSubmitting ? "שולח..." : "שלח פרטים →"}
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
                <div className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  אתה יכול להביא 20,000 ש״ח בחודש הביתה
                </div>
                <div className="text-4xl md:text-5xl lg:text-6xl font-black">
                  מעבודה במכירות.
                </div>
              </h1>
              
              <div className="bg-gradient-to-br from-red-900/30 to-red-950/30 border-4 border-red-600 rounded-3xl p-8 md:p-10 mb-8 shadow-2xl">
                <p className="text-2xl md:text-4xl leading-relaxed">
                  במקום לרדוף אחרי טיפים או שעות נוספות<br />
                  תלמד איך למכור, איך לדבר עם אנשים<br />
                  ואיך להפוך את זה למקצוע שמכניס לך כסף אמיתי.
                </p>
              </div>
              
              <div className="mt-12">
                <button
                  onClick={handleCTAClick}
                  className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-500 hover:via-red-600 hover:to-red-700 text-white px-12 py-8 rounded-2xl text-2xl md:text-3xl font-black transition-all duration-300 shadow-2xl border-4 border-yellow-400 transform hover:scale-105"
                >
                  אלכס, אני רוצה ללמוד למכור את עצמי לעולם
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2 - The Reality */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h2 className="text-3xl md:text-5xl font-black text-center mb-12 leading-tight">
              רוב האנשים בגילך עושים את מה שכולם עושים...
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-8 text-xl md:text-3xl leading-relaxed text-center">
              <p>
                הם יודעים שלפני התואר שלהם<br />
                הם צריכים להכניס קצת כסף<br />
                אז הם הולכים לעבוד בתור<br />
                מלצרים, ברמנים, שליחים או מאבטחים.
              </p>
              
              <p className="text-red-600 font-bold">
                ואני בטוח ששמעת את החבר׳ה שלך לפחות 200 פעם<br />
                מתלוננים על המנהל,<br />
                על זה שהם לא מרוויחים מספיק<br />
                או על כמה קשה להם לצאת מהבית למשמרת
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3 - About Alex */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h2 className="text-3xl md:text-5xl font-black text-center mb-12">
              אם אתה עדיין לא מכיר אותי אז נעים מאוד,<br />
              <span className="text-red-600">אני אלכס גורבצ'וב.</span>
            </h2>
          </ScrollReveal>

          {/* Alex Image */}
          <ScrollReveal delay={150}>
            <div className="flex justify-center mb-12">
              <div className="max-w-md">
                <img 
                  src="/lovable-uploads/Alex-Pic2-1-1.jpg" 
                  alt="אלכס גורבצ'וב" 
                  className="w-full h-auto rounded-3xl shadow-2xl border-4 border-red-600"
                />
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-8 text-xl md:text-2xl leading-relaxed mb-12">
              <p className="text-center">
                אחרי שהכשרתי מעל 10,000 אנשי מכירות ובעלי עסקים<br />
                למכור ולהכניס סכומים של חמש ספרות הביתה כל חודש,<br />
                אני יכול להגיד לך בוודאות (Take it or leave it)<br />
                שזה לא חייב להיות ככה בשבילך,
              </p>
              
              <p className="text-center font-bold text-red-600 text-2xl md:text-3xl">
                בהמשך הדף אני הולך לספר לך על תחום אחד<br />
                שבונה לאנשים קריירה אמיתית בגיל צעיר.
              </p>
              
              <p className="text-center text-3xl md:text-4xl font-black text-yellow-600">
                תחום המכירות.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="bg-gradient-to-br from-red-900/50 to-red-950/50 border-4 border-red-600 rounded-3xl p-8 md:p-12 mb-12">
              <p className="text-2xl md:text-3xl leading-relaxed text-center">
                ואם אתה אחד מהחבר׳ה שכבר מרגיש<br />
                שהוא לא הולך במסלול הרגיל,<br />
                שהוא לא עובד 9-5 במשרד:<br />
                <span className="font-black text-yellow-400">אז זה כבר 98% מתאים לך.</span>
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="space-y-6 text-xl md:text-2xl leading-relaxed text-center">
              <p className="font-bold">
                עבודה במכירות זו לא "עוד עבודה".<br />
                זו הזדמנות ללמוד איך לדבר עם אנשים,<br />
                להבין מה מניע אותם<br />
                ולהרוויח כסף על היכולת שלך להשפיע.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={450}>
            <div className="mt-12 space-y-6">
              <div className="bg-gray-800/50 border-2 border-yellow-600 rounded-2xl p-8">
                <p className="text-xl md:text-2xl font-bold text-center text-yellow-400">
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
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/11122-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-yellow-400" />
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/22813-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-yellow-400" />
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/14213-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-yellow-400" />
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/22081-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-yellow-400" />
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/28812-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-yellow-400" />
              <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/18790-1.webp" alt="תלוש משכורת" className="w-full h-auto rounded-xl shadow-xl border-2 border-yellow-400" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4 - Success Pattern */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900" dir="rtl">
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
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="text-center mb-16">
              <h3 className="text-3xl md:text-5xl font-black mb-8 leading-tight">
                אם יש בך טיפת יזמות,<br />
                אם אתה רואה את עצמך בעתיד מנהל,<br />
                בעל עסק או מוביל אנשים<br />
                <span className="text-red-600">אתה צריך ללמוד מכירות.</span>
              </h3>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="border-4 border-dashed border-yellow-400 rounded-3xl p-8 md:p-12 mb-12 bg-gradient-to-br from-gray-900 via-black to-gray-900 shadow-2xl">
              <p className="text-xl md:text-2xl mb-8 text-center">
                אם קראת עד לכאן ומשהו בזה דיבר אליך,<br />
                אני שמח לספר לך על קורס המכירות
              </p>
              
              <h2 className="text-4xl md:text-6xl font-black mb-8 text-center bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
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
                <div className="bg-gray-800/50 border-2 border-red-600 rounded-2xl p-8">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 text-red-600">
                    ✅ תרגולים חיים בכיתה:
                  </h4>
                  <p className="text-xl md:text-2xl">
                    כדי לדמות שיחות אמיתיות כדי שתצא מהשיעור עם ביטחון לדבר עם כל אדם.
                  </p>
                </div>

                <div className="bg-gray-800/50 border-2 border-red-600 rounded-2xl p-8">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 text-red-600">
                    ✅ ללמוד מאלכס גורבצ׳וב עצמו:
                  </h4>
                  <p className="text-xl md:text-2xl">
                    אחד מאנשי המכירות המובילים בישראל שהכשיר כבר מעל 10,000 אנשי מכירות ובעלי עסקים.
                  </p>
                </div>

                <div className="bg-gray-800/50 border-2 border-red-600 rounded-2xl p-8">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 text-red-600">
                    ✅ כלים פרקטיים:
                  </h4>
                  <p className="text-xl md:text-2xl">
                    להתמודדות עם התנגדויות, להבין את הצורך של האדם שמולך ולהוביל שיחה למכירה בצורה טבעית.
                  </p>
                </div>

                <div className="bg-gray-800/50 border-2 border-red-600 rounded-2xl p-8">
                  <h4 className="text-2xl md:text-3xl font-bold mb-4 text-red-600">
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
                  className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-500 hover:via-red-600 hover:to-red-700 text-white px-12 py-8 rounded-2xl text-2xl md:text-3xl font-black transition-all duration-300 shadow-2xl border-4 border-yellow-400 transform hover:scale-105 animate-pulse"
                >
                  כאן לוחצים כדי להשאיר פרטים
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Student Messages */}
          <ScrollReveal delay={500}>
            <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black border-4 border-yellow-400 rounded-3xl p-8 md:p-12 mt-12 shadow-2xl">
              <h3 className="text-2xl md:text-4xl font-black text-center mb-8 text-yellow-400">
                הודעות אמיתיות מתלמידים
              </h3>
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                <div className="bg-gradient-to-b from-gray-700 to-gray-800 rounded-2xl p-2 shadow-xl border-2 border-red-600">
                  <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/03/5-4.webp" alt="הודעה מתלמיד" className="w-full h-auto rounded-xl" />
                </div>
                <div className="bg-gradient-to-b from-gray-700 to-gray-800 rounded-2xl p-2 shadow-xl border-2 border-red-600">
                  <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/03/22.webp" alt="הודעה מתלמיד" className="w-full h-auto rounded-xl" />
                </div>
                <div className="bg-gradient-to-b from-gray-700 to-gray-800 rounded-2xl p-2 shadow-xl border-2 border-red-600">
                  <img src="https://alexgorbachov.co.il/wp-content/uploads/2024/03/3-3.webp" alt="הודעה מתלמיד" className="w-full h-auto rounded-xl" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 6 - The Vision */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-red-950" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-5xl font-black text-center mb-12 leading-tight">
              הגיע הזמן להתחיל את הדרך שלך לקריירה אמיתית,<br />
              עם הכנסה שמבוססת על הערך שאתה נותן.
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="text-center mb-12">
              <p className="text-2xl md:text-3xl mb-8">
                פעם הבאה שתשב עם החברים בבר<br />
                אתה לא תשוויץ.<br />
                אבל אתה כן תדע שלך יש עבודה שהיא:
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="space-y-6 mb-12">
              <div className="bg-gray-800/50 border-2 border-green-600 rounded-2xl p-8">
                <p className="text-xl md:text-2xl font-bold text-center">
                  ✅ מכניסה לך סכומים שרוב האנשים בגילך רק חולמים עליהם
                </p>
              </div>

              <div className="bg-gray-800/50 border-2 border-green-600 rounded-2xl p-8">
                <p className="text-xl md:text-2xl font-bold text-center">
                  ✅ גורמת לך להרגיש שאתה חלק ממשהו גדול, עם משמעות וכיוון
                </p>
              </div>

              <div className="bg-gray-800/50 border-2 border-green-600 rounded-2xl p-8">
                <p className="text-xl md:text-2xl font-bold text-center">
                  ✅ משדרת לכל מי שמסתכל עליך שאתה כבר במקום אחר בחיים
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
                className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-500 hover:via-red-600 hover:to-red-700 text-white px-12 py-8 rounded-2xl text-2xl md:text-3xl font-black transition-all duration-300 shadow-2xl border-4 border-yellow-400 transform hover:scale-105"
              >
                לחץ כאן והשאר פרטים עכשיו
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 7 - Sales in Life */}
      <section className="py-20 px-4 bg-gradient-to-b from-red-950 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-5xl font-black text-center mb-12">
              אנחנו מוכרים כל הזמן.<br />
              לפעמים רעיון, דעה וגם את עצמנו.
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-8 text-xl md:text-2xl leading-relaxed text-center mb-12">
              <p>
                כשאתה מנסה לשכנע חבר לבוא איתך לסיני,<br />
                כשאת מבקשת העלאה בעבודה,<br />
                כשאתה עומד מול מראיין,<br />
                או מנסה לשכנע מישהו לתת בך הזדמנות<br />
                <span className="font-black text-red-600">אתה מוכר.</span>
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 border-4 border-yellow-700 rounded-3xl p-12 shadow-2xl mb-12">
              <p className="text-2xl md:text-3xl font-black text-black text-center leading-relaxed mb-6">
                ללמוד מכירות זו לא ללמוד מקצוע,<br />
                זה ללמוד תקשורת אנושית ברמה הכי גבוהה שיש.
              </p>
              <p className="text-xl md:text-2xl text-black text-center leading-relaxed">
                זה לשמוע ״לא״ 30 פעם ביום ולהתפתח אישית,<br />
                זו היכולת להבין מה חשוב לצד השני,<br />
                לדבר אליו בגובה העיניים,<br />
                ולגרום לו לרצות לשתף פעולה.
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
                className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-500 hover:via-red-600 hover:to-red-700 text-white px-12 py-8 rounded-2xl text-2xl md:text-3xl font-black transition-all duration-300 shadow-2xl border-4 border-yellow-400 transform hover:scale-105"
              >
                השאר פרטים עכשיו
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 8 - The System */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-5xl font-black text-center mb-12 leading-tight">
              בקורס המכירות של אלכס גורבצ׳וב
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-8 text-xl md:text-2xl leading-relaxed text-center mb-12">
              <p className="font-bold">
                אתה תלמד את השיטה שהכניסה<br />
                כבר אלפי צעירים לשוק העבודה הנחשק ביותר<br />
                תוך כמה שבועות בלבד.
              </p>
              
              <p>
                וזה לא רק מה שתלמד<br />
                זו ההזדמנות שתיפתח לך.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="bg-gradient-to-br from-red-900/50 to-red-950/50 border-4 border-red-600 rounded-3xl p-12 shadow-2xl">
              <p className="text-2xl md:text-3xl font-bold text-center leading-relaxed mb-6">
                כי כבר מהמפגש הראשון<br />
                מוקדי מכירות מובילים בארץ מתחילים לעקוב אחריך.
              </p>
              <p className="text-xl md:text-2xl text-red-400 text-center font-bold">
                יש תלמידים שכבר לפני המפגש השני<br />
                הייתה להם עבודה מובטחת.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-black" dir="rtl">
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
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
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
              <p className="text-2xl md:text-4xl font-black text-center leading-relaxed text-green-400">
                בעבודה במכירות אתה קובע את הקצב ואת השכר.<br />
                כי אתה מרוויח על הערך שאתה נותן<br />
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
                className="bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-500 hover:via-red-600 hover:to-red-700 text-white px-12 py-8 rounded-2xl text-2xl md:text-3xl font-black transition-all duration-300 shadow-2xl border-4 border-yellow-400 transform hover:scale-105"
              >
                לחץ כאן
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default Salesman;
