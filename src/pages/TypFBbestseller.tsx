import React from "react";
import ScrollReveal from "@/components/ScrollReveal";
import LazyBunnyVideo from "@/components/LazyBunnyVideo";
import { CheckCircle2, PhoneCall, Calendar, MessageSquare, ArrowRight } from "lucide-react";

const TypFBbestseller = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-assistant selection:bg-red-600/30 overflow-x-hidden" dir="rtl">
      {/* Decorative background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-yellow-900/10 blur-[120px] rounded-full"></div>
      </div>

      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 px-4">
        <div className="container mx-auto max-w-4xl relative z-10 text-center">
          <ScrollReveal>
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-green-500/20 rounded-full mb-8 border-2 border-green-500/50">
                <CheckCircle2 className="w-12 h-12 text-green-500" />
              </div>
              <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight">
                הגשת המועמדות שלך <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">התקבלה בהצלחה!</span>
              </h1>
              <p className="text-xl md:text-3xl text-gray-300 font-bold max-w-2xl mx-auto leading-relaxed">
                הצעד הראשון בדרך להפוך ל-BEST SELLER הושלם. <br />
                אנחנו כבר מתחילים לעבור על הפרטים שלך.
              </p>
            </div>

            <div className="bg-white/5 border-2 border-red-600/30 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden backdrop-blur-sm">
              <div className="absolute top-0 right-0 w-2 h-full bg-red-600"></div>
              
              <h2 className="text-3xl md:text-5xl font-black mb-12 text-right">מה קורה עכשיו?</h2>
              
              <div className="space-y-12">
                <div className="flex items-start gap-6 text-right">
                  <div className="w-14 h-14 bg-red-600 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg shadow-red-600/30">
                    <PhoneCall className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black mb-3">שיחת התאמה קצרה</h3>
                    <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                      אחד היועצים הבכירים שלנו ירים אליך טלפון ב-24 השעות הקרובות (בימי עבודה). המטרה היא להבין אם יש התאמה בינינו לבינך ולוודא שהסדנה באמת יכולה להביא לך את התוצאות שאתה מחפש.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 text-right">
                  <div className="w-14 h-14 bg-red-600 rounded-2xl flex-shrink-0 flex items-center justify-center shadow-lg shadow-red-600/30">
                    <Calendar className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-black mb-3">שריון מקום</h3>
                    <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
                      במידה והשיחה תעבור בהצלחה וימצא שיש התאמה, נשריין לך מקום באחד מהמחזורים הקרובים של הסדנה.
                    </p>
                  </div>
                </div>

                <div className="bg-red-600/10 border border-red-600/20 p-8 rounded-2xl text-center">
                  <p className="text-xl md:text-2xl font-black text-white leading-tight">
                    <span className="text-red-500">חשוב מאוד:</span> תוודא שאתה עונה לטלפון. <br />
                    זו לא סתם שיחת מכירה, זו שיחה שיכולה לשנות את כל המספרים בעסק שלך.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-[#0a0a0a] border-t border-white/5 relative overflow-hidden">
        <div className="container mx-auto max-w-7xl relative z-10 px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
                בזמן שאתה מחכה... <br />
                הנה כמה בוגרים שכבר פיצחו את השיטה
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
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
                <div key={index} className="bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden p-4 text-center">
                  <div className="p-6">
                    <p className="text-center text-lg font-medium italic text-white mb-4">"{item.quote}"</p>
                    <div className="bg-yellow-500/10 text-yellow-500 text-sm font-black px-4 py-2 rounded-xl text-center">
                      {item.conversion}
                    </div>
                  </div>
                  <LazyBunnyVideo
                    videoUrl={item.videoUrl}
                    aspectRatio="133.33%"
                    alt={item.quote}
                    className="rounded-[2.5rem]"
                  />
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <footer className="py-12 border-t border-white/5 text-center text-gray-500 bg-[#050505]">
        <p>© {new Date().getFullYear()} אלכס גורבצ׳וב - כל הזכויות שמורות</p>
      </footer>
    </div>
  );
};

export default TypFBbestseller;
