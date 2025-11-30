import { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import MultiStepForm from "@/components/MultiStepForm";

const AlexMeetingV2 = () => {
  const [showFooter, setShowFooter] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});

  // Portrait video IDs (vertical/portrait aspect ratio - approximately 3:4)
  const portraitVideos = [
    '823245479',
    '798405315',
    '798405282',
    '798405359',
    '798405389',
    '798405421'
  ];

  const isPortrait = (videoId: string) => portraitVideos.includes(videoId);
  const getAspectRatio = (videoId: string) => isPortrait(videoId) ? "133.33%" : "56.25%"; // 3:4 = 133.33% (portrait rectangle), 16:9 = 56.25% (landscape)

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
      {/* Hero Section */}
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
                
                <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4 text-center text-white">
                  אם אנשים משלמים לך על המומחיות שלך<br />
                  (יועץ/מאמן/מטפל/מאמן כושר/איש שיווק וכו…)
                </h2>
                
                <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6 text-center text-red-600">
                  ואתה לא עושה לפחות 30,000 ש"ח בחודש
                </h2>

                <div className="bg-gradient-to-br from-gray-800/95 to-gray-900/95 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-6 mb-8 shadow-2xl">
                  <p className="text-xl md:text-2xl font-black text-white text-center leading-tight">
                    תמשיך לקרוא. יש סיכוי גדול שאני יכול לעזור לך.
                  </p>
                </div>

                <div className="text-center">
                  <button
                    onClick={handleCTAClick}
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-4 rounded-2xl text-xl font-bold transition-all duration-300 shadow-2xl"
                  >
                    להשארת פרטים
                  </button>
              </div>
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
                    
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-right text-white">
                      אם אנשים משלמים לך על המומחיות שלך<br />
                      (יועץ/מאמן/מטפל/מאמן כושר/איש שיווק וכו…)
                    </h2>
                    
                    <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-right text-red-600">
                      ואתה לא עושה לפחות 30,000 ש"ח בחודש
                    </h2>

                    <div className="bg-gradient-to-br from-gray-800/95 to-gray-900/95 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-6 mb-8 shadow-2xl">
                      <p className="text-2xl md:text-3xl font-black text-white text-right leading-tight">
                        תמשיך לקרוא. יש סיכוי גדול שאני יכול לעזור לך.
                      </p>
                    </div>

                  <div className="text-right">
                    <button
                        onClick={handleCTAClick}
                        className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-4 rounded-2xl text-xl md:text-2xl font-bold transition-all duration-300 shadow-2xl"
                      >
                        להשארת פרטים
                    </button>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
              
              {/* Right side - empty for image background */}
              <div className="hidden md:block"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview Section */}
      <section 
        className="py-24 px-4 relative overflow-hidden" 
        dir="rtl"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://alexgorbachov.co.il/wp-content/uploads/2025/11/0001-8355789399454143388.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed"
        }}
      >
        {/* Decorative background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-800/5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-800/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <ScrollReveal delay={100}>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-4 leading-tight">
                לפני שאתה ממשיך לקרוא,<br />
                תראה מה יש לחבר׳ה האלה להגיד
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-red-600 to-red-800 mx-auto mt-6"></div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {[
                '862454766',
                '862454816',
                '862454853',
                '862454964'
              ].map((videoId, index) => (
                <div key={index} className="group relative">
                  {/* Video container */}
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl transition-all duration-300 group-hover:scale-[1.02] transform">
                    <div style={{ padding: `${getAspectRatio(videoId)} 0 0 0`, position: "relative" }}>
                <iframe
                        src={`https://player.vimeo.com/video/${videoId}?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0`}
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
                        className="relative z-0"
                ></iframe>
              </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 1 - Combined */}
      <section className="py-24 px-4 bg-gradient-to-b from-white via-gray-50 to-white" dir="rtl">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal delay={100}>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-black text-black leading-tight mb-6">
                אתה יודע לעשות את העבודה..<br />
                יש לך <span className="text-red-600">ידע</span>, יש <span className="text-red-600">תוצאות</span>,<br />
                ויש אנשים שכבר מודים לך על השינוי שעשית להם…
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-red-600 to-red-800 mx-auto"></div>
            </div>
          </ScrollReveal>
          
          <ScrollReveal delay={200}>
            <div className="bg-white border-4 border-red-600 rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden">
              {/* Decorative background elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="relative space-y-10">

                <div className="border-r-4 border-red-600 pr-6">
                  <p className="text-2xl md:text-3xl text-black leading-relaxed">
                    אבל בין מה שאתה יודע לעשות<br />
                    ובין מה שבאמת נכנס לחשבון הבנק שלך<br />
                    יש <span className="font-black text-red-600 text-4xl md:text-5xl">פער</span> שמתחיל ונגמר במקום אחד: <span className="font-black text-red-600 text-4xl md:text-5xl">מכירות</span>.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-600 rounded-2xl p-8 shadow-lg">
                  <p className="text-xl md:text-2xl text-black leading-relaxed">
                    רוב היועצים לא נתקעים בגלל שהמוצר שלהם לא מספיק טוב<br />
                    הם נתקעים כי הם <span className="font-black text-red-700 text-2xl">לא יודעים לסגור לקוחות</span><br />
                    בצורה טבעית, בלי לחץ,<br />
                    בלי "תן לי לחשוב",<br />
                    ובלי להרגיש שהם מוכרים את עצמם בזול.
                  </p>
                </div>

                <div className="space-y-6">
                  <p className="text-2xl md:text-3xl text-black leading-relaxed">
                    <span className="font-black text-red-600 text-3xl md:text-4xl">מכירות</span> היא היכולת לקחת אדם<br />
                    שיש לו בעיה ולהוביל אותו להחלטה ברורה<br />
                    כדי לספק לו את הפתרון שהוא צריך.
                  </p>

                  <p className="text-xl md:text-2xl text-gray-800 leading-relaxed">
                    כשמיומנות המכירה חסרה, זה מורגש בכל מקום בעסק.<br />
                    <span className="font-black text-red-600 text-2xl">היומן שלך לא באמת מלא</span>,<br />
                    אתה מבזבז שעות על שיחות שבסוף לא נסגרות<br />
                    או שהם אומרים לך ״תן לי לחשוב על זה״ ולא חוזרים לעולם..
                  </p>
                </div>

                <div className="bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-gray-400 rounded-2xl p-8 shadow-lg">
                  <p className="text-xl md:text-2xl text-black leading-relaxed">
                    עכשיו תראה,<br />
                    למכור מוצר שבו אתה המומחה בו <span className="font-black text-red-600">(הידע שלך זה המוצר)</span><br />
                    <span className="font-black text-3xl md:text-4xl text-red-600">זו העסקה הכי קלה שיש!</span><br />
                    מהסיבה הפשוטה שיש לך כבר בידול Built-In במוצר - <span className="font-black text-red-600 text-3xl">אתה</span>.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3 */}
      <section 
        className="py-24 px-4 relative" 
        dir="rtl"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://alexgorbachov.co.il/wp-content/uploads/2025/11/0001-8355789399454143388.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="container mx-auto max-w-7xl relative z-10">
          <ScrollReveal delay={100}>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Image - Left side */}
              <div className="flex justify-center order-2 md:order-1">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-br from-red-600/20 to-red-800/20 rounded-3xl blur-2xl"></div>
                  <img 
                    src="https://alexgorbachov.co.il/wp-content/uploads/2025/01/Alex-Pic2-1.jpg"
                    alt="אלכס גורבצ'וב"
                    className="relative max-w-full h-auto rounded-3xl shadow-2xl border-4 border-red-600/30"
                  />
                </div>
              </div>
              
              {/* Text - Right side */}
              <div className="text-right order-1 md:order-2 space-y-8">
                <div>
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                    נעים מאוד,<br />
                    <span className="text-red-600">אני אלכס גורבצ׳וב</span>
                  </h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-red-800 mb-8 ml-auto"></div>
                </div>

                <div className="space-y-6">
                  <p className="text-2xl md:text-3xl text-white leading-relaxed font-medium">
                    בטח כבר ראית אותי לא מעט ברשתות.. בכתבות וכו׳<br />
                    ואתה יודע שכבר עזרתי <span className="font-black text-red-500">לאלפי עסקים</span> להכפיל ולשלש מחזורים.
                  </p>

                  <div className="border-r-4 border-red-600 pr-6 py-4">
                    <p className="text-xl md:text-2xl text-white leading-relaxed">
                      תראה בכנות, אני לא בא לשכנע אותך בשום דבר.<br />
                      <span className="font-bold text-red-400">אני ועוד אלפי בעלי עסקים יודעים</span> שמודל גורבצ׳וב למכירות עובד<br />
                      פעם אחרי פעם, בכל תעשייה שאתה יכול לחשוב עליה<br />
                      <span className="font-black text-xl md:text-2xl">וכל אחד יכול לעשות את זה.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4 */}
      <section 
        className="py-24 px-4 relative" 
        dir="rtl"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://alexgorbachov.co.il/wp-content/uploads/2025/11/0001-8355789399454143388.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="container mx-auto max-w-7xl relative z-10">
          <ScrollReveal delay={100}>
            <div className="space-y-12">
              <div className="text-center space-y-8">
                <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                  אז אני אפנה לבעל העסק שבך -
            </h2>

                <div className="bg-gradient-to-br from-red-600 to-red-800 border-4 border-red-700 rounded-3xl p-8 md:p-12 shadow-2xl">
                  <p className="text-3xl md:text-5xl font-black text-white leading-tight text-center">
                    <span className="text-yellow-300">אם אתה מבין שמכירות מכניסות כסף</span><br />
                    <span className="text-yellow-300">ושכסף זה החמצן של העסק שלך…</span>
                  </p>
                </div>

                <p className="text-2xl md:text-3xl text-white leading-relaxed max-w-4xl mx-auto">
                  עוד רגע אני אתן לך אפשרות להשאיר פרטים,<br />
                  אבל רגע לפני זה<br />
                  אני רוצה שתראה עדויות<br />
                  של כמה אנשים שבדיוק כמוך<br />
                  היו במצב שהם לא הצליחו למכור מספיק<br />
                  ותוך זמן קצר <span className="font-black text-red-400">(פחות מחודשיים)</span> הם התחילו למכור<br />
                  בכמויות שהם באמת רוצים והיום הם מתחזקים עסקים אמיתיים.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl">

                {/* Large testimonial video */}
                <div className="mb-8">
                  <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border-4 border-red-600 p-4 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent pointer-events-none"></div>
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
            </div>

                {/* WhatsApp messages image */}
                <div className="mb-8 flex justify-center">
                  <div className="relative">
                    <div className="absolute -inset-2 bg-red-600/20 rounded-2xl blur-xl"></div>
                    <img 
                      src="https://alexgorbachov.co.il/wp-content/uploads/2023/11/קולאז-ווטסאפ-לאורך.webp"
                      alt="הודעות וואטסאפ"
                      className="relative max-w-full h-auto rounded-2xl shadow-2xl border-2 border-red-600"
                    />
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 5 - Form */}
      <section 
        className="py-24 px-4 relative" 
        dir="rtl"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://alexgorbachov.co.il/wp-content/uploads/2025/11/0001-8355789399454143388.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="container mx-auto max-w-5xl relative z-10">
          <ScrollReveal delay={100}>
            <div className="relative">
              {/* Decorative background */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 via-gray-800 to-gray-900 rounded-3xl blur-2xl"></div>
              
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-16 shadow-2xl">
                <div className="text-center space-y-8">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-6 leading-tight">
                      תשאיר פרטים כאן והצוות שלי יחזור אליך
                    </h2>
                    <div className="w-32 h-1 bg-gradient-to-r from-red-600 to-red-800 mx-auto mb-6"></div>
                    <p className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-4">
                      לבדוק התאמה <span className="text-white font-bold">(ללא התחייבות)</span><br />
                      ולתת לך את כל הפרטים על התוכנית המלאה
                    </p>
                    <div className="inline-block bg-red-600/20 border-2 border-red-600 rounded-2xl px-8 py-4 mt-4">
                      <p className="text-xl md:text-2xl text-white leading-relaxed font-bold">
                        השלב הראשון זה בדיקת התאמה.
                      </p>
                    </div>
                    <p className="text-xl md:text-2xl text-gray-300 mt-6">👇</p>
                  </div>
                  
                  <div className="pt-4">
                <button
                  onClick={handleCTAClick}
                      className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-10 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-2xl font-bold transition-all duration-300 shadow-2xl hover:shadow-red-600/50 hover:scale-105 transform"
                >
                      אני רוצה להשאיר פרטים
                </button>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        className="py-24 px-4 relative" 
        dir="rtl"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://alexgorbachov.co.il/wp-content/uploads/2025/11/0001-8355789399454143388.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed"
        }}
      >
        <div className="container mx-auto max-w-7xl relative z-10">
          <ScrollReveal delay={100}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
                הגיע הזמן שנראיין גם אותך…
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-red-800 mx-auto"></div>
              <p className="text-xl md:text-2xl text-gray-300 mt-6">
                אנשים אמיתיים. תוצאות אמיתיות.
              </p>
            </div>
          </ScrollReveal>

          {/* Video testimonials grid */}
          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
              {/* Landscape videos (16:9) */}
              {[
                '862454766',
                '862454816',
                '862454853',
                '862454964',
                '862454942',
                '862454884',
                '862454999',
                '862455035',
                '862455076',
                '862455120',
                '798405282',
                '798405315',
                '798405359',
                '798405455',
                '798405421',
                '798405389',
                '798405495',
                '798405530',
                '798405566',
                '798405608',
                '823245479'
              ].map((videoId, index) => (
                <div key={index} className="group relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 hover:scale-105 transform">
                  <div style={{ padding: `${getAspectRatio(videoId)} 0 0 0`, position: "relative" }}>
                    <iframe
                      src={`https://player.vimeo.com/video/${videoId}?autoplay=1&muted=1&loop=1&title=0&byline=0&portrait=0`}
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
                      className="relative z-0"
                    ></iframe>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="text-center">
              <div className="bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl max-w-3xl mx-auto">
                <p className="text-2xl md:text-3xl font-black text-white mb-8">
                  תשאיר כאן פרטים 👇
                </p>
                <button
                  onClick={handleCTAClick}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-10 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-2xl font-bold transition-all duration-300 shadow-2xl hover:shadow-red-600/50 hover:scale-105 transform"
                >
                  אני רוצה להשאיר פרטים
                </button>
              </div>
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
                  בדיקת התאמה ללא התחייבות
                </p>
              </div>
              <button
                onClick={handleCTAClick}
                className="bg-white hover:bg-gray-100 text-red-800 px-8 py-4 rounded-xl text-xl md:text-2xl font-bold transition-all duration-300 shadow-xl whitespace-nowrap"
              >
                אני רוצה להשאיר פרטים!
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

export default AlexMeetingV2;
