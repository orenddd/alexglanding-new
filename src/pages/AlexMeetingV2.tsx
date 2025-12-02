import React, { useState, useEffect, useRef } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import MultiStepForm from "@/components/MultiStepForm";
import { useIsMobile } from "@/hooks/use-mobile";
import LazyBunnyVideo from "@/components/LazyBunnyVideo";

// Conditional ScrollReveal wrapper - only show animation on desktop
const ConditionalScrollReveal = ({ children, delay = 0, isMobile = false }: { children: React.ReactNode; delay?: number; isMobile?: boolean }) => {
  if (isMobile) {
    return <>{children}</>;
  }
  return <ScrollReveal delay={delay}>{children}</ScrollReveal>;
};

const AlexMeetingV2 = () => {
  const isMobile = useIsMobile();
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
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Find the Alex Gorbachov section by ID
          const alexSection = document.querySelector('#alex-section');
          
          if (alexSection) {
            const alexSectionBottom = alexSection.getBoundingClientRect().bottom;
            setShowFooter(alexSectionBottom < 0);
          }
          
          ticking = false;
        });
        
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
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
        <div className="md:hidden relative px-4 py-12 min-h-[70vh] flex items-center overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-black to-red-900">
            {/* Additional gradient layers for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 via-transparent to-transparent"></div>
            {/* Subtle pattern overlay */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          <div className="container mx-auto max-w-7xl relative z-10 w-full">
              <div className="w-full">
                {/* Logo */}
                <img 
                  src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/בלאק-פריידי-אתר-_8_.webp"
                  alt="Alex Gorbachov Logo"
                className="h-10 mb-4 mx-auto"
              />
              
              <h2 className="text-3xl font-bold leading-tight mb-3 text-center text-white">
                אם אנשים משלמים לך על המומחיות שלך<br />
                <span className="text-base font-normal text-gray-300">(יועץ/מאמן/מטפל/מאמן כושר/איש שיווק וכו…)</span>
              </h2>
              
              <h2 className="text-3xl font-bold leading-tight mb-4 text-center text-red-600">
                ואתה לא עושה לפחות 30,000 ש"ח בחודש
                </h2>

              {isMobile ? (
                <p className="text-2xl font-black text-white text-center leading-tight">
                  תמשיך לקרוא. יש סיכוי גדול שאני יכול לעזור לך.
                </p>
              ) : (
                <div className={`bg-gradient-to-br from-gray-800/95 to-gray-900/95 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-4 mb-6 shadow-2xl`}>
                  <p className="text-lg md:text-3xl font-black text-white text-center leading-tight">
                    תמשיך לקרוא. יש סיכוי גדול שאני יכול לעזור לך.
                  </p>
                </div>
              )}
              </div>
          </div>
        </div>

        {/* Desktop version */}
        <div className="hidden md:flex relative px-4 py-12 min-h-screen items-center">
          {/* Background gradient */}
          <div className="absolute inset-0 z-0 bg-gradient-to-br from-gray-900 via-black to-red-900">
            {/* Additional gradient layers for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/20 via-transparent to-transparent"></div>
            {/* Subtle pattern overlay */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          <div className="container mx-auto max-w-7xl relative z-10">
            <div className="flex flex-col items-center justify-center text-center">
                <ConditionalScrollReveal delay={100} isMobile={isMobile}>
                  <div className="mb-6">
                    {/* Logo */}
                    <img 
                      src="https://alexgorbachov.co.il/wp-content/uploads/2024/01/בלאק-פריידי-אתר-_8_.webp"
                      alt="Alex Gorbachov Logo"
                    className="h-20 mb-8 mx-auto"
                  />
                  
                  <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-center text-white">
                    אם אנשים משלמים לך על המומחיות שלך<br />
                    <span className="text-xl md:text-2xl font-normal text-gray-300">(יועץ/מאמן/מטפל/מאמן כושר/איש שיווק וכו…)</span>
                  </h2>
                  
                  <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8 text-center text-red-600">
                    ואתה לא עושה לפחות 30,000 ש"ח בחודש
                    </h2>

                  <div className={`bg-gradient-to-br from-gray-800/95 to-gray-900/95 ${isMobile ? 'backdrop-blur-none' : 'backdrop-blur-sm'} border-4 border-red-600 rounded-3xl p-8 mb-8 shadow-2xl max-w-4xl mx-auto`}>
                    <p className="text-3xl md:text-4xl font-black text-white text-center leading-tight">
                      תמשיך לקרוא. יש סיכוי גדול שאני יכול לעזור לך.
                      </p>
                    </div>
                  </div>
                </ConditionalScrollReveal>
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
          backgroundAttachment: isMobile ? "scroll" : "fixed"
        }}
      >
        {/* Decorative background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 via-transparent to-red-800/5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-800/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <ConditionalScrollReveal delay={100} isMobile={isMobile}>
            <div className={`text-center ${isMobile ? 'mb-8' : 'mb-16'}`}>
              <h2 className={`${isMobile ? 'text-xl' : 'text-3xl md:text-5xl'} font-black text-white ${isMobile ? 'mb-3' : 'mb-4'} leading-tight`}>
                לפני שאתה ממשיך לקרוא,<br />
                תראה מה יש לחבר׳ה האלה להגיד
              </h2>
              <div className={`${isMobile ? 'w-24' : 'w-32'} h-1 bg-gradient-to-r from-red-600 to-red-800 mx-auto ${isMobile ? 'mt-4' : 'mt-6'}`}></div>
            </div>
          </ConditionalScrollReveal>

          <ConditionalScrollReveal delay={200} isMobile={isMobile}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {[
                {
                  videoUrl: 'https://iframe.mediadelivery.net/embed/553656/6a666bf1-0596-42f4-8a7d-dcb22a0af771',
                  thumbnailUrl: 'https://vz-553656.b-cdn.net/6a666bf1-0596-42f4-8a7d-dcb22a0af771/thumbnail.jpg', // ניתן להחליף ב-URL אמיתי
                  quote: 'אלכס עזר לי להכפיל את המחזור החודשי שלי',
                  keywords: ['הכפיל', 'מחזור החודשי'],
                  conversionLine1: 'סוגרת 8 לקוחות',
                  conversionLine2: 'מתוך 10 לידים'
                },
                {
                  videoUrl: 'https://iframe.mediadelivery.net/embed/553656/435b9f06-1a14-4351-8e70-998c17786c76',
                  thumbnailUrl: 'https://vz-553656.b-cdn.net/435b9f06-1a14-4351-8e70-998c17786c76/thumbnail.jpg', // ניתן להחליף ב-URL אמיתי
                  quote: 'זאת סדנה שמחזירה את עצמה הרבה יותר מהר ממה שחשבתם',
                  keywords: ['מחזירה את עצמה', 'הרבה יותר מהר'],
                  conversionLine1: 'סוגרת 9 לקוחות',
                  conversionLine2: 'מתוך 10 לידים'
                },
                {
                  videoUrl: 'https://iframe.mediadelivery.net/embed/553656/49c25dd7-d9af-415e-b695-c23738ec23ff',
                  thumbnailUrl: 'https://vz-553656.b-cdn.net/49c25dd7-d9af-415e-b695-c23738ec23ff/thumbnail.jpg', // ניתן להחליף ב-URL אמיתי
                  quote: 'פתאום אתה מבין כמה אתה יכול להגיע הרבה יותר גבוה',
                  keywords: ['הרבה יותר גבוה'],
                  conversionLine1: 'סוגר 9 לקוחות',
                  conversionLine2: 'מתוך 10 לידים'
                }
              ].map((item, index) => {
                // Extract number and "לקוחות" from conversionLine1 and wrap with yellow background
                const renderConversionLine1 = (text: string) => {
                  const match = text.match(/(\d+)\s*(לקוחות)/);
                  if (match) {
                    const number = match[1];
                    const customers = match[2];
                    const parts = text.split(`${number} ${customers}`);
                    return (
                      <>
                        {parts[0]}
                        <span className="bg-yellow-400 text-black px-1 rounded">{number} {customers}</span>
                        {parts[1]}
                      </>
                    );
                  }
                  return text;
                };

                // Render quote with highlighted keywords
                const renderQuote = (quote: string, keywords: string[]) => {
                  let result: (string | JSX.Element)[] = [quote];
                  
                  keywords.forEach((keyword, keywordIdx) => {
                    const newResult: (string | JSX.Element)[] = [];
                    result.forEach((part, partIdx) => {
                      if (typeof part === 'string') {
                        const parts = part.split(keyword);
                        parts.forEach((p, pIdx) => {
                          if (p) newResult.push(p);
                          if (pIdx < parts.length - 1) {
                            newResult.push(
                              <span key={`kw-${keywordIdx}-${partIdx}-${pIdx}`} className="font-black text-red-400">
                                {keyword}
                              </span>
                            );
                          }
                        });
                      } else {
                        newResult.push(part);
                      }
                    });
                    result = newResult;
                  });
                  
                  return <>{result}</>;
                };

                return (
                <div key={index} className="group relative">
                  {/* Container with background */}
                  <div className={`relative rounded-3xl overflow-visible shadow-2xl ${isMobile ? '' : 'transition-all duration-300 group-hover:scale-[1.02]'} transform ${isMobile ? 'bg-transparent border-0 p-0' : 'bg-gradient-to-br from-blue-900/30 to-blue-800/30 backdrop-blur-sm border-2 border-blue-600/50 p-6 md:p-10'}`}>
                    {/* Quote above video - diagonal and beautiful */}
                    <div className={`${isMobile ? 'mb-4' : 'mb-8 md:mb-10'} text-center`}>
                      {isMobile ? (
                        <p className={`${isMobile ? 'text-xl' : 'text-3xl md:text-4xl'} text-white font-medium leading-relaxed`}>
                          "{renderQuote(item.quote, item.keywords)}"
                        </p>
                      ) : (
                        <div className="relative inline-block transform -rotate-1">
                          <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 to-red-800/20 blur-xl rounded-2xl"></div>
                          <p className="relative text-3xl md:text-4xl text-white font-medium leading-relaxed px-8 py-6 bg-gradient-to-br from-gray-800/90 to-gray-900/90 rounded-2xl border-2 border-red-600/50 shadow-2xl">
                            "{renderQuote(item.quote, item.keywords)}"
              </p>
            </div>
                      )}
                    </div>

                    {/* Video container */}
                    <div className="relative rounded-3xl overflow-visible">
                      {/* Conversion badge - positioned on corner, half on video, half in air */}
                      <div className="absolute -top-3 -right-3 z-20 bg-gradient-to-br from-red-600 to-red-800 text-white rounded-2xl px-5 py-4 md:px-6 md:py-5 shadow-2xl border-2 border-white/30 transform rotate-3">
                        <p className="text-lg md:text-xl font-black text-center leading-tight">
                          {renderConversionLine1(item.conversionLine1)}
                        </p>
                        <p className="text-base md:text-lg font-bold text-center leading-tight">
                          {item.conversionLine2}
                        </p>
        </div>
                      
                      <div className="relative rounded-3xl overflow-hidden">
                        <LazyBunnyVideo
                          videoUrl={item.videoUrl}
                          aspectRatio="133.33%"
                          alt={item.quote}
                          loadOnClickOnly={false}
                          autoplayOnVisible={false}
                          className="rounded-3xl"
                        />
                      </div>
                    </div>
                  </div>
              </div>
                );
              })}
            </div>
          </ConditionalScrollReveal>
        </div>
      </section>

      {/* Section 1 - Combined */}
      <section className="py-24 px-4 bg-gradient-to-b from-white via-gray-50 to-white" dir="rtl">
        <div className="container mx-auto max-w-6xl">
          <ConditionalScrollReveal delay={100} isMobile={isMobile}>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-black text-black leading-tight mb-6">
                אתה יודע לעשות את העבודה..<br />
                יש לך <span className="text-red-600">ידע</span>, יש <span className="text-red-600">תוצאות</span>,<br />
                ויש אנשים שכבר מודים לך על השינוי שעשית להם…
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-red-600 to-red-800 mx-auto"></div>
            </div>
          </ConditionalScrollReveal>
          
          <ConditionalScrollReveal delay={200} isMobile={isMobile}>
            <div className={`bg-white ${isMobile ? 'border-2 rounded-2xl p-4' : 'border-4 border-red-600 rounded-3xl p-8 md:p-16'} shadow-2xl relative overflow-hidden`}>
              {/* Decorative background elements */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-red-600/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
              
              <div className="relative space-y-10">

                <div className={`${isMobile ? 'border-r-2 pr-3' : 'border-r-4 pr-6'} border-red-600`}>
                  <p className={`${isMobile ? 'text-lg' : 'text-2xl md:text-3xl'} text-black leading-relaxed`}>
                    אבל בין מה שאתה יודע לעשות<br />
                    ובין מה שבאמת נכנס לחשבון הבנק שלך<br />
                    יש <span className={`font-black text-red-600 ${isMobile ? 'text-2xl' : 'text-4xl md:text-5xl'}`}>פער</span> שמתחיל ונגמר במקום אחד: <span className={`font-black text-red-600 ${isMobile ? 'text-2xl' : 'text-4xl md:text-5xl'}`}>מכירות</span>.
                  </p>
                </div>

                <div className={`bg-gradient-to-br from-red-50 to-red-100 ${isMobile ? 'border rounded-xl p-4' : 'border-2 border-red-600 rounded-2xl p-8'} shadow-lg`}>
                  <p className={`${isMobile ? 'text-base' : 'text-xl md:text-2xl'} text-black leading-relaxed`}>
                    רוב היועצים לא נתקעים בגלל שהמוצר שלהם לא מספיק טוב<br />
                    הם נתקעים כי הם <span className={`font-black text-red-700 ${isMobile ? 'text-lg' : 'text-2xl'}`}>לא יודעים לסגור לקוחות</span><br />
                    בצורה טבעית, בלי לחץ,<br />
                    בלי "תן לי לחשוב",<br />
                    ובלי להרגיש שהם מוכרים את עצמם בזול.
                  </p>
                </div>

                <div className={`${isMobile ? 'space-y-4' : 'space-y-6'}`}>
                  <p className={`${isMobile ? 'text-lg' : 'text-2xl md:text-3xl'} text-black leading-relaxed`}>
                    <span className={`font-black text-red-600 ${isMobile ? 'text-xl' : 'text-3xl md:text-4xl'}`}>מכירות</span> היא היכולת לקחת אדם<br />
                    שיש לו בעיה ולהוביל אותו להחלטה ברורה<br />
                    כדי לספק לו את הפתרון שהוא צריך.
                  </p>

                  <p className={`${isMobile ? 'text-base' : 'text-xl md:text-2xl'} text-gray-800 leading-relaxed`}>
                    כשמיומנות המכירה חסרה, זה מורגש בכל מקום בעסק.<br />
                    <span className={`font-black text-red-600 ${isMobile ? 'text-lg' : 'text-2xl'}`}>היומן שלך לא באמת מלא</span>,<br />
                    אתה מבזבז שעות על שיחות שבסוף לא נסגרות<br />
                    או שהם אומרים לך ״תן לי לחשוב על זה״ ולא חוזרים לעולם..
                  </p>
                </div>

                <div className={`bg-gradient-to-br from-gray-100 to-gray-200 ${isMobile ? 'border rounded-xl p-4' : 'border-2 border-gray-400 rounded-2xl p-8'} shadow-lg`}>
                  <p className={`${isMobile ? 'text-base' : 'text-xl md:text-2xl'} text-black leading-relaxed`}>
                    עכשיו תראה,<br />
                    למכור מוצר שבו אתה המומחה בו <span className="font-black text-red-600">(הידע שלך זה המוצר)</span><br />
                    <span className={`font-black ${isMobile ? 'text-xl' : 'text-3xl md:text-4xl'} text-red-600`}>זו העסקה הכי קלה שיש!</span><br />
                    מהסיבה הפשוטה שיש לך כבר בידול Built-In במוצר - <span className={`font-black text-red-600 ${isMobile ? 'text-xl' : 'text-3xl'}`}>אתה</span>.
                  </p>
                </div>
              </div>
            </div>
            </ConditionalScrollReveal>
        </div>
      </section>

      {/* Section 3 - Alex Gorbachov */}
      <section 
        id="alex-section"
        className="py-24 px-4 relative" 
        dir="rtl"
        style={{
          backgroundImage: "linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://alexgorbachov.co.il/wp-content/uploads/2025/11/0001-8355789399454143388.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: isMobile ? "scroll" : "fixed"
        }}
      >
        <div className="container mx-auto max-w-7xl relative z-10">
          <ConditionalScrollReveal delay={100} isMobile={isMobile}>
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

                <div className={`${isMobile ? 'space-y-4' : 'space-y-6'}`}>
                  <p className={`${isMobile ? 'text-base' : 'text-xl md:text-2xl'} text-white leading-relaxed font-medium`}>
                    בטח כבר ראית אותי לא מעט ברשתות.. בכתבות וכו׳<br />
                    ואתה יודע שכבר עזרתי <span className="font-black text-red-500">לאלפי עסקים</span> להכפיל ולשלש מחזורים.
                  </p>

                  <div className={`${isMobile ? 'border-r-2 pr-3 py-2' : 'border-r-4 border-red-600 pr-6 py-4'}`}>
                    <p className={`${isMobile ? 'text-base' : 'text-xl md:text-2xl'} text-white leading-relaxed`}>
                      תראה בכנות, אני לא בא לשכנע אותך בשום דבר.<br />
                      <span className="font-bold text-red-400">אני ועוד אלפי בעלי עסקים יודעים</span> שמודל גורבצ׳וב למכירות עובד<br />
                      פעם אחרי פעם, בכל תעשייה שאתה יכול לחשוב עליה<br />
                      <span className={`font-black ${isMobile ? 'text-base' : 'text-xl md:text-2xl'}`}>וכל אחד יכול לעשות את זה.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ConditionalScrollReveal>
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
          backgroundAttachment: isMobile ? "scroll" : "fixed"
        }}
      >
        <div className="container mx-auto max-w-7xl relative z-10">
          <ConditionalScrollReveal delay={100} isMobile={isMobile}>
            <div className="space-y-12">
              <div className="text-center space-y-8">
                <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                  אז אני אפנה לבעל העסק שבך -
            </h2>

                {isMobile ? (
                  <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-4 mb-6">
                    <p className="text-2xl font-black text-white leading-tight text-center">
                      <span className="text-yellow-300">אם אתה מבין שמכירות מכניסות כסף</span><br />
                      <span className="text-yellow-300">ושכסף זה החמצן של העסק שלך…</span>
                    </p>
              </div>
                ) : (
                  <div className="bg-gradient-to-br from-red-600 to-red-800 border-4 border-red-700 rounded-3xl p-8 md:p-12 shadow-2xl">
                    <p className="text-3xl md:text-5xl font-black text-white leading-tight text-center">
                      <span className="text-yellow-300">אם אתה מבין שמכירות מכניסות כסף</span><br />
                      <span className="text-yellow-300">ושכסף זה החמצן של העסק שלך…</span>
                    </p>
            </div>
                )}

                <p className={`${isMobile ? 'text-lg' : 'text-2xl md:text-3xl'} text-white leading-relaxed ${isMobile ? '' : 'max-w-4xl mx-auto'}`}>
                  {isMobile ? (
                    <>
                      עוד רגע אני אתן לך אפשרות להשאיר פרטים, אבל רגע לפני זה אני רוצה שתראה עדויות של כמה אנשים שבדיוק כמוך היו במצב שהם לא הצליחו למכור מספיק ותוך זמן קצר <span className="font-black text-red-400">(פחות מחודשיים)</span> הם התחילו למכור בכמויות שהם באמת רוצים והיום הם מתחזקים עסקים אמיתיים.
                    </>
                  ) : (
                    <>
                      עוד רגע אני אתן לך אפשרות להשאיר פרטים,<br />
                      אבל רגע לפני זה<br />
                      אני רוצה שתראה עדויות<br />
                      של כמה אנשים שבדיוק כמוך<br />
                      היו במצב שהם לא הצליחו למכור מספיק<br />
                      ותוך זמן קצר <span className="font-black text-red-400">(פחות מחודשיים)</span> הם התחילו למכור<br />
                      בכמויות שהם באמת רוצים והיום הם מתחזקים עסקים אמיתיים.
                    </>
                  )}
                </p>
              </div>

              {/* Mobile: No container, direct placement */}
              {isMobile ? (
                <>
                  {/* Large testimonial video */}
                  <div className="mb-6">
                    <LazyBunnyVideo
                      videoUrl="https://iframe.mediadelivery.net/embed/553656/c596a359-a5a2-47ea-ab73-b3d97f93b26f"
                      aspectRatio="56.25%"
                      alt="Testimonial video"
                      loadOnClickOnly={false}
                      autoplayOnVisible={false}
                      className="rounded-2xl"
                    />
                  </div>

                  {/* WhatsApp messages image */}
                  <div className="mb-6">
                    <img 
                      src="https://alexgorbachov.co.il/wp-content/uploads/2023/11/קולאז-ווטסאפ-לאורך.webp"
                      alt="הודעות וואטסאפ"
                      className="w-full h-auto rounded-2xl shadow-2xl"
                    />
                  </div>
                </>
              ) : (
                <div className={`bg-gradient-to-br from-gray-800/90 to-gray-900/90 ${isMobile ? 'backdrop-blur-none' : 'backdrop-blur-sm'} border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl`}>
                  {/* Large testimonial video */}
                  <div className="mb-8">
                    <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border-4 border-red-600 p-2 md:p-4 relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-red-600/10 to-transparent pointer-events-none z-10"></div>
                      <LazyBunnyVideo
                        videoUrl="https://iframe.mediadelivery.net/embed/553656/c596a359-a5a2-47ea-ab73-b3d97f93b26f"
                        aspectRatio="56.25%"
                        alt="Testimonial video"
                        loadOnClickOnly={false}
                        autoplayOnVisible={false}
                        className="rounded-2xl"
                      />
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
              )}
            </div>
          </ConditionalScrollReveal>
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
          backgroundAttachment: isMobile ? "scroll" : "fixed"
        }}
      >
        <div className="container mx-auto max-w-5xl relative z-10">
          <ConditionalScrollReveal delay={100} isMobile={isMobile}>
            {isMobile ? (
              <div className="text-center space-y-4">
                <h2 className="text-2xl font-black text-white mb-4 leading-tight">
                  תשאיר פרטים כאן והצוות שלי יחזור אליך
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-red-800 mx-auto mb-4"></div>
                <p className="text-base text-gray-300 leading-relaxed mb-3">
                  לבדוק התאמה <span className="text-white font-bold">(ללא התחייבות)</span> ולתת לך את כל הפרטים על התוכנית המלאה
                </p>
                <p className="text-base text-white leading-relaxed font-bold mb-4">
                  השלב הראשון זה בדיקת התאמה.
                </p>
                <p className="text-xl text-gray-300">👇</p>
                <button
                  onClick={handleCTAClick}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white w-full py-4 rounded-xl text-lg font-bold shadow-xl"
                >
                  אני רוצה להשאיר פרטים
                </button>
              </div>
            ) : (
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
                        className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 transition-all duration-300 hover:shadow-red-600/50 hover:scale-105 text-white px-10 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-2xl font-bold shadow-2xl transform"
                      >
                        אני רוצה להשאיר פרטים
                      </button>
                    </div>
                  </div>
              </div>
            </div>
            )}
          </ConditionalScrollReveal>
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
          backgroundAttachment: isMobile ? "scroll" : "fixed"
        }}
      >
        <div className="container mx-auto max-w-7xl relative z-10">
          <ConditionalScrollReveal delay={100} isMobile={isMobile}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
                הגיע הזמן שנראיין גם אותך…
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-red-600 to-red-800 mx-auto"></div>
              <p className="text-xl md:text-2xl text-gray-300 mt-6">
                אנשים אמיתיים. תוצאות אמיתיות.
              </p>
            </div>
          </ConditionalScrollReveal>

          {/* Video testimonials grid */}
          <ConditionalScrollReveal delay={200} isMobile={isMobile}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-16">
              {/* Landscape videos (16:9) */}
              {[
                'https://iframe.mediadelivery.net/embed/553656/9ac76fba-e692-4147-924c-4775c2aef0f0',
                'https://iframe.mediadelivery.net/embed/553656/c20492f2-93cd-4d8f-a23c-c38b420e5d69',
                'https://iframe.mediadelivery.net/embed/553656/3d1a13f0-1bba-4a96-a485-e59a8838b24f',
                'https://iframe.mediadelivery.net/embed/553656/40be6bf2-b8b5-4aa4-ad60-48c553c09a73',
                'https://iframe.mediadelivery.net/embed/553656/5004200c-52f3-4b39-b07b-ed44c1035e6e',
                'https://iframe.mediadelivery.net/embed/553656/3d06ef52-e0c7-4baf-b51d-3e475b0be786',
                'https://iframe.mediadelivery.net/embed/553656/63655935-2035-4b1a-a04b-57bc511368cd',
                'https://iframe.mediadelivery.net/embed/553656/bc06bed3-5415-4406-b544-86ad5181aa7f',
                'https://iframe.mediadelivery.net/embed/553656/c879cb4f-f742-46d8-be5b-62597f7e82ce',
                'https://iframe.mediadelivery.net/embed/553656/435b9f06-1a14-4351-8e70-998c17786c76',
                'https://iframe.mediadelivery.net/embed/553656/435b9f06-1a14-4351-8e70-998c17786c76',
                'https://iframe.mediadelivery.net/embed/553656/cc74f684-bd74-40ae-b3dc-b4af9b5505ae',
                'https://iframe.mediadelivery.net/embed/553656/1651a6f4-6456-4fde-b282-cd4ae8e66050',
                'https://iframe.mediadelivery.net/embed/553656/317a3028-1a82-4e66-8adf-0575d1c7bf86',
                'https://iframe.mediadelivery.net/embed/553656/cf8183fb-9585-4448-ab54-eabf0945db12',
                'https://iframe.mediadelivery.net/embed/553656/7d5f2ab6-837f-4fd7-b846-8aa6681b73c8',
                'https://iframe.mediadelivery.net/embed/553656/dfe161a8-e2f3-4e63-8095-91fb2322f51d'
              ].map((videoUrl, index) => (
                <div key={index} className={`group relative rounded-2xl overflow-hidden shadow-2xl ${isMobile ? '' : 'transition-all duration-300 hover:scale-105'} transform`}>
                  <LazyBunnyVideo
                    videoUrl={videoUrl}
                    aspectRatio="56.25%"
                    alt={`Testimonial video ${index + 1}`}
                    loadOnClickOnly={false}
                    autoplayOnVisible={false}
                    className="rounded-2xl"
                />
              </div>
              ))}
            </div>
          </ConditionalScrollReveal>

          <ConditionalScrollReveal delay={300} isMobile={isMobile}>
            {isMobile ? (
              <div className="text-center space-y-4">
                <p className="text-xl font-black text-white mb-4">
                  תשאיר כאן פרטים 👇
                </p>
                <button
                  onClick={handleCTAClick}
                  className="bg-gradient-to-r from-red-600 to-red-700 text-white w-full py-4 rounded-xl text-lg font-bold shadow-xl"
                >
                  אני רוצה להשאיר פרטים
                </button>
              </div>
            ) : (
              <div className="text-center">
                <div className={`bg-gradient-to-br from-gray-800/90 to-gray-900/90 backdrop-blur-sm border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl max-w-3xl mx-auto`}>
                  <p className="text-2xl md:text-3xl font-black text-white mb-8">
                    תשאיר כאן פרטים 👇
                  </p>
              <button
                onClick={handleCTAClick}
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 transition-all duration-300 hover:shadow-red-600/50 hover:scale-105 text-white px-10 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-2xl font-bold shadow-2xl transform"
              >
                    אני רוצה להשאיר פרטים
              </button>
            </div>
              </div>
            )}
          </ConditionalScrollReveal>
        </div>
      </section>

      {/* Sticky Footer */}
      {showFooter && (
        <div className={`fixed bottom-0 left-0 right-0 bg-gradient-to-r from-red-800 to-red-900 ${isMobile ? 'border-t-2' : 'border-t-4'} border-red-600 shadow-2xl z-50 animate-in slide-in-from-bottom duration-300`} dir="rtl">
          <div className={`container mx-auto px-4 ${isMobile ? 'py-2' : 'py-4'}`}>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-right">
                <p className={`${isMobile ? 'text-sm' : 'text-xl md:text-2xl'} font-black text-white`}>
                  בדיקת התאמה ללא התחייבות
                </p>
              </div>
              <button
                onClick={handleCTAClick}
                className={`bg-white ${isMobile ? 'text-base px-4 py-2' : 'hover:bg-gray-100 transition-all duration-300 text-xl md:text-2xl px-8 py-4'} text-red-800 rounded-xl font-bold shadow-xl whitespace-nowrap`}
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
