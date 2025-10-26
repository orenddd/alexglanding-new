import { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import MultiStepForm from "@/components/MultiStepForm";

const Alex99Meeting = () => {
  const [showFooter, setShowFooter] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});

  const handleCTAClick = () => {
    setShowForm(true);
  };

  useEffect(() => {
    // Extract UTM parameters from URL
    const searchParams = new URLSearchParams(window.location.search);
    const utms: Record<string, string> = {};
    
    // Common UTM parameters
    const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
    
    utmKeys.forEach(key => {
      const value = searchParams.get(key);
      if (value) {
        utms[key] = value;
      }
    });
    
    setUtmParams(utms);
  }, []);

  useEffect(() => {
    // Meta Pixel Code
    (function(f: any, b: any, e: any, v: any, n: any, t: any, s: any) {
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
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js', null, null, null);
    
    (window as any).fbq('init', '831459265935365');
    (window as any).fbq('track', 'PageView');
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const section2 = document.querySelector('section:nth-of-type(2)');
      if (section2) {
        const section2Bottom = section2.getBoundingClientRect().bottom;
        setShowFooter(section2Bottom < 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section with Background Image */}
      <section 
        className="relative overflow-hidden"
        dir="rtl"
      >
        {/* Mobile version */}
        <div 
          className="md:hidden relative px-4 pt-16 pb-8 min-h-screen"
          style={{
            backgroundImage: "url('https://alexgorbachov.co.il/wp-content/uploads/2025/10/Alex-Pic1-1.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
            backgroundRepeat: "no-repeat"
          }}
        >
          <div className="container mx-auto max-w-7xl relative z-10">
            <ScrollReveal delay={100}>
              <div className="mb-8">
                {/* Logo */}
                <img 
                  src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/בלאק-פריידי-אתר-_8_.webp"
                  alt="Alex Gorbachov Logo"
                  className="h-16 mb-8 mx-auto"
                />
                
                <h2 className="text-3xl font-bold leading-tight mb-8 text-center">
                  נכנסים לך מעל 10 לידים בחודש<br />
                  ואתה לא עושה לפחות 30,000 ש"ח?
                </h2>
                <p className="text-3xl font-black text-red-600 mb-12 text-center">
                  מזל טוב – הכנסת כסף למתחרים שלך.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="mb-8">
                <div className="bg-gradient-to-br from-gray-800/95 to-gray-900/95 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-8 shadow-2xl">
                  <p className="text-2xl text-white leading-relaxed text-center">
                    בוא נשים את זה על השולחן:<br />
                    אם אתה משלם על פרסום, מקבל פניות, יש שיחות, יש עניין<br />
                    ועדיין אתה לא רואה 30K בחשבון הבנק?<br />
                    <span className="font-black text-red-500">אתה לא בעל עסק.</span><br />
                    <span className="font-black text-red-500">אתה שורד.</span>
                  </p>
                </div>
              </div>
            </ScrollReveal>
            
            {/* Alex Image inside hero - Mobile Only */}
            <ScrollReveal delay={300}>
              <div className="flex justify-center mt-12">
                <img 
                  src="https://alexgorbachov.co.il/wp-content/uploads/2025/10/httpsalexgorbachov.co_.ilwp-contentuploads202501Alex-Pic1.jpg-1-1.png"
                  alt="אלכס גורבצ'וב"
                  className="w-full max-w-md h-auto"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Desktop version */}
        <div 
          className="hidden md:flex relative px-4 py-12 min-h-screen items-center"
          style={{
            backgroundImage: "url('https://alexgorbachov.co.il/wp-content/uploads/2025/10/Alex-Pic1-1.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center right",
            backgroundRepeat: "no-repeat"
          }}
        >
          <div className="container mx-auto max-w-7xl relative z-10">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left side - Content */}
              <div className="md:pl-8 w-full">
                <ScrollReveal delay={100}>
                  <div className="mb-6">
                    {/* Logo */}
                    <img 
                      src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/בלאק-פריידי-אתר-_8_.webp"
                      alt="Alex Gorbachov Logo"
                      className="h-16 mb-6"
                    />
                    
                    <h2 className="text-4xl font-bold leading-tight mb-6 text-right">
                      נכנסים לך מעל 10 לידים בחודש<br />
                      ואתה לא עושה לפחות 30,000 ש"ח?
                    </h2>
                    <p className="text-3xl font-black text-red-600 mb-8 text-right">
                      מזל טוב – הכנסת כסף למתחרים שלך.
                    </p>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={200}>
                  <div className="mb-6">
                    <div className="bg-gradient-to-br from-gray-800/95 to-gray-900/95 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-8 shadow-2xl">
                      <p className="text-xl text-white leading-relaxed text-right">
                        בוא נשים את זה על השולחן:<br />
                        אם אתה משלם על פרסום, מקבל פניות, יש שיחות, יש עניין<br />
                        ועדיין אתה לא רואה 30K בחשבון הבנק?<br />
                        <span className="font-black text-red-500">אתה לא בעל עסק.</span><br />
                        <span className="font-black text-red-500">אתה שורד.</span>
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={300}>
                  <div className="text-right">
                    <button
                      onClick={() => {
                        const offerSection = document.querySelector('section:nth-of-type(6)');
                        offerSection?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-4 rounded-2xl text-2xl font-bold transition-all duration-300 shadow-2xl border-2 border-yellow-400"
                    >
                      אני רוצה להכניס 30,000 בחודש
                    </button>
                  </div>
                </ScrollReveal>
              </div>
              
              {/* Right side - empty for image background */}
              <div className="hidden md:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 - The Reality */}
      <section 
        className="py-16 px-4 bg-white bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: "url('/lovable-uploads/Untitled-design-47.webp')" }}
        dir="rtl"
      >
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="bg-white/95 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-8 md:p-12 mb-12 shadow-2xl">
              <p className="text-2xl md:text-3xl text-black leading-relaxed mb-8">
                <span className="font-black">בתור בעל עסק אתה חייב להבין שבשורה התחתונה</span><br />
                כל ליד שנכנס, מאחורי הקלעים זה בן אדם אמיתי, עם צורך מסוים<br />
                שמראה עניין אמיתי במה שאתה מוכר.
              </p>

              <p className="text-2xl md:text-3xl text-black leading-relaxed mb-6">
                זאת אומרת שאם קיבלת 10 לידים וסגרת (במקרה הטוב) רק אחד מהם,<br />
                זה אומר שיש עוד 9 אנשים שילמת עליהם מכספך כדי שיגלו עניין במוצר שלך…<br />
                ואז הלכו לשלם למתחרים שלך.
              </p>

              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-4">
                זה לא כי הם לא צריכים את השירות שלך<br />
                וזה לא כי "הם לא בשלים עדיין".
              </p>

              <div className="bg-red-600 rounded-2xl p-8 mt-8">
                <p className="text-3xl md:text-5xl font-black text-white text-center leading-tight">
                  זה פשוט כי מישהו אחר ידע למכור להם ואתה לא.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="bg-black/90 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl">
              <p className="text-2xl md:text-3xl text-white font-bold leading-relaxed text-center mb-6">
                והנה האמת שאף אחד לא יגיד לך:
              </p>
              <p className="text-xl md:text-2xl text-red-400 leading-relaxed text-center">
                זה לא יפסיק לקרות ואתה לא תעבור את תקרת ההכנסה שלך<br />
                כל עוד לא תלמד להפוך כל שיחה להזדמנות אמיתית למכירה.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 px-4 bg-black" dir="rtl">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal delay={100}>
            <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border-4 border-red-600 p-4">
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
        </div>
      </section>

      {/* Logo Section */}
      <section className="py-20 px-4 bg-black" dir="rtl">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal delay={100}>
            <div className="text-center mb-8">
              <img 
                src="https://lp.alexgorbachov.co.il/wp-content/uploads/2023/11/%D7%9C%D7%95%D7%92%D7%95-%D7%90%D7%95%D7%A7%D7%98%D7%95%D7%91%D7%A8-%D7%90%D7%95%D7%A8%D7%9A-small-.webp"
                alt="לוגו אלכס גורבצ'וב"
                className="h-32 md:h-40 mx-auto mb-8"
              />
            </div>
          </ScrollReveal>
          
          {/* First row of testimonials */}
          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-32 flex items-center justify-center">
                  <p>דין:<br />"אני שנים בעולם המכירות, ורק כאן הכפלתי ושילשתי את המכירות שלי"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996875?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-32 flex items-center justify-center">
                  <p>רותם:<br />"הכי פשוט שיש, 15,000 בשבוע משיחות של 20 דק' בטלפון"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921997024?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-32 flex items-center justify-center">
                  <p>לאון:<br />"שבוע מעפן, 55 אלף ועוד 35 אלף לפני יומיים"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996791?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-32 flex items-center justify-center">
                  <p>נתנאל:<br />"אני בא עם ביטחון, ממוקד, אי אפשר לחרטט אותי"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921997034?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3 - What You Really Need */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h2 className="text-3xl md:text-5xl font-black text-white text-center mb-12 leading-tight">
              תפנים את זה:
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4 text-2xl md:text-3xl text-white">
                <span className="text-red-500 text-3xl">❌</span>
                <p className="font-bold">אתה לא צריך יותר לידים</p>
              </div>
              <div className="flex items-start gap-4 text-2xl md:text-3xl text-white">
                <span className="text-red-500 text-3xl">❌</span>
                <p className="font-bold">אתה לא צריך להשקיע עוד שקל בפרסום</p>
              </div>
              <div className="flex items-start gap-4 text-2xl md:text-3xl text-white">
                <span className="text-red-500 text-3xl">❌</span>
                <p className="font-bold">אתה לא צריך "אסטרטגיה חדשה"</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="bg-gradient-to-br from-red-800 to-red-900 border-4 border-red-500 rounded-3xl p-8 md:p-12 shadow-2xl mb-12">
              <p className="text-3xl md:text-4xl font-black text-white text-center leading-tight mb-4">
                אתה צריך לדעת איך לגרום למי שכבר מדבר איתך, לשלם.
              </p>
              <p className="text-2xl md:text-3xl text-white text-center font-bold">
                זה באמת כזה פשוט.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl">
              <h3 className="text-3xl md:text-4xl font-black text-red-500 text-center mb-8">
                תסתכל על זה במספרים:
              </h3>
              
              <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
                {/* Image */}
                <div className="flex justify-center">
                  <img 
                    src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/3-SMALL.webp"
                    alt="אלכס גורבצ'וב"
                    className="max-w-full h-auto rounded-2xl shadow-2xl border-2 border-red-600"
                  />
                </div>
                
                {/* Text */}
                <div className="space-y-6 text-xl md:text-2xl text-white text-right">
                  <p className="leading-relaxed">
                    אם אתה מדבר עם <span className="font-black text-red-400">30 לידים</span> וסוגר רק <span className="font-black">5</span> – אתה מכניס בערך <span className="font-black">10,000 ש"ח</span>.
                  </p>
                  <p className="leading-relaxed">
                    אם תסגור <span className="font-black text-red-400">10</span> – ההכנסה שלך קפצה ל־<span className="font-black">20,000 ש"ח</span>.
                  </p>
                  <p className="leading-relaxed">
                    אם תלמד גם לסגור עסקאות יותר גדולות ולהעלות מחיר ל<span className="font-black text-red-400">3,000</span> - מזל טוב אתה ב<span className="font-black text-red-400">30,000 ש"ח</span> בחודש.
                  </p>
                </div>
              </div>

              <div className="text-center border-t-2 border-red-600 pt-8">
                <p className="text-2xl md:text-3xl font-black text-red-500 leading-tight">
                  אותו קהל. אותו זמן. אותה עבודה. יותר כסף.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>


      {/* Section 4 - The Offer */}
      <section 
        className="py-20 px-4 bg-black"
        dir="rtl"
      >
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal delay={100}>
            <h2 className="text-3xl md:text-5xl font-black text-red-500 text-center mb-12 leading-tight">
              ״אז אלכס, איך אני יכול להכניס<br />
              30,000 ש"ח בחודש עם הלידים שיש לי היום?״
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="text-center mb-12">
              <p className="text-2xl md:text-3xl text-white font-bold mb-6">
                בוא נדבר ברור:
              </p>
              <div className="space-y-4 text-xl md:text-2xl text-white max-w-3xl mx-auto">
                <p>אתה לא צריך מוצר חדש.</p>
                <p>אתה לא צריך עוד תקציב פרסום.</p>
                <p>ואתה לא צריך פי שתיים עבודה.</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-12 mb-12 shadow-2xl">
              <p className="text-xl md:text-2xl text-white text-center leading-relaxed mb-8">
                כדי להראות לך איך לעשות את זה,<br />
                אני רוצה להציע לך הטבה חד פעמית שלא תחזור.
              </p>
              
              <h3 className="text-2xl md:text-4xl font-black text-red-500 text-center leading-tight mb-12">
                פגישת אימון מכירות שתלמד אותך איך<br />
                להכניס לפחות 30,000 ש״ח בחודש בלי לשנות כלום בשיווק או במוצר.
              </h3>

              <div className="text-center mb-8">
                <p className="text-xl md:text-2xl text-white mb-2">להרשמה לפגישה בשווי</p>
                <p className="text-4xl md:text-6xl font-black text-white line-through mb-2">1,500 ₪</p>
                <p className="text-xl md:text-2xl text-white mb-4">בעלות של</p>
                <p className="text-5xl md:text-7xl font-black text-red-500 mb-8">99 ₪ בלבד</p>
                
                <button
                  onClick={handleCTAClick}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-4 md:px-12 md:py-6 rounded-2xl text-xl md:text-2xl font-bold transition-all duration-300 shadow-2xl"
                >
                  אני רוצה לקבוע את הפגישה
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Video Testimonials after price - Second row */}
          <ScrollReveal delay={400}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-32 flex items-center justify-center">
                  <p>שמילי:<br />"44 אלף שקל עסקאות בשבוע, לפני זה הייתי על 10 אלף בחודש"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996854?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-32 flex items-center justify-center">
                  <p>שני:<br />"לא האמנתי שאני יכולה לסגור 7,000 שקל ב-20 דק בשיחה אחת"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996948?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-32 flex items-center justify-center">
                  <p>מתן:<br />"סגרנו עסקאות מטורפות, שנים שזה לא קרה"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921997002?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-32 flex items-center justify-center">
                  <p>אורי:<br />"אם החלטת להקים עסק, אז החיים שלך תלויים במכירות שלך"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996899?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={500}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-12 mb-12 shadow-2xl">
              <div className="border-t-2 border-red-600 pt-8 mb-8">
                <h4 className="text-xl md:text-2xl font-black text-white text-center mb-6">
                  בסוף הפגישה יהיה לך ברור:
                </h4>
                <div className="grid md:grid-cols-2 gap-4 text-lg md:text-xl text-white max-w-4xl mx-auto">
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✅</span>
                    <p>איפה אתה מאבד כסף ואיך לעצור את זה מיידית</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✅</span>
                    <p>איך להפוך לידים לעסקאות בלי לרדוף אחרי אף אחד</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✅</span>
                    <p>איך להציג את הערך שלך כך שאנשים ירצו לשלם לך יותר</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✅</span>
                    <p>ואיך לבנות תהליך מכירה שעובד גם כשאתה ישן</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={600}>
            <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
              {/* Image */}
              <div className="flex justify-center order-2 md:order-1">
                <img 
                  src="https://alexgorbachov.co.il/wp-content/uploads/2025/01/Alex-Pic2-1.jpg"
                  alt="אלכס גורבצ'וב"
                  className="max-w-full h-auto rounded-3xl shadow-2xl border-4 border-red-600"
                />
              </div>
              
              {/* Text */}
              <div className="text-right order-1 md:order-2">
                <p className="text-xl md:text-2xl text-white mb-4">אתם כבר מכירים אותי,</p>
                <p className="text-xl md:text-2xl text-white mb-4">זו לא "שיחת ייעוץ" גנרית.</p>
                <p className="text-2xl md:text-3xl font-black text-red-500 mb-8">
                  זו תכנית פעולה פרקטית שמטרתה אחת:<br />
                  להעלות אותך מדרגה ולבנות עסק שמכניס לפחות 30,000 ש"ח בחודש.
                </p>

                <p className="text-xl md:text-2xl text-white mb-4">
                  שעה אחת שיכולה לשנות את כל העסק שלך לא אמורה לעלות 99 ש"ח.
                </p>

                <p className="text-lg md:text-xl text-white mb-8">
                  בדרך כלל עלות הפגישה היא 1500 שקלים,<br />
                  ולכן אני מבטיח לך שאם אתה באמת רוצה להתחיל להרוויח יותר<br />
                  <span className="text-red-400 font-bold">(אבל באמת רוצה, כי הגיע הזמן להפסיק לשקר לעצמך)</span><br />
                  זו ההשקעה הכי משתלמת שתעשה השנה.
                </p>
                
                <div className="mt-6 text-center">
                  <p className="text-base md:text-lg text-white mb-4">
                    תלחץ על הכפתור פה למטה עכשיו ונקבע את הפגישה 👇
                  </p>
                  <button
                    onClick={handleCTAClick}
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-6 py-3 md:px-10 md:py-5 rounded-2xl text-lg md:text-2xl font-bold transition-all duration-300 shadow-2xl"
                  >
                    אני רוצה פגישה אישית עם מאמן מכירות!
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* White Section with Texture */}
      <section 
        className="py-20 px-4 bg-white bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: "url('/lovable-uploads/Untitled-design-47.webp')" }}
        dir="rtl"
      >
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal delay={100}>
            <div className="bg-white/95 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl">
              <p className="text-xl md:text-2xl text-black text-center leading-relaxed mb-8">
                אתה יכול להמשיך לעבוד קשה ולסגור עסקאות במקרה<br />
                או לשנות את הדרך שאתה מוכר ולהכניס פי 3 כסף עם אותם מאמצים.
              </p>
              
              <div className="text-center">
                <button
                  onClick={handleCTAClick}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-6 md:px-12 md:py-8 rounded-2xl text-xl md:text-3xl font-black transition-all duration-300 shadow-2xl"
                >
                  שריין את המקום שלך ב־99 ש"ח בלבד
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 89% Success Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-red-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="text-center">
              <h2 className="text-4xl md:text-6xl font-black text-white leading-tight mb-4">
                מעל ל<span className="text-yellow-400">89%</span> הצלחה
              </h2>
              <p className="text-2xl md:text-4xl font-bold text-white leading-tight">
                לשיטת המכירות שמכניסה לבעלי עסקים<br />
                ולאנשי מכירות עשרות אלפי שקלים בחודש!
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Image Section with Screenshot_13 */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900" dir="rtl">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal delay={100}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image */}
              <div className="flex justify-center">
                <img 
                  src="https://alexgorbachov.co.il/wp-content/uploads/2024/06/Screenshot_13.webp"
                  alt="אלכס גורבצ'וב"
                  className="max-w-full h-auto rounded-3xl shadow-2xl border-4 border-red-600"
                />
              </div>
              
              {/* Text */}
              <div className="text-center md:text-right">
                <h3 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight">
                  המומחה למכירות מס' 1 בישראל
                </h3>
                <p className="text-xl md:text-2xl text-white leading-relaxed mb-6">
                  אלכס גורבצ'וב עזר לאלפי בעלי עסקים ואנשי מכירות<br />
                  להכפיל ולשלש את ההכנסות שלהם.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* "But I'm bad at sales" Section - Moved here */}
          <ScrollReveal delay={200}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl mt-12">
              <h2 className="text-3xl md:text-5xl font-black text-red-500 text-center mb-8 leading-tight">
                "אבל אלכס אני חרא במכירות"
              </h2>
              
              <div className="space-y-6 text-xl md:text-2xl text-white leading-relaxed">
                <p className="font-bold text-center">
                  אבל זה לא אתה, זה אני.
                </p>
                <p className="text-center">
                  דווקא מי שאין לו ניסיון במכירות<br />
                  <span className="font-black text-red-400">הוא יותר מתאים כי הוא בא עם ראש נקי!!!</span>
                </p>
                
                <div className="bg-black/50 rounded-2xl p-6 mt-8">
                  <p className="mb-4">
                    והפוך, מי שמגיע בגישה של "אני יודע איך למכור" סופו להיכשל.
                  </p>
                  <p className="font-black text-red-400">
                    מי שבאמת יודע למכור הוא עשיר, וכל עוד אין לך מיליון שקל בחשבון בנק...<br />
                    אז תהיה צנוע ותבין שלהבין מכירות זה מה שייקח אותך לשם.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final Convincing Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal delay={100}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl">
              <p className="text-xl md:text-2xl text-white leading-relaxed mb-6">
                אם הגעת עד לכאן ועדיין לא לחצת על הכפתור הענק והבולט למטה, יש שתי אפשרויות:<br />
                או שאתה לא באמת רוצה שינוי, או שאתה מנסה לשכנע את עצמך ש"עוד לא הזמן".
              </p>
              
              <p className="text-xl md:text-2xl text-white leading-relaxed mb-6">
                <span className="font-black text-red-400">אבל האמת?</span> לא יהיה זמן מושלם יותר מזה.<br />
                כל יום שאתה דוחה את ההחלטה הזאת זה עוד יום שאתה נשאר באותו מקום.
              </p>
              
              <p className="text-xl md:text-2xl text-white leading-relaxed mb-8">
                זו הזדמנות אמיתית לשנות את הדרך שבה אתה חושב, מדבר ומרוויח.<br />
                והיא נמצאת במרחק לחיצה אחת.
              </p>
              
              <div className="text-center">
                <button
                  onClick={handleCTAClick}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-2xl md:text-4xl font-bold transition-all duration-300 shadow-2xl border-2 border-yellow-400"
                >
                  תקבע לי פגישה עכשיו!
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final Section with Alex Image */}
      <section 
        className="relative py-32 px-4 bg-cover bg-center bg-no-repeat pb-32"
        style={{ 
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.85), rgba(0, 0, 0, 0.85)), url('/lovable-uploads/Alex-Pic2-1-1.jpg')"
        }}
        dir="rtl"
      >
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal delay={100}>
            <div className="text-center py-16">
              <p className="text-3xl md:text-6xl font-black text-white leading-tight mb-12">
                זו ההזדמנות שלך <span className="text-red-600">לשנות הכל</span>
              </p>
              <p className="text-2xl md:text-4xl text-white font-bold leading-tight mb-16">
                אז מה אתה אומר?<br />
                נפגשים?
              </p>
              
              <button
                onClick={handleCTAClick}
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-2xl md:text-4xl font-bold transition-all duration-300 shadow-2xl border-2 border-yellow-400"
              >
                כן! אני רוצה לקבוע פגישה ב-99 ש"ח
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Sticky Footer */}
      {showFooter && (
        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-red-800 to-red-900 border-t-4 border-red-600 shadow-2xl z-50 animate-in slide-in-from-bottom duration-300" dir="rtl">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-right">
                <p className="text-xl md:text-2xl font-black text-white">
                  פגישת אימון מכירות ב-99 ש"ח בלבד!
                </p>
                <p className="text-sm md:text-base text-red-200">
                  שווי אמיתי של 1,500 ש"ח
                </p>
              </div>
              <button
                onClick={handleCTAClick}
                className="bg-white hover:bg-gray-100 text-red-800 px-8 py-4 rounded-xl text-xl md:text-2xl font-bold transition-all duration-300 shadow-xl whitespace-nowrap"
              >
                אני רוצה פגישה!
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Multi-Step Form Modal */}
      {showForm && <MultiStepForm onClose={() => setShowForm(false)} utmParams={utmParams} />}

    </div>
  );
};

export default Alex99Meeting;
