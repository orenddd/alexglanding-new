import React, { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { useIsMobile } from "@/hooks/use-mobile";
import LazyBunnyVideo from "@/components/LazyBunnyVideo";
import MultiStepForm from "@/components/MultiStepForm";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CheckCircle2, XCircle, Gift, ArrowRight, MessageSquare, PhoneCall, Star, Users, TrendingUp } from "lucide-react";

const BestSeller = () => {
  const isMobile = useIsMobile();
  const [showForm, setShowForm] = useState(false);
  const [userData, setUserData] = useState<Record<string, string>>({});

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const data: Record<string, string> = {};
    for (const [key, value] of searchParams.entries()) {
      data[key] = value;
    }
    setUserData(data);
  }, []);

  const handleCTAClick = () => {
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-assistant selection:bg-red-600/30 overflow-x-hidden" dir="rtl">
      {/* Decorative background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-yellow-900/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-40 md:pb-48 px-[5px] md:px-4 overflow-hidden border-b border-white/5 bg-[#050505]">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://alexgorbachov.co.il/wp-content/uploads/2025/11/0001-8355789399454143388.webp" 
            alt="background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/80"></div>
        </div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
            {/* Text Content */}
            <div className="flex-1 text-center md:text-right">
              <ScrollReveal>
                <div className="inline-block bg-red-600 text-white px-6 py-2 rounded-full text-base font-black mb-8 animate-pulse shadow-[0_0_20px_rgba(220,38,38,0.5)]">
                  חדש: מחזור 2026 יוצא לדרך
                </div>
                <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tight text-white">
                  קורס המכירות <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">המוביל בישראל</span>
                </h1>
                <p className="text-2xl md:text-4xl font-medium text-gray-300 max-w-3xl mx-auto md:mx-0 leading-relaxed mb-12">
                  למדו לסגור עסקאות בשיחה אחת <br />
                  בלי פולואפ, בלי רדיפה ובלי תלות באיכות הלידים
                </p>
                
                <button 
                  onClick={handleCTAClick}
                  className="group relative w-full md:w-auto transition-all hover:scale-105 active:scale-95"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 animate-pulse-glow transition duration-1000"></div>
                  <div className="relative px-8 py-6 md:px-12 md:py-7 bg-red-600 hover:bg-red-500 text-white text-xl md:text-2xl lg:text-3xl font-black rounded-2xl transition-all flex items-center justify-center gap-4">
                    <span>בדיקת התאמה ללא התחייבות</span>
                    <ArrowRight className="w-8 h-8 md:w-10 md:h-10 group-hover:translate-x-[-10px] transition-transform" />
                  </div>
                </button>
              </ScrollReveal>
            </div>

            {/* Alex Image */}
            <div className="flex-1 relative mt-12 md:mt-0">
              <ScrollReveal delay={200}>
                <div className="relative w-full max-w-[450px] mx-auto">
                  {/* Decorative Glow behind Alex */}
                  <div className="absolute inset-0 bg-gradient-to-t from-red-600/40 via-yellow-500/20 to-transparent blur-[100px] rounded-full transform scale-110"></div>
                  <img 
                    src="https://alexgorbachov.co.il/wp-content/uploads/2025/10/httpsalexgorbachov.co_.ilwp-contentuploads202501Alex-Pic1.jpg-1-1.png" 
                    alt="אלכס גורבצ'וב" 
                    className="relative z-10 w-full h-auto drop-shadow-[0_20px_50px_rgba(220,38,38,0.4)]"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Reality Check - DARK BG WITH WHITE CONTAINER */}
      <section className="pt-8 pb-8 md:pt-48 md:pb-12 px-[5px] md:px-4 relative bg-[#080808] text-black overflow-hidden">
        {/* Texture overlay for the dark section */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>
        
        <div className="container mx-auto max-w-4xl relative z-10">
          <ScrollReveal>
            <div className="bg-white px-[5px] py-10 md:p-20 shadow-[0_20px_80px_rgba(0,0,0,0.5)] rounded-[2.5rem] md:rounded-[3rem] border-4 border-red-600/10 relative overflow-hidden">
              {/* Decorative side accent */}
              <div className="absolute top-0 right-0 w-2 md:w-3 h-full bg-red-600"></div>
              
              <div className="space-y-8 md:space-y-12 text-xl md:text-3xl leading-relaxed text-gray-900 text-right font-assistant">
                <p>
                  היום <span className="font-black border-b-4 border-red-600/20">כולם נהיו מנטורים</span>. זורקים לאוויר מילים מפוצצות כמו "ראפור", "שיקוף", "נטרול התנגדויות" ו"פולואפ".
                </p>
                
                <div className="bg-gray-50 border-r-8 border-red-600 p-6 md:p-12 rounded-2xl">
                  <p className="text-black font-black text-2xl md:text-4xl leading-tight">
                    על הנייר? זה נשמע נהדר. <br />
                    כולם למדו את התיאוריה, כולם שיננו את הסיסמאות וכולם בטוחים שהם יודעים למכור.
                  </p>
                </div>
                
                <p>
                  אבל יש <span className="font-black text-red-600">הבדל תהומי</span> בין לדעת את התיאוריה, לבין להחזיק בשיטה שעובדת בשטח.
                </p>
                
                <div className="h-px w-full bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
                
                <p>
                  רוב האנשים בשוק פשוט מדקלמים. הם לומדים משפטי מחץ וחושבים שאם הם יגידו את המילים הנכונות בסדר הנכון, הלקוח ישלוף אשראי.
                </p>
                
                <p>
                  וכשזה לא קורה? הם משכנעים את עצמם שזה בסדר <span className="underline decoration-red-600 decoration-4 underline-offset-8 font-bold">לרדוף אחרי הלקוח</span> שבועיים וקוראים לזה פולואפ, כשבתכלס.. זו פשוט ההוכחה שהם לא הצליחו לייצר ביטחון בשיחה הראשונה.
                </p>
                
                <div className="bg-black text-white p-8 md:p-12 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl relative">
                  <div className="absolute -top-4 -right-2 md:-right-4 bg-red-600 text-white px-4 md:px-6 py-2 rounded-full font-black text-xs md:text-sm uppercase tracking-widest">חשוב</div>
                  <p className="font-black text-2xl md:text-5xl leading-tight italic">
                    זה בדיוק המלכוד. <br />
                    יש היום הצפה של ידע, אבל <span className="text-red-500 underline underline-offset-4">אפס פרקטיקה</span>.
                  </p>
                </div>
                
                <p>
                  אנשים אוספים טיפים וטריקים במקום לבנות סיסטם יציב. הם יודעים על מכירות, הם לא יודעים למכור.
                </p>
                
                <p className="text-3xl md:text-4xl font-black">
                  וכשאין לך שיטה אמיתית שמבוססת על הפסיכולוגיה של הלקוח... <br />
                  <span className="text-red-600">אתה תמיד תישאר ברמת ה"ליד", ולא תעבור לרמת ה"לקוח".</span>
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3: The Method - DARK SECTION */}
      <section className="pt-8 pb-16 md:pt-12 md:pb-48 px-[5px] md:px-4 relative bg-[#0a0a0a] overflow-hidden">
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-24">
            <ScrollReveal>
              <p className="text-2xl md:text-4xl text-white font-black mb-8 leading-relaxed">
                הגיע הזמן להפסיק לנסות "לשכנע", <br />
                ולהתחיל להוביל.
              </p>
              <div className="w-24 h-1 bg-red-600 mx-auto mb-8"></div>
              <span className="text-xl md:text-2xl text-white block mb-4">הכירו את שיטת</span>
              <h2 className="text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-200 uppercase tracking-tighter">BEST SELLER</h2>
            </ScrollReveal>
          </div>

          <div className="mt-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
              <div className="order-1 lg:order-2">
                <ScrollReveal delay={200}>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-red-600/20 to-transparent blur-[80px] rounded-full scale-90"></div>
                    <img 
                      src="https://alexgorbachov.co.il/wp-content/uploads/2025/01/Alex-Pic2-1-1.jpg" 
                      alt="אלכס גורבצ'וב" 
                      className="relative z-10 w-full max-w-[500px] mx-auto drop-shadow-2xl rounded-[3rem] grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                    />
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-yellow-500/10 blur-3xl rounded-full"></div>
                    <div className="absolute -top-10 -left-10 w-32 h-32 bg-red-600/10 blur-3xl rounded-full"></div>
                  </div>
                </ScrollReveal>
              </div>

              <div className="order-2 lg:order-1">
                <ScrollReveal delay={100}>
                  <div className="space-y-12 text-3xl md:text-5xl leading-tight text-white text-right font-assistant">
                    <p className="font-black">
                      השיטה שלנו בנויה על <br className="hidden md:block" />
                      עיקרון אחד פשוט: 
                    </p>
                    <p>
                      אנחנו לא ״דוחפים״ את המוצר ללקוח, <br className="hidden md:block" />
                      אנחנו <span className="text-white underline decoration-red-600 underline-offset-8">מאבחנים אותו</span>, וגורמים לו להבין בעצמו שהוא חייב את הפתרון.
                    </p>
                    <p className="text-yellow-500 font-black">
                      ואם לא? הכל בסדר.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            <div className="max-w-4xl mx-auto text-center space-y-16 md:space-y-24">
              <ScrollReveal delay={100}>
                <div className="bg-white/5 border border-white/10 px-[5px] py-10 md:p-16 rounded-[2rem] md:rounded-[3rem] relative shadow-xl">
                  <p className="text-white text-lg md:text-3xl font-medium italic leading-relaxed">
                    "במקום ללמד אתכם להיות תוכים שמדקלמים תסריטים, <br className="hidden md:block" />
                    שיטת ה-BEST SELLER של אלכס גורבצ׳וב מלמדת אתכם את <br className="hidden md:block" />
                    שפת המכירות החדשה. <br className="hidden md:block" />
                    שפה שמשתמשת בפסיכולוגיה אנושית כדי לייצר חיבור אמיתי, כנה, <br className="hidden md:block" />
                    כמו שיחה בין חברים."
                  </p>
                </div>
              </ScrollReveal>

              <div className="space-y-12 md:space-y-20 text-base md:text-2xl text-white leading-relaxed font-assistant">
                <ScrollReveal delay={100}>
                  <p>
                    אנחנו לא מנסים "לדחוף" מוצר. <br />
                    אנחנו לומדים לאבחן את הצורך האמיתי של האדם שמולנו, <br />
                    <span className="text-red-500 font-bold">לפרק את הפחדים שלו</span> עוד לפני שהם הופכים להתנגדויות <br />
                    ולהוביל אותו למצב שבו הוא זה שמוכר לעצמו את הפתרון.
                  </p>
                </ScrollReveal>

                <div className="pt-12 md:pt-20 border-t border-white/5 space-y-12 md:space-y-20">
                  <ScrollReveal delay={100}>
                    <p>
                      תחשבו על זה רגע כמו דייט: <br />
                      כשאתם יוצאים לדייט, אתם יודעים בסוף הערב אם יש שם פוטנציאל או לא. <br />
                      אתם מרגישים אם זה "זה".
                    </p>
                  </ScrollReveal>
                  
                  <ScrollReveal delay={100}>
                    <p>
                      אם הצד השני אומר לכם בסוף הדייט "אני צריך לחשוב על זה"... <br />
                      אתם יכולים כבר להבין לבד שזה כנראה לא יקרה.
                    </p>
                  </ScrollReveal>
                </div>
              </div>
              
              <ScrollReveal delay={100}>
                <p className="text-white font-black text-xl md:text-4xl leading-tight bg-gradient-to-b from-red-600/20 to-red-600/5 px-[5px] py-10 md:p-12 rounded-[2rem] md:rounded-[3rem] border border-red-600/30 shadow-2xl">
                  אז למה בעסקים אתם משקרים לעצמכם <br />
                  וקוראים לזה פולואפ?
                </p>
              </ScrollReveal>

              <div className="pt-12 md:pt-20 space-y-12 md:space-y-16">
                <ScrollReveal delay={100}>
                  <p className="text-lg md:text-3xl text-white leading-relaxed font-assistant">
                    בשיטה הזו, אנחנו מגיעים לבהירות מוחלקת בשיחה עצמה. <br />
                    <span className="text-white font-black text-xl md:text-4xl mt-6 md:mt-8 block">
                      או שיש התאמה ויוצאים לדרך, <br />
                      או שנפרדים כידידים.
                    </span>
                  </p>
                </ScrollReveal>
                
                <ScrollReveal delay={100}>
                  <div className="inline-block bg-gradient-to-r from-red-600 to-red-800 px-[5px] py-10 md:p-14 rounded-[2rem] md:rounded-[3rem] shadow-2xl mt-8 md:mt-12">
                    <p className="text-white font-black text-xl md:text-4xl leading-tight">
                      הגיע הזמן למחוק את הצורך בפולואפ <br />
                      כדי שהזמן שלכם יתפנה לעשות כסף.
                    </p>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Workshop Details - LIGHT SECTION */}
      <section className="py-16 md:py-48 px-[5px] md:px-4 relative overflow-hidden bg-gray-50 text-black">
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center mb-24">
            <ScrollReveal>
              <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight text-black max-w-4xl mx-auto">
                אז איך תכלס לומדים את השיטה <br className="hidden md:block" />
                והופכים למכונת סגירות
              </h2>
              <div className="bg-red-600 text-white px-8 py-4 md:px-12 md:py-6 rounded-2xl inline-block shadow-xl mb-12">
                <p className="text-xl md:text-3xl font-black leading-relaxed">
                  כדי שתוכלו להתחיל להתעסק באמת בעסק שלכם ולא בלרדוף אחרי לידים?
                </p>
              </div>
              
              <div className="space-y-4">
                <span className="text-xl md:text-2xl font-black text-black block max-w-2xl mx-auto leading-relaxed">
                  אחרי מעל 23 מחזורים של בעלי עסקים שהיום מוכרים פי 3, אני גאה להזמין אתכם לסדנת
                </span>
                <div className="bg-gradient-to-r from-yellow-500 to-yellow-200 p-1.5 rounded-[2rem] inline-block shadow-2xl">
                  <div className="bg-white px-16 py-8 rounded-[calc(2rem-6px)]">
                    <h3 className="text-5xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-yellow-400">BEST SELLER</h3>
                    <p className="text-2xl md:text-4xl font-black text-black pt-4">של אלכס גורבצ׳וב</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="max-w-3xl mx-auto space-y-10 mb-20">
            <ScrollReveal delay={100}>
              <div className="bg-white border border-gray-200 p-[15px] md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-xl hover:shadow-2xl transition-all flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-red-600 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg shadow-red-600/30">
                  <Users className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-black mb-3 md:mb-4 text-black">4 מפגשים פרונטליים</h4>
                  <p className="text-gray-600 text-lg md:text-xl leading-relaxed">סדנה של 16 שעות לימוד מרוכזות באנרגיה גבוהה. יוצאים מהמסכים, מגיעים לכיתה, יוצרים קשרים ומרגישים את הדינמיקה האנושית.</p>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <div className="bg-white border border-gray-200 p-[15px] md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-xl hover:shadow-2xl transition-all flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-red-600 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg shadow-red-600/30">
                  <MessageSquare className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-black mb-3 md:mb-4 text-black">סימולציות חיות</h4>
                  <p className="text-gray-600 text-lg md:text-xl leading-relaxed">בכל מפגש אתם מתרגלים את השיטה מול המשתתפים ומול הצוות. אתם תטעו בכיתה, כדי שברגע האמת מול הלקוח - זה יהיה מושלם.</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="bg-white border border-gray-200 p-[15px] md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-xl hover:shadow-2xl transition-all flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-red-600 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg shadow-red-600/30">
                  <Star className="w-8 h-8 md:w-10 md:h-10 text-white" />
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-black mb-3 md:mb-4 text-black">אימון אישי 1:1</h4>
                  <p className="text-gray-600 text-lg md:text-xl leading-relaxed">לכל משתתף כדי לקבל דיוק אישי על הסגנון, החסמים ונקודות התורפה שלו. אנחנו מוודאים שהשיטה יושבת עליכם כמו כפפה.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={100}>
            <div className="text-center bg-[#0a0a0a] border-2 border-red-600/20 p-8 md:p-20 rounded-[3rem] md:rounded-[4rem] shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3C/g%3E%3C/svg%3E")` }}></div>
              <p className="text-xl md:text-3xl font-bold mb-12 leading-relaxed text-white relative z-10">
                אי אפשר ללמוד לשחות בוואטסאפ ואי אפשר ללמוד למכור מלצפות בסרטונים. <br />
                זה לא עוד קורס תיאורתי שיושבים וכותבים במחברת. <br />
                <span className="text-red-500 font-black text-4xl md:text-7xl block mt-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.3)]">זה חדר כושר למכירות.</span>
              </p>
              
              <button 
                onClick={handleCTAClick}
                className="group relative transition-all hover:scale-105 active:scale-95 relative z-10"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 transition duration-1000"></div>
                <div className="relative px-12 py-6 bg-red-600 hover:bg-red-500 text-white text-xl md:text-3xl font-black rounded-2xl transition-all flex items-center gap-6">
                  <span>אני רוצה לבדוק התאמה</span>
                  <ArrowRight className="w-10 h-10 group-hover:translate-x-[-10px] transition-transform" />
                </div>
              </button>

              <div className="mt-16 md:mt-24 max-w-5xl mx-auto">
                <img 
                  src="https://alexgorbachov.co.il/wp-content/uploads/2023/11/%D7%9E%D7%95%D7%93%D7%9C2-1-1536x848.webp" 
                  alt="מודל שיטת BEST SELLER" 
                  className="w-full h-auto rounded-[3rem] shadow-2xl border-4 border-white"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 5: Results & Testimonials - DARK SECTION */}

      {/* Section 5: Results & Testimonials - DARK SECTION */}
      <section className="py-16 md:py-48 px-[5px] md:px-4 relative bg-[#050505] overflow-hidden">
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="text-center mb-24">
            <ScrollReveal>
              <h2 className="text-4xl md:text-7xl font-black text-white mb-8">אנחנו לא מוכרים סיפורים. <br className="hidden md:block" /> אנחנו מוכרים תוצאות.</h2>
              <p className="text-xl md:text-3xl text-gray-400 font-bold max-w-5xl mx-auto leading-relaxed">
                אלפי בוגרים, בעלי עסקים ושכירים, כבר הפסיקו לרדוף והתחילו לסגור. <br />
                הנה מה שקורה כשיש לך סיסטם ביד:
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-32 max-w-5xl mx-auto px-[5px] md:px-4">
              {[
                { icon: <TrendingUp className="w-10 h-10 md:w-12 md:h-12" />, value: "100%", label: "פרקטיקה מעשית" },
                { icon: <Users className="w-10 h-10 md:w-12 md:h-12" />, value: "אלפי", label: "בוגרים שהוכשרו" },
                { icon: <Star className="w-10 h-10 md:w-12 md:h-12" />, value: "פי 3", label: "גידול במכירות" }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center justify-center text-center p-4 md:p-10 bg-white/5 border border-white/10 rounded-[2rem] md:rounded-[2.5rem] backdrop-blur-sm hover:border-red-600/30 transition-all duration-300 group h-full">
                  <div className="text-red-600 mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-500">
                    {item.icon}
                  </div>
                  <div className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 md:mb-3 tracking-tighter">
                    {item.value}
                  </div>
                  <div className="text-lg md:text-xl font-bold text-gray-400 leading-tight">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Wide Video Testimonial 1 */}
          <div className="max-w-4xl mx-auto mb-20">
            <ScrollReveal delay={100}>
              <div className="bg-white/5 border-4 border-red-600 rounded-[3rem] overflow-hidden shadow-2xl p-2 md:p-4">
                <div className="aspect-video relative rounded-[2rem] overflow-hidden">
                  <iframe
                    src="https://player.vimeo.com/video/921965863?title=0&byline=0&portrait=0"
                    className="absolute inset-0 w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Video testimonials */}
          <ScrollReveal delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-24">
              {[
                {
                  videoUrl: 'https://iframe.mediadelivery.net/embed/553656/6a666bf1-0596-42f4-8a7d-dcb22a0af771',
                  quote: 'אלכס עזר לי להכפיל את המחזור החודשי שלי',
                  conversion: 'סוגרת 8/10 עסקאות'
                },
                {
                  videoUrl: 'https://iframe.mediadelivery.net/embed/553656/435b9f06-1a14-4351-8e70-998c17786c76',
                  quote: 'זאת סדנה שמחזירה את עצמה הרבה יותר מהר ממה שחשבתם',
                  conversion: 'סוגרת 9/10 עסקאות'
                },
                {
                  videoUrl: 'https://iframe.mediadelivery.net/embed/553656/49c25dd7-d9af-415e-b695-c23738ec23ff',
                  quote: 'פתאום אתה מבין כמה אתה יכול להגיע הרבה יותר גבוה',
                  conversion: 'סוגר 9/10 עסקאות'
                }
              ].map((item, index) => (
                <div key={index} className="relative group">
                  <div className="absolute -top-6 -right-3 z-20 bg-yellow-500 text-black text-lg font-black px-6 py-3 rounded-2xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform">
                    {item.conversion}
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-[2rem] md:rounded-[3rem] overflow-hidden p-3 md:p-4 group-hover:bg-white/10 transition-all duration-500">
                    <div className="p-4 md:p-6">
                      <p className="text-center text-lg md:text-2xl font-medium italic text-white">"{item.quote}"</p>
                    </div>
                    <LazyBunnyVideo
                      videoUrl={item.videoUrl}
                      aspectRatio="133.33%"
                      alt={item.quote}
                      className="rounded-[1.5rem] md:rounded-[2.5rem]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Additional Video Testimonials from ThankYou99Meeting */}
          <div className="text-center mb-16 mt-32">
            <ScrollReveal>
              <h3 className="text-3xl md:text-5xl font-black text-white mb-6">עוד סיפורי הצלחה מהשטח</h3>
              <p className="text-xl md:text-2xl text-gray-400">כשאתה עובד עם שיטה, התוצאות פשוט מגיעות</p>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
              {[
                "921996875", "921997024", "921996791", "921997034",
                "921996854", "921996948", "921997002", "921996899"
              ].map((videoId, index) => (
                <div key={index} className="bg-white/5 border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl hover:border-red-600/30 transition-all duration-500 group">
                  <div className="aspect-[9/16] relative">
                    <iframe
                      src={`https://player.vimeo.com/video/${videoId}?title=0&byline=0&portrait=0`}
                      className="absolute inset-0 w-full h-full"
                      frameBorder="0"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* WhatsApp Collage */}
          <div className="max-w-5xl mx-auto mb-24">
            <ScrollReveal delay={100}>
              <div className="relative group">
                <div className="absolute -inset-4 bg-red-600/20 blur-[80px] rounded-full opacity-50 group-hover:opacity-80 transition-opacity"></div>
                <img 
                  src="https://alexgorbachov.co.il/wp-content/uploads/2023/11/קולאז-ווטסאפ-לאורך.webp"
                  alt="הודעות וואטסאפ של בוגרים"
                  className="relative w-full h-auto rounded-[2rem] md:rounded-[4rem] shadow-2xl border border-white/10 hover:border-red-600/30 transition-all duration-700"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Additional Results/Testimonials Screenshots */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            <ScrollReveal delay={200}>
              <img 
                src="https://alexgorbachov.co.il/wp-content/uploads/2023/09/Screenshot_6-1.png"
                alt="תוצאות בוגרים 1"
                className="w-full h-auto rounded-[2rem] md:rounded-[3rem] shadow-2xl border border-white/10"
              />
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <img 
                src="https://alexgorbachov.co.il/wp-content/uploads/2023/09/Screenshot_8-1.png"
                alt="תוצאות בוגרים 2"
                className="w-full h-auto rounded-[2rem] md:rounded-[3rem] shadow-2xl border border-white/10"
              />
            </ScrollReveal>
          </div>

          {/* Wide Video Testimonial 2 (Interview with Alex) */}
          <div className="max-w-4xl mx-auto mt-20">
            <ScrollReveal delay={100}>
              <div className="bg-white/5 border-4 border-red-600 rounded-[3rem] overflow-hidden shadow-2xl p-2 md:p-4">
                <div className="aspect-video relative rounded-[2rem] overflow-hidden">
                  <iframe
                    src="https://player.vimeo.com/video/864397454?title=0&byline=0&portrait=0"
                    className="absolute inset-0 w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 6: Suitability - LIGHT SECTION */}
      <section className="py-16 md:py-48 px-[5px] md:px-4 relative overflow-hidden bg-white text-black">
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-24">
            <ScrollReveal>
              <h2 className="text-4xl md:text-7xl font-black mb-8">רגע לפני שאתם משאירים פרטים…</h2>
              <p className="text-2xl md:text-4xl text-red-600 font-bold mb-6">חשוב שתדעו: הסדנה הזו לא מתאימה לכל אחד.</p>
              <p className="text-xl md:text-3xl text-gray-500 mt-6 max-w-4xl mx-auto leading-relaxed">אנחנו עובדים רק עם אנשים שבאים לעבוד. כדי לשמור על רמה גבוהה בכיתה, אנחנו מסננים בקפידה את המשתתפים.</p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Pro */}
            <ScrollReveal delay={100}>
              <div className="bg-green-50/50 border-2 border-green-200 p-4 md:p-16 rounded-[2.5rem] md:rounded-[4rem] space-y-8 md:space-y-10 shadow-xl">
                <h3 className="text-3xl md:text-4xl font-black text-green-600 flex items-center gap-4">
                  <CheckCircle2 className="w-8 h-8 md:w-10 md:h-10" />
                  למי הסדנה הזו חובה?
                </h3>
                <ul className="space-y-6 md:space-y-8">
                  <li className="flex gap-4 md:gap-6 text-xl md:text-2xl leading-relaxed text-right">
                    <span className="text-green-600 font-black text-2xl md:text-3xl">✅</span>
                    <span className="text-gray-700 font-medium">לבעלי עסקים שיודעים שיש להם מוצר זהב ביד, אבל נמאס להם לראות כסף נשאר על הרצפה בגלל שיחות שלא נסגרות.</span>
                  </li>
                  <li className="flex gap-4 md:gap-6 text-xl md:text-2xl leading-relaxed text-right">
                    <span className="text-green-600 font-black text-2xl md:text-3xl">✅</span>
                    <span className="text-gray-700 font-medium">לשכירים רעבים שרוצים להפוך לאנשי המכירות המובילים בצוות שלהם ולשלש את המשכורת.</span>
                  </li>
                  <li className="flex gap-4 md:gap-6 text-xl md:text-2xl leading-relaxed text-right">
                    <span className="text-green-600 font-black text-2xl md:text-3xl">✅</span>
                    <span className="text-gray-700 font-medium">לאנשי עשייה שמבינים שכדי להצליח צריך לתרגל, לטעות וליישם, ולא רק לשבת בקהל ולהנהן.</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            {/* Con */}
            <ScrollReveal delay={200}>
              <div className="bg-red-50/50 border-2 border-red-100 p-4 md:p-16 rounded-[2.5rem] md:rounded-[4rem] space-y-8 md:space-y-10 shadow-xl">
                <h3 className="text-3xl md:text-4xl font-black text-red-600 flex items-center gap-4">
                  <XCircle className="w-8 h-8 md:w-10 md:h-10" />
                  למי זה ממש לא מתאים?
                </h3>
                <ul className="space-y-6 md:space-y-8">
                  <li className="flex gap-4 md:gap-6 text-xl md:text-2xl leading-relaxed text-right">
                    <span className="text-red-600 font-black text-2xl md:text-3xl">❌</span>
                    <span className="text-gray-700 font-medium">למחפשי "כפתורי קסם": אם אתם חושבים שיש משפט אחד שיגרום ללקוחות לשלוף אשראי בלי שתצטרכו להתאמץ – זה לא המקום בשבילכם.</span>
                  </li>
                  <li className="flex gap-4 md:gap-6 text-xl md:text-2xl leading-relaxed text-right">
                    <span className="text-red-600 font-black text-2xl md:text-3xl">❌</span>
                    <span className="text-gray-700 font-medium">לאנשים עם אגו: אם אתם לא מוכנים לקבל ביקורת, לעשות סימולציות מול כולם וללמוד משהו חדש – חבל על הזמן שלכם.</span>
                  </li>
                  <li className="flex gap-4 md:gap-6 text-xl md:text-2xl leading-relaxed text-right">
                    <span className="text-red-600 font-black text-2xl md:text-3xl">❌</span>
                    <span className="text-gray-700 font-medium">למאשימי הלידים: אם אתם בטוחים שהבעיה היא תמיד בלקוח/בשיווק/במזג האוויר ולא בכם – השיטה הזו לא תעבוד לכם.</span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={100}>
            <div className="mt-16 md:mt-20 text-center max-w-5xl mx-auto">
              <div className="bg-gray-100 p-4 md:p-12 rounded-[2.5rem] md:rounded-[3rem] border border-gray-200 shadow-inner">
                <p className="text-2xl md:text-4xl font-black italic text-gray-800 leading-relaxed">
                  אם אתם מזהים את עצמכם בקבוצה השנייה – בבקשה אל תירשמו. <br />
                  אבל אם אתם מוכנים לעבוד קשה כדי לקבל תוצאות יוצאות דופן, מקומכם איתנו.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 7: Bonuses - DARK SECTION */}
      <section className="py-16 md:py-48 px-[5px] md:px-4 relative bg-[#0a0a0a] overflow-hidden">
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center mb-24">
            <ScrollReveal>
              <h2 className="text-4xl md:text-6xl font-black mb-8">לא עוזבים אתכם לבד לרגע.</h2>
              <p className="text-xl md:text-3xl text-yellow-500 font-bold mb-6">בהצטרפות תקבלו את המעטפת המלאה ליישום שיטת ה-BEST SELLER.</p>
              <p className="text-lg md:text-2xl text-gray-400 mt-6 max-w-3xl mx-auto leading-relaxed">המטרה היא לא לתת לכם סתם מתנות, אלא לתת לכם כלים שלא ישאירו לכם ברירה אלא להצליח.</p>
            </ScrollReveal>
          </div>

          <div className="max-w-3xl mx-auto space-y-10">
            <ScrollReveal delay={100}>
              <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] relative group hover:border-yellow-500/50 transition-all duration-500 flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                <div className="text-5xl md:text-7xl opacity-40 group-hover:opacity-100 transition-all flex-shrink-0">🎁</div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-black mb-3 md:mb-4 text-yellow-500">הקורס הדיגיטלי</h4>
                  <p className="text-gray-300 text-lg md:text-xl leading-relaxed">גישה מלאה להקלטות הקורס הדיגיטלי כדי שתוכלו לחזור על החומר בכל רגע נתון, גם שנה אחרי שהסדנה נגמרת. הסיכומים שלכם מיותרים, הכל נמצא כאן.</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] relative group hover:border-yellow-500/50 transition-all duration-500 flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                <div className="text-5xl md:text-7xl opacity-40 group-hover:opacity-100 transition-all flex-shrink-0">🎁</div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-black mb-3 md:mb-4 text-yellow-500">ערכת "שליף" למכירות</h4>
                  <p className="text-gray-300 text-lg md:text-xl leading-relaxed">תבניות מוכנות לטיפול בהתנגדויות, צ'ק-ליסטים לניהול שיחה ותסריטי עבודה שמותאמים לשיטה החדשה. פשוט להדפיס ולשים מול העיניים.</p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] relative group hover:border-yellow-500/50 transition-all duration-500 flex flex-col md:flex-row items-center gap-8 text-center md:text-right">
                <div className="text-5xl md:text-7xl opacity-40 group-hover:opacity-100 transition-all flex-shrink-0">🎁</div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-black mb-3 md:mb-4 text-yellow-500">קהילת בוגרים וליווי</h4>
                  <p className="text-gray-300 text-lg md:text-xl leading-relaxed">גישה לקבוצה סגורה של בוגרי התוכנית להתייעצות שוטפת, שיתוף הצלחות ופידבק על שיחות אמיתיות מהשטח.</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 8: The Process - LIGHT SECTION */}
      <section className="py-16 md:py-48 px-[5px] md:px-4 relative overflow-hidden bg-gray-50 text-black">
        <div className="container mx-auto max-w-5xl relative z-10">
          <div className="text-center mb-20">
            <ScrollReveal>
              <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight">אז איך מתקדמים מפה? <br className="hidden md:block" /> (בלי לחץ)</h2>
              <p className="text-lg md:text-2xl text-gray-500 font-bold max-w-3xl mx-auto leading-relaxed">אנחנו יודעים שזה צעד משמעותי, ואנחנו לא מצפים מכם לשלוף אשראי באינטרנט. התהליך אצלנו עובד קצת אחרת:</p>
            </ScrollReveal>
          </div>

          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 hidden lg:block"></div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
              {[
                {
                  step: "1",
                  title: "משאירים פרטים",
                  desc: "ממלאים את הטופס הקצר פה למטה (שם, טלפון, מייל). זה לוקח בדיוק 10 שניות."
                },
                {
                  step: "2",
                  title: "שיחת התאמה קצרה",
                  desc: "אחד היועצים שלנו ירים אליכם טלפון. המטרה היא להבין אם אתם מתאימים לסדנה ואם הסדנה מתאימה למטרות שלכם."
                },
                {
                  step: "3",
                  title: "קבלת החלטה",
                  desc: "אם יש התאמה? מעולה, נשריין לכם מקום במחזור הקרוב. אם לא? ניפרד כידידים. הכל באווירה טובה ובלי התחייבות."
                }
              ].map((item, index) => (
                <ScrollReveal key={index} delay={index * 100}>
                  <div className="text-center space-y-6 group">
                    <div className="w-16 h-16 bg-red-600 text-white text-3xl font-black rounded-full flex items-center justify-center mx-auto relative z-10 shadow-xl shadow-red-600/30 group-hover:scale-110 transition-transform border-4 border-white">
                      {item.step}
                    </div>
                    <div className="bg-white border border-gray-200 p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] shadow-lg group-hover:shadow-xl transition-all h-full">
                      <h4 className="text-2xl font-black mb-4 text-black">{item.title}</h4>
                      <p className="text-gray-600 text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: FAQ - DARK SECTION */}
      <section className="py-16 md:py-48 px-[5px] md:px-4 relative bg-[#050505] overflow-hidden">
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center mb-20">
            <ScrollReveal>
              <h2 className="text-4xl md:text-6xl font-black text-center text-white">שאלות ותשובות</h2>
            </ScrollReveal>
          </div>
          
          <ScrollReveal delay={100}>
            <Accordion type="single" collapsible className="space-y-4">
              {[
                {
                  q: "\"אין לי שום ניסיון במכירות, זה יתאים לי?\"",
                  a: "חד משמעית. האמת היא? לפעמים עדיף להגיע \"דף חלק\". כשמגיעים בלי הרגלים רעים, קל יותר ללמוד את השיטה הנכונה מההתחלה. יש לנו בוגרים שהגיעו ישר אחרי צבא, בלי ידע בכלל, והיום הם סוגרים עסקאות באלפי שקלים."
                },
                {
                  q: "\"אני איש מכירות ותיק עם 20 שנה ניסיון. מה כבר תחדשו לי?\"",
                  a: "תתפלא. הרבה \"ותיקים\" תקועים על תקרת זכוכית של 40% סגירה כי הם עובדים טכני. השיטה הזו לוקחת את הניסיון שלכם ומוסיפה לו את המימד הפסיכולוגי. זה ההבדל בין להיות \"איש מכירות טוב\" לבין להיות BEST SELLER."
                },
                {
                  q: "\"אני שונא 'לדחוף' לאנשים. השיטה אגרסיבית?\"",
                  a: "בדיוק להפך. \"לדחוף\" זה לאנשים שלא יודעים למכור. השיטה שלנו מלמדת להפוך את המכירה לשיחה אנושית של עזרה ופתרון בעיות. ברגע שמבינים את זה, תחושת ה\"אי נעימות\" נעלמת."
                },
                {
                  q: "\"אני אדם ביישן/מופנם, האם אני יכול להצליח בזה?\"",
                  a: "בוודאי. גם אלכס היה נער ביישן. מכירות זה לא עניין של \"אופי מוחצן\", זה עניין של מיומנות נרכשת. דווקא אנשים שמקשיבים יותר (ופחות מדברים) הם הרבה פעמים אנשי המכירות הטובים ביותר. השיטה נותנת לכם את הביטחון שאתם צריכים."
                },
                {
                  q: "\"תוך כמה זמן רואים תוצאות?\"",
                  a: "זה תלוי ביישום שלכם, אבל השיטה היא מיידית. משתתפים שלנו מדווחים על סגירת עסקאות כבר במהלך שבועות הסדנה ואפילו אחרי השיעור הראשון. זה לא תיאוריה לעתיד הרחוק, זה כסף עכשיו."
                }
              ].map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-white/5 border border-white/10 rounded-[1.5rem] px-[10px] md:px-10">
                  <AccordionTrigger className="text-xl md:text-2xl font-black text-right hover:text-red-500 hover:no-underline py-8 text-white leading-tight">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-lg md:text-xl text-gray-400 leading-relaxed pb-8">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 10: Final CTA - LIGHT SECTION */}
      <section className="py-16 md:py-48 px-[5px] md:px-4 relative overflow-hidden bg-white text-black border-t border-gray-100">
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-4xl md:text-7xl font-black mb-10 leading-tight">הבחירה בידיים שלכם.</h2>
            <div className="text-xl md:text-2xl text-gray-600 space-y-8 mb-12 leading-relaxed">
              <p>אתם יכולים להמשיך לנסות "להמציא את הגלגל", להמשיך לרדוף אחרי לקוחות בפולואפ אינסופי, ולהמשיך לקוות שהחודש הבא יהיה טוב יותר. או שאתם יכולים לקחת קיצור דרך מוכח.</p>
              <p className="text-black font-black text-2xl md:text-3xl">השיטה קיימת. התוצאות מוכחות. המקום בכיתה מוגבל. <br /> עכשיו נשאר רק לבדוק אם אנחנו מתאימים.</p>
            </div>

            <button 
              onClick={handleCTAClick}
              className="group relative w-full md:w-auto transition-all hover:scale-105 active:scale-95 mb-10"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 animate-pulse-glow transition duration-1000"></div>
              <div className="relative px-6 py-6 md:px-12 md:py-7 bg-red-600 hover:bg-red-500 text-white text-xl md:text-3xl font-black rounded-2xl transition-all flex items-center justify-center gap-6 shadow-xl">
                <span>אני רוצה לבדוק התאמה לתוכנית</span>
                <ArrowRight className="w-10 h-10 group-hover:translate-x-[-10px] transition-transform" />
              </div>
            </button>
            
            <div className="flex items-center justify-center gap-3 text-gray-400 font-bold text-lg">
              <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
              </div>
              <p>הפרטים שלכם בטוחים אצלנו | בדיקה ללא עלות וללא התחייבות</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 px-[5px] md:px-4 text-center text-gray-600">
        <img 
          src="/lovable-uploads/LOGO.webp" 
          alt="אלכס גורבצ'וב" 
          className="h-12 mx-auto mb-6 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer" 
        />
        <p>© {new Date().getFullYear()} אלכס גורבצ׳וב - כל הזכויות שמורות</p>
      </footer>

      {/* Multi-Step Form Modal */}
      {showForm && (
        <MultiStepForm 
          onClose={() => setShowForm(false)} 
          utmParams={userData} 
          isSimpleForm={false}
          variant="best-seller"
          customWebhook="https://hook.eu1.make.com/sj4zul1qe9hs840ilwvy4op09mld222x"
        />
      )}
    </div>
  );
};

export default BestSeller;
