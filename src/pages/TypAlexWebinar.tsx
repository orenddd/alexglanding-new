import { useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";

const TypAlexWebinar = () => {
  useEffect(() => {
    // Facebook Pixel - Track Lead event
    if ((window as any).fbq) {
      (window as any).fbq('track', 'CompleteRegistration', {
        content_name: 'Webinar Registration Complete',
      });
    }
  }, []);

  const WEBINAR_DATE = "25/01/2025";
  const WEBINAR_TIME = "20:00";
  
  // Google Calendar Link
  const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("וובינר לייב עם אלכס גורבצוב: מנגנון האל-כשל לפתיחת עסק")}&details=${encodeURIComponent("מצטרפים לשידור חי שבו נלמד איך להקים עסק בישראל ללא סיכון.")}&dates=20250125T180000Z/20250125T200000Z&location=Zoom`;

  const premiumStyles = `
    .gold-text-gradient {
      background: linear-gradient(to right, #BF953F, #FCF6BA, #B38728, #FBF5B7, #AA771C);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .luxury-texture {
      background-image: url("https://www.transparenttextures.com/patterns/black-linen.png");
      background-repeat: repeat;
      opacity: 0.2;
    }
    .premium-button {
      position: relative;
      padding: 1rem 2rem;
      font-size: 1.25rem;
      font-weight: 800;
      color: #fff;
      background: linear-gradient(135deg, #D4AF37 0%, #C5A028 50%, #B8941F 100%);
      border-radius: 9999px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      cursor: pointer;
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
      text-decoration: none;
    }
    .premium-button:hover {
      transform: translateY(-3px);
      box-shadow: 0 15px 30px rgba(212, 175, 55, 0.3);
    }
    .glass-card {
      background: rgba(255, 255, 255, 0.03);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(212, 175, 55, 0.2);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
    }
  `;

  return (
    <div className="min-h-screen bg-black text-white font-['Assistant'] relative overflow-hidden" dir="rtl">
      <style>{premiumStyles}</style>
      
      {/* Background Decor */}
      <div className="absolute inset-0 luxury-texture pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(212,175,55,0.05)_0%,_transparent_70%)] pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-yellow-600/10 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-600/10 rounded-full blur-[120px] animate-pulse delay-700" />

      <div className="container mx-auto px-4 py-20 relative z-10 flex flex-col items-center justify-center min-h-screen">
        <ScrollReveal>
          <div className="max-w-4xl w-full text-center space-y-12">
            {/* Success Icon */}
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-yellow-500/20 blur-3xl rounded-full animate-pulse" />
              <div className="w-28 h-28 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-full flex items-center justify-center mx-auto relative border-2 border-white/20 shadow-2xl">
                <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            {/* Header */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                <span className="block text-white">🎉 מעולה!</span>
                <span className="block gold-text-gradient py-2">המקום שלך שמור</span>
              </h1>
              <p className="text-2xl lg:text-3xl text-gray-300 font-medium max-w-2xl mx-auto">
                ההרשמה שלך לוובינר <span className="text-white font-bold underline decoration-yellow-500/50 underline-offset-8">״מנגנון האל-כשל לפתיחת עסק״</span> אושרה!
              </p>
            </div>

            {/* Webinar Reminder Card */}
            <div className="glass-card p-8 rounded-3xl border-yellow-500/30 max-w-2xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-xl lg:text-2xl font-black">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">📅</span>
                  <span>{WEBINAR_DATE}</span>
                </div>
                <div className="hidden md:block w-px h-12 bg-white/10" />
                <div className="flex items-center gap-3">
                  <span className="text-3xl">⏰</span>
                  <span>{WEBINAR_TIME}</span>
                </div>
                <div className="hidden md:block w-px h-12 bg-white/10" />
                <div className="flex items-center gap-3">
                  <span className="text-3xl">📍</span>
                  <span>זום (לינק במייל)</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
              <a 
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="premium-button scale-110 hover:scale-115"
              >
                <span>הוספה ליומן גוגל</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM7 12h5v5H7z"/>
                </svg>
              </a>
            </div>

            {/* Steps Container */}
            <div className="grid md:grid-cols-3 gap-8 text-right pt-12">
              <div className="glass-card p-8 rounded-3xl space-y-4 hover:border-yellow-500/50 transition-colors group">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">📧</div>
                <h3 className="text-xl font-bold text-white">בדוק את המייל</h3>
                <p className="text-gray-400 leading-relaxed">שלחנו לך את כל הפרטים להצטרפות לוובינר, כולל קישור זום ותזכורות.</p>
              </div>

              <div className="glass-card p-8 rounded-3xl space-y-4 hover:border-yellow-500/50 transition-colors group">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">📓</div>
                <h3 className="text-xl font-bold text-white">הכן מחברת</h3>
                <p className="text-gray-400 leading-relaxed">מומלץ לבוא עם מחברת ועט. יהיה הרבה ידע פרקטי שתרצו לרשום לעצמכם.</p>
              </div>

              <div className="glass-card p-8 rounded-3xl space-y-4 hover:border-yellow-500/50 transition-colors group">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">🎁</div>
                <h3 className="text-xl font-bold text-white">הפתעה בשידור</h3>
                <p className="text-gray-400 leading-relaxed">זכור - בוובינר אלכס יחשוף את הדרך המדויקת שלו ולא תימכר שום תוכנית ייעוץ!</p>
              </div>
            </div>

            {/* Social Proof Footer */}
            <div className="pt-12 border-t border-white/10">
              <div className="flex flex-col items-center gap-4">
                <div className="flex gap-1 text-yellow-500">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-lg text-gray-500 font-medium">הצטרפת למאות אנשים שכבר עשו את הצעד הראשון לשינוי</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <footer className="py-8 text-center text-gray-600 border-t border-white/5 relative z-10">
        <p>© {new Date().getFullYear()} אלכס גורבצוב - נתראה בוובינר! 🚀</p>
      </footer>
    </div>
  );
};

export default TypAlexWebinar;
