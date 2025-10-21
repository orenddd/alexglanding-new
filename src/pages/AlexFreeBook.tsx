import { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";

const AlexFreeBook = () => {
  const [showFooter, setShowFooter] = useState(false);

  const handleCTAClick = () => {
    window.location.href = "https://secure.cardcom.solutions/e/FXbGEeoQGEeuctlxDmv2Mw";
  };

  useEffect(() => {
    const handleScroll = () => {
      // Get the section 2 element position
      const section2 = document.querySelector('section:nth-of-type(2)');
      if (section2) {
        const section2Bottom = section2.getBoundingClientRect().bottom;
        // Show footer when scrolled past section 2
        setShowFooter(section2Bottom < 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-red-600 py-4 text-center shadow-lg" dir="rtl">
        <h1 className="text-2xl md:text-5xl font-black text-white">
          מבצע מיוחד לזמן מוגבל!
        </h1>
      </header>

      {/* Hero Section with Curved Background */}
      <section className="relative py-16 px-4 overflow-hidden" dir="rtl">
        {/* Curved Background Element */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-gray-800/30 to-transparent"></div>
        <div 
          className="absolute top-0 left-0 w-full h-96"
          style={{
            background: 'radial-gradient(ellipse at top, rgba(75, 75, 75, 0.3) 0%, transparent 70%)'
          }}
        ></div>

        <div className="container mx-auto max-w-5xl relative z-10">
          {/* Main Heading - Centered */}
          <ScrollReveal delay={100}>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-6xl font-bold leading-tight mb-8">
                איך הפכתי מילד חסר ביטחון שאף אחד לא האמין בו
                לאיש עסקים <span className="text-red-600 font-extrabold">שמגלגל מיליוני שקלים בשנה?</span>
              </h2>
            </div>
          </ScrollReveal>

          {/* Hero Content with Image and Text */}
          <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
            {/* Text Content - Right Side */}
            <ScrollReveal delay={200}>
              <div className="space-y-8 text-center md:text-right md:order-2">
                <div>
                  {/* Animated line above */}
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent animate-pulse mb-8"></div>
                  
                  <p className="text-2xl md:text-5xl mb-10 leading-relaxed">
                    לזמן מוגבל בלבד:<br className="md:hidden" />
                    <span className="text-red-600"> שלמו רק עלות משלוח </span>
                    <span className="text-red-600 font-black underline">וקבלו את הספר בחינם לגמרי!</span>
                  </p>
                  
                  {/* Animated underline */}
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent animate-pulse mb-8"></div>

                  {/* Red border badge (no background) */}
                  <div className="border-4 border-red-600 rounded-2xl p-6 shadow-2xl mb-8">
                    <p className="text-xl md:text-2xl font-bold leading-relaxed text-white text-center md:text-right">
                      בספר <span className="font-black text-red-600">אלכס גורבצ׳וב</span> חושף איך גם אתה יכול<br />
                      להכניס <span className="font-black">עשרות אלפי שקלים בחודש</span><br />
                      גם אם לא עשית ״תואר״ או ״תעודה״
                    </p>
                  </div>

                  {/* Logo below text */}
                  <div className="flex justify-center md:justify-end">
                    <img 
                      src="https://lp.alexgorbachov.co.il/wp-content/uploads/2023/11/%D7%9C%D7%95%D7%92%D7%95-%D7%90%D7%95%D7%A7%D7%98%D7%95%D7%91%D7%A8-%D7%90%D7%95%D7%A8%D7%9A-small-.webp" 
                      alt="אלכס גורבצ'וב לוגו" 
                      className="h-16 md:h-20"
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Book Image with Quote - Left Side */}
            <ScrollReveal delay={200}>
              <div className="flex flex-col items-center md:order-1 gap-4">
                <img 
                  src="/lovable-uploads/הספר-עותק.png" 
                  alt="ספר מצאתי מפת הזהב" 
                  className="max-w-full h-auto rounded-lg shadow-2xl"
                />
                <p className="text-lg md:text-xl font-medium text-gray-300 italic text-center leading-relaxed -rotate-2">
                  "מילד שאף אחד לא האמין בו,<br />למומחה שעזר לאלפי אנשים<br />להרוויח עשרות אלפי שקלים"
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* CTA Button */}
          <ScrollReveal delay={300}>
            <div className="flex flex-col items-center gap-4">
              <button
                onClick={handleCTAClick}
                className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-4xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
              >
                אלכס אני רוצה את הספר בחינם!
              </button>
              <p className="text-xl md:text-2xl font-semibold text-red-500">
                (נשארו עוד 167 עותקים בלבד)
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2 - Success Story */}
      <section 
        className="py-16 px-4 bg-white bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: "url('/lovable-uploads/Untitled-design-47.webp')" }}
        dir="rtl"
      >
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h2 className="text-3xl md:text-5xl font-black text-center mb-12 leading-tight text-black">
              בספר תגלו איך הצלחתי
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="border-2 border-red-600 rounded-3xl p-8 md:p-12 mb-12 shadow-2xl">
              <div className="space-y-6 text-right">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">👈</span>
                  <p className="text-2xl md:text-3xl font-bold text-black">
                    לקנות בית בלי משכנתא,
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-4xl">👈</span>
                  <p className="text-2xl md:text-3xl font-bold text-black">
                    להוציא את אמא שלי לפנסיה מוקדמת
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-4xl">👈</span>
                  <p className="text-2xl md:text-3xl font-bold text-black">
                    ולהפוך מילד חסר ביטחון לאיש עסקים שמגלגל מיליוני שקלים
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <h3 className="text-3xl md:text-4xl font-black text-center mb-10 text-red-600">
              ולהפוך למנטור היחיד בארץ ש:
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="border-2 border-red-600 rounded-3xl p-8 md:p-12 mb-12 shadow-2xl">
              <div className="space-y-6 text-right">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">✅</span>
                  <p className="text-2xl md:text-3xl font-bold text-black">
                    מילא אולמות של 500 איש בהרצאה בתחום המכירות
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-4xl">✅</span>
                  <p className="text-2xl md:text-3xl font-bold text-black">
                    לימד מעל 11,752 בוגרים שכבר משתמשים בשיטה
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-4xl">✅</span>
                  <p className="text-2xl md:text-3xl font-bold text-black">
                    עוזר לאנשים להרוויח עשרות אלפי שקלים בחודש! 
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={500}>
            <p className="text-3xl md:text-4xl font-bold text-center mb-12 leading-relaxed text-black">
              והיום? <span className="text-red-600">הדרך שלי יכולה להיות ההשראה שלך.</span>
            </p>
          </ScrollReveal>

          {/* CTA Button 2 */}
          <ScrollReveal delay={600}>
            <div className="flex flex-col items-center gap-4">
              <button
                onClick={handleCTAClick}
                className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-4xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
              >
                תשלח לי את הספר דחוף!
              </button>
              <p className="text-xl md:text-2xl font-semibold text-red-500">
                (נשארו עוד 167 עותקים בלבד)
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Book Description Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          
          {/* Video and Text Section */}
          <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
            
            {/* Text Content - Left Side */}
            <ScrollReveal delay={50}>
              <div className="text-center md:text-right md:order-2">
                <h3 className="text-3xl md:text-4xl font-black text-white mb-8">
                  מה תלמדו בספר?
                </h3>
                
                <ul className="space-y-4 text-xl md:text-2xl text-white text-right mb-8">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✓</span>
                    <span>איך להפוך לאומן מכירות בתחומכם</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✓</span>
                    <span>איך לייצר מגרש משחקים אישי רגשי</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✓</span>
                    <span>למה כדאי לדבר פחות – וכך למכור יותר</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✓</span>
                    <span>למה בישראל קשה יותר למכור – ואיך להתגבר על המכשול הזה</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✓</span>
                    <span>איך לגעת בכאב ברמה עמוקה</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✓</span>
                    <span>איך לנצל את מבנה המוח לניווט בחירה "לא רציונלית" על מנת לייצר עסקה</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 text-2xl">✓</span>
                    <span>ועוד…</span>
                  </li>
                </ul>

                {/* CTA Button */}
                <div className="flex flex-col items-center md:items-end gap-4">
                  <button
                    onClick={handleCTAClick}
                    className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 md:px-12 md:py-8 rounded-2xl text-xl md:text-3xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
                  >
                    אלכס אני רוצה את הספר בחינם
                  </button>
                  <p className="text-lg md:text-xl text-red-400">
                    (שלמו רק עלות משלוח)
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Video Section - Phone Frame - Right Side */}
            <ScrollReveal delay={100}>
              <div className="flex justify-center md:order-1">
                <div className="relative max-w-sm w-full">
                  {/* Arrow and Text Indicator */}
                  <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 flex items-center gap-2 z-20">
                    <div className="animate-bounce">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                    <p className="text-lg md:text-xl font-bold text-red-500 whitespace-nowrap">
                      תפעילו רמקולים ותראו את הסרטון הזה
                    </p>
                  </div>

                  {/* Phone Frame */}
                  <div className="relative bg-black rounded-[3rem] p-3 shadow-2xl border-8 border-gray-800">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-black rounded-b-3xl z-10"></div>
                    
                    {/* Screen */}
                    <div className="relative bg-white rounded-[2.5rem] overflow-hidden">
                      <div style={{ aspectRatio: "9/16" }}>
                        <iframe
                          src="https://player.vimeo.com/video/858947763?title=0&byline=0&portrait=0"
                          className="w-full h-full"
                          frameBorder="0"
                          allow="autoplay; fullscreen; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      </div>
                    </div>
                    
                    {/* Power Button */}
                    <div className="absolute right-0 top-24 w-1 h-16 bg-gray-700 rounded-l"></div>
                    
                    {/* Volume Buttons */}
                    <div className="absolute left-0 top-20 w-1 h-10 bg-gray-700 rounded-r"></div>
                    <div className="absolute left-0 top-32 w-1 h-10 bg-gray-700 rounded-r"></div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

          </div>

          <ScrollReveal delay={100}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-16 shadow-2xl">
              <div className="space-y-8 text-right">
                <p className="text-xl md:text-2xl text-white leading-relaxed">
                  <span className="font-black text-red-500">הזאב מפתח תקווה</span> הוא הספר הראשון והיחיד מסוגו בעברית שילמד אתכם כל מה שצריך לדעת על מכירה עמוקה, השפעה ותקשורת - הכלי החזק ביותר בעולם - שיכול להוביל להצלחה כל מותג באשר הוא.
                </p>
                
                <p className="text-xl md:text-2xl text-white leading-relaxed">
                  הספר <span className="font-black text-red-500">הזאב מפתח תקווה</span> מהווה מדריך מעשי ומקיף בעולם המכירות ונכתב לא רק עבור "אנשי מכירות" אלא עבור כל אדם אשר משימתו להיות יותר טוב מאשר היה אתמול, ביטחון עצמי, תקשורת, העברת מסר, עמידה על דעתכם, הקשבה והכלה של הצד השני, הבנה בריאה מתי נסגרת עסקה ואיך אפשר (כמעט) תמיד ליצור Match בין קונה למוכר.
                </p>
                
                <p className="text-xl md:text-2xl text-white leading-relaxed">
                  סיפור ההשראה של אלכס מוכיח ברמה העמוקה ביותר שכל התוצאות שלנו, הן החיוביות והן השליליות, הן כולן בידינו וביכולתנו לשנות את המציאות שאנו חיים בה במהירות רבה יותר ממה שאנחנו חושבים, התהליך מצריך רצון רב - אך התוצאה שווה זאת בהחלט.
                </p>
                
                <div className="border-t-2 border-red-600 pt-8 mt-8">
                  <p className="text-2xl md:text-3xl text-red-500 italic font-bold text-center leading-relaxed">
                    "מהרגע שאני זוכר את עצמי, ידעתי שאני הולך להצליח בענק ולהרוויח כסף. לא היה לי מושג איך זה הולך לקרות, אבל ידעתי שזה יקרה"
                  </p>
                  <p className="text-xl md:text-2xl text-white text-center mt-4 font-bold">
                    - א. גורבצ'וב
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
          
        </div>
      </section>

      {/* Book Testimonials Section */}
      <section className="py-20 px-4 bg-black" dir="rtl">
        <div className="container mx-auto max-w-7xl">
          
          {/* Title */}
          <ScrollReveal delay={100}>
            <h2 className="text-3xl md:text-5xl font-black text-center text-white mb-16 leading-tight">
              מה אומרים על הספר?
            </h2>
          </ScrollReveal>

          {/* Video Grid - First Row */}
          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              
              {/* Video 1 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/1129260859?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 2 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/1129261019?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 3 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/1129260983?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 4 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/1129260897?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

            </div>
          </ScrollReveal>

          {/* Video Grid - Second Row */}
          <ScrollReveal delay={300}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Video 5 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/1129260912?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 6 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/1129260943?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 7 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/1129260821?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 8 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/1129260792?title=0&byline=0&portrait=0"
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

      {/* Highlighted Success Rate Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-black to-red-950" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="bg-gradient-to-br from-red-800 to-red-900 border-4 border-red-500 rounded-3xl p-8 md:p-16 shadow-2xl">
              <h2 className="text-2xl md:text-7xl font-black text-center leading-tight text-white">
                מעל ל89% הצלחה לשיטת המכירות שמכניסה
                לבעלי עסקים ולאנשי מכירות עשרות אלפי שקלים בחודש!
              </h2>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* New Section with Background Image */}
      <section 
        className="relative py-20 px-4 bg-black"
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
                "למה הרבה אנשים מוכשרים לא מצליחים להגיע לאן<br />
                שהם באמת יכולים להגיע?"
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

      {/* Section 3 - The Painful Truth & Vision */}
      <section className="py-20 px-4 bg-black" dir="rtl">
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

          {/* WhatsApp Collage Image */}
          <ScrollReveal delay={150}>
            <div className="flex justify-center mb-12">
              <img 
                src="https://alexgorbachov.co.il/wp-content/uploads/2023/05/%D7%A7%D7%95%D7%9C%D7%90%D7%96-%D7%95%D7%95%D7%98%D7%A1%D7%90%D7%A4.png"
                alt="קולאז' המלצות"
                className="max-w-full h-auto rounded-2xl shadow-2xl"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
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

          {/* Two Cards Side by Side */}
          <ScrollReveal delay={300}>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Card 1 - Business Owners */}
              <div className="bg-gray-900 border-2 border-red-600 rounded-2xl p-8 shadow-2xl">
                <h4 className="text-2xl md:text-3xl font-bold text-red-600 mb-6">
                  אם אתה כבר בעל עסק או איש מכירות:
                </h4>
                <div className="space-y-4 text-lg md:text-xl text-white leading-relaxed">
                  <p>אתה יודע בדיוק מה להגיד ומה לעשות במהלך השיחה בלי לאבד את הלקוח ובלי שהלקוח מאבד אותך</p>
                  <p>ובסוף השיחה אתה סוגר עסקאות של 5 ספרות בקלות ובביטחון ואפילו בוואן שואט!</p>
                  <p>בלי פולואפ ובלי חארטות של תן לי לחשוב על זה</p>
                  <p>הלקוחות רואים בך חבר שמאמינים בו וסומכים עליו ומתרגשים לצאת לדרך ביחד</p>
                  <p className="font-bold">והכי חשוב - אתה בוחר עם מי לעבוד, במקום לקחת כל לקוח שלא מתאים לעסק שלך</p>
                </div>
              </div>

              {/* Card 2 - Beginners */}
              <div className="bg-gray-900 border-2 border-red-600 rounded-2xl p-8 shadow-2xl">
                <h4 className="text-2xl md:text-3xl font-bold text-red-600 mb-6">
                  אם עדיין לא התחלת:
                </h4>
                <div className="space-y-4 text-lg md:text-xl text-white leading-relaxed">
                  <p>יש לך את הכלים איך לדבר עם כל בן אדם ולהשפיע עליו לעשות כל מה שאתה רוצה שהוא יעשה</p>
                  <p>אם זה הבוס בעבודה שיתן לך העלאה במשכורת או תנאים טובים יותר</p>
                  <p>ואם זאת הבחורה שאתה מפחד להתחיל איתה תדע בדיוק מה להגיד כדי שהיא תרצה רק אותך</p>
                  <p>אתה מוצא דרכים והזדמנויות שהיו לך כל הזמן מול העיניים לעשות הרבה יותר כסף בהרבה פחות עבודה</p>
                  <p>אתה מרגיש ביטחון מלא להציג את עצמך בכל מקום ובכל זמן לא רק במקום שנוח לך</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Centered Bottom Section */}
          <ScrollReveal delay={400}>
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

      {/* Special CTA Section */}
      <section 
        className="py-20 px-4 bg-white bg-cover bg-center bg-no-repeat" 
        style={{ backgroundImage: "url('/lovable-uploads/Untitled-design-47.webp')" }}
        dir="rtl"
      >
        <div className="container mx-auto max-w-6xl">
          
          {/* Top Section with Image and Text Side by Side */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            
            {/* Book Image - Left Side */}
            <ScrollReveal delay={100}>
              <div className="flex justify-center md:order-1">
                <img 
                  src="/lovable-uploads/הספר-עותק.png" 
                  alt="ספר מצאתי מפת הזהב" 
                  className="max-w-full h-auto"
                />
              </div>
            </ScrollReveal>

            {/* Text and CTA - Right Side */}
            <ScrollReveal delay={150}>
              <div className="text-center md:text-right md:order-2">
                <h2 className="text-2xl md:text-5xl font-black text-black mb-8 leading-tight">
                  אז כדי לעזור לך לעשות את הצעד הראשון (וכנראה הכי חשוב!)
                </h2>
                <p className="text-xl md:text-4xl font-bold text-black mb-4 leading-relaxed">
                  החלטתי שאין לך יותר תירוצים -
                </p>
                <p className="text-2xl md:text-5xl font-black text-red-600 mb-4">
                  כי את הספר אתה מקבל ממני בחינם לגמרי.
                </p>
                <p className="text-xl md:text-4xl font-bold text-black line-through mb-8">
                  במקום 247 ש״ח
                </p>
                
                {/* CTA Button */}
                <div className="flex flex-col items-center md:items-end gap-4">
                  <button
                    onClick={handleCTAClick}
                    className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-4xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
                  >
                    אני רוצה את הספר בחינם!
                  </button>
                  <p className="text-xl md:text-2xl font-semibold text-red-500">
                    (נשארו עוד 167 עותקים בלבד)
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Content Title */}
          <ScrollReveal delay={200}>
            <div className="mb-12">
              <h3 className="text-3xl md:text-4xl font-black text-black text-center">
                מה שתגלה בספר "הזאב מפתח תקווה"<br />
                הולך לשנות לך את הגישה לחיים:
              </h3>
            </div>
          </ScrollReveal>

          {/* Three Cards for Book Content */}
          <ScrollReveal delay={300}>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              
              {/* Card 1 */}
              <div className="bg-gray-50 border-2 border-red-600 rounded-2xl p-6 shadow-xl">
                <h4 className="text-2xl md:text-3xl font-bold text-red-600 mb-6 text-center">
                  אומנות השכנוע וההשפעה
                </h4>
                <ul className="space-y-4 text-base md:text-lg text-black">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>הדרך המדויקת לשכנוע והשפעה בכל תחום הנוסחה שגורמת לאנשים להגיד "כן" – בכל פעם</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>שלושת המשפטים שהופכים כל שיחה להזדמנות</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>הטריגר הפסיכולוגי שגורם לאנשים לרצות ללכת איתך דרך</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>טכניקת המראה הרגשית שגורמת לאנשים להתאהב בך תוך 3 דקות</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>הדרך לגרום לכל אדם להרגיש שאתה מבין אותו טוב יותר מכולם</span>
                  </li>
                </ul>
              </div>

              {/* Card 2 */}
              <div className="bg-gray-50 border-2 border-red-600 rounded-2xl p-6 shadow-xl">
                <h4 className="text-2xl md:text-3xl font-bold text-red-600 mb-6 text-center">
                  ביטחון עצמי וכריזמה
                </h4>
                <ul className="space-y-4 text-base md:text-lg text-black">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>איך להפוך כל פחד לכוח מניע</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>הסוד להקרין ביטחון וכריזמה שאי אפשר להתעלם ממנה</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>הדרך להפוך דחייה להזדמנות – בכל פעם</span>
                  </li>
                </ul>
              </div>

              {/* Card 3 */}
              <div className="bg-gray-50 border-2 border-red-600 rounded-2xl p-6 shadow-xl">
                <h4 className="text-2xl md:text-3xl font-bold text-red-600 mb-6 text-center">
                  מכירות שמייצרות הכנסה אמיתית
                </h4>
                <ul className="space-y-4 text-base md:text-lg text-black">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>המודל המדעי למכירות של 6 ספרות</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>איך לגרום לאנשים להתחנן לשלם לך יותר</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>הנוסחה הסודית שהופכת כל שירות למוצר פרימיום</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 mt-1">•</span>
                    <span>הדרך לסגור עסקאות של אלפי שקלים בשיחה אחת</span>
                  </li>
                </ul>
              </div>

            </div>
          </ScrollReveal>

          {/* CTA Button */}
          <ScrollReveal delay={400}>
            <div className="flex flex-col items-center gap-4">
              <button
                onClick={handleCTAClick}
                className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-4xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
              >
                כן! אני רוצה את הספר עכשיו!
              </button>
              <p className="text-xl md:text-2xl font-semibold text-red-500">
                (נשארו עוד 167 עותקים בלבד)
              </p>
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-black" dir="rtl">
        <div className="container mx-auto max-w-7xl">
          
          {/* Title */}
          <ScrollReveal delay={100}>
            <h2 className="text-2xl md:text-5xl font-black text-center text-white mb-12 leading-tight">
              אל תאמין לי - תקשיב למי שכבר שינה את החיים שלו עם השיטה
            </h2>
          </ScrollReveal>

          {/* Aviv Tomer Quote */}
          <ScrollReveal delay={150}>
            <div className="bg-gradient-to-br from-red-900 to-red-950 border-4 border-red-600 rounded-3xl p-8 md:p-12 mb-16 shadow-2xl">
              <p className="text-xl md:text-2xl text-white leading-relaxed mb-6 text-center">
                "הקמתי הרבה עסקים בחיי, ביניהם 2 חברות בע״מ.<br />
                לקח לי יותר מ-8 שנים להבין איפה לשים את הפוקוס שלי ואיך להכיל<br />
                אנשים, עסקים, מכירות והצלחה.<br />
                <span className="font-black text-red-400">אלכס אשף המכירות הכי גדול בישראל,</span><br />
                <span className="font-black text-red-400">ללא כל צל של ספק,</span><br />
                <span className="font-black text-red-400">הוא מס׳ 1 בתחומו והספר שהוא כתב הוא יצירת אומנות</span><br />
                שתחסוך לכם את כל השנים האלה"
              </p>
              <p className="text-lg md:text-xl text-red-300 font-bold text-center">
                אביב תומר - סמנכ״ל ויועץ שיווק
              </p>
            </div>
          </ScrollReveal>

          {/* Video Grid - First Row */}
          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              
              {/* Video 1 - דין */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-24 flex items-center justify-center">
                  <p>דין:<br />"אני שנים בעולם המכירות, ורק כאן הכפלתי ושילשתי את המכירות שלי"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996875?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 2 - רותם */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-24 flex items-center justify-center">
                  <p>רותם:<br />"הכי פשוט שיש, 15,000 בשבוע משיחות של 20 דק' בטלפון"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921997024?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 3 - לאון */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-24 flex items-center justify-center">
                  <p>לאון:<br />"שבוע מעפן, 55 אלף ועוד 35 אלף לפני יומיים"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996791?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 4 - נתנאל */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-24 flex items-center justify-center">
                  <p>נתנאל:<br />"אני בא עם ביטחון, ממוקד, אי אפשר לחרטט אותי"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921997034?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

            </div>
          </ScrollReveal>

          {/* Video Grid - Second Row */}
          <ScrollReveal delay={300}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Video 5 - שמילי */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-24 flex items-center justify-center">
                  <p>שמילי:<br />"44 אלף שקל עסקאות בשבוע, לפני זה הייתי על 10 אלף בחודש"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996854?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 6 - שני */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-24 flex items-center justify-center">
                  <p>שני:<br />"לא האמנתי שאני יכולה לסגור 7,000 שקל ב-20 דק בשיחה אחת"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996948?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 7 - מתן */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-24 flex items-center justify-center">
                  <p>מתן:<br />"סגרנו עסקאות מטורפות, שנים שזה לא קרה"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921997002?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 8 - אורי */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl">
                <div className="text-white text-base md:text-lg text-center p-4 bg-red-900 h-24 flex items-center justify-center">
                  <p>אורי:<br />"אם החלטת להקים עסק, אז החיים שלך תלויים במכירות שלך"</p>
                </div>
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996899?title=0&byline=0&portrait=0"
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

      {/* New Section - Book Content */}
      <section className="py-20 px-4 bg-white" dir="rtl">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal delay={100}>
            <div className="grid md:grid-cols-2 gap-12 items-center bg-gradient-to-br from-gray-900 to-black border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl">
              
              {/* Book Image - Left Side */}
              <div className="flex justify-center md:order-1">
                <div className="relative">
                  {/* Gold Badge */}
                  <div className="absolute -top-6 -right-6 bg-gradient-to-br from-yellow-400 to-yellow-600 text-black px-6 py-3 rounded-full shadow-2xl border-4 border-yellow-300 z-10">
                    <p className="text-sm md:text-base font-black">BEST SELLER</p>
                  </div>
                  <img 
                    src="/lovable-uploads/הספר-עותק.png" 
                    alt="ספר הזאב מפתח תקווה" 
                    className="max-w-full h-auto rounded-lg shadow-2xl"
                  />
                </div>
              </div>

              {/* Text Content - Right Side */}
              <div className="text-center md:text-right md:order-2">
                {/* Top Label */}
                <div className="inline-block bg-red-600 px-6 py-3 rounded-full mb-6">
                  <p className="text-xl md:text-2xl font-bold text-white">
                    הספר שילמד גם אותך:
                  </p>
                </div>
                
                {/* Main Headline */}
                <h3 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
                  איך הכנסתי <span className="text-red-500">4 מיליון שקל</span> במכירות - והפכתי למהנדס המכירות של ישראל
                </h3>
                
                {/* Subheadline */}
                <p className="text-2xl md:text-3xl font-bold text-white mb-4 leading-relaxed">
                  הספר שילמד אותך שמכירות זה מדע מדויק!
                </p>
                
                <p className="text-xl md:text-2xl text-red-400 font-bold mb-6">
                  ומי שבאמת יודע למכור - לנצח יהיה עשיר בלי דאגות.
                </p>
                
                <div className="border-t-2 border-red-600 pt-6 mt-6">
                  <p className="text-lg md:text-xl text-gray-300 mb-8">
                    ליווי עסקאות פרימיום, נדל״ן, ועוד
                  </p>
                  
                  {/* CTA Button */}
                  <button
                    onClick={handleCTAClick}
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-6 md:px-12 md:py-8 rounded-2xl text-xl md:text-3xl font-black transition-all duration-300 shadow-2xl border-2 border-red-400 w-full md:w-auto"
                  >
                    לקבלת הספר בחינם לחץ כאן &gt;&gt;
                  </button>
                  <p className="text-lg md:text-xl text-red-400 font-bold mt-4">
                    שלם רק על המשלוח 39.99 ש״ח
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final Call to Action Section */}
      <section 
        className="py-20 px-4 bg-white bg-cover bg-center bg-no-repeat pb-32" 
        style={{ backgroundImage: "url('/lovable-uploads/Untitled-design-47.webp')" }}
        dir="rtl"
      >
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal delay={100}>
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border-2 border-red-600">
              <div className="space-y-6 text-center">
                <p className="text-2xl md:text-3xl text-black leading-relaxed">
                  אם הגעת עד לכאן ועדיין לא לחצת על הכפתור הענק והבולט למטה, יש שתי אפשרויות:<br />
                  או שאתה לא באמת רוצה שינוי, או שאתה מנסה לשכנע את עצמך ש"עוד לא הזמן".
                </p>
                
                <p className="text-2xl md:text-3xl font-bold text-black leading-relaxed">
                  אבל האמת? <span className="text-red-600">לא יהיה זמן מושלם יותר מזה.</span><br />
                  כל יום שאתה דוחה את ההחלטה הזאת זה עוד יום שאתה נשאר באותו מקום.
                </p>
                
                <p className="text-2xl md:text-3xl text-black leading-relaxed">
                  זה לא סתם ספר. <span className="font-bold text-red-600">זו הזדמנות אמיתית לשנות את הדרך שבה אתה חושב, מדבר ומרוויח.</span><br />
                  והיא נמצאת במרחק לחיצה אחת.
                </p>
              </div>
              
              {/* Final CTA Button */}
              <div className="flex justify-center mt-12">
                <button
                  onClick={handleCTAClick}
                  className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-4xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
                >
                  אני רוצה את הספר עכשיו &gt;&gt;
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Sticky Footer - Shows after Section 2 */}
      {showFooter && (
        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-r from-red-800 to-red-900 border-t-4 border-red-600 shadow-2xl z-50 animate-in slide-in-from-bottom duration-300" dir="rtl">
          <div className="container mx-auto px-4 py-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-right">
                <p className="text-xl md:text-2xl font-black text-white">
                  קבל את הספר בחינם! שלם רק עלות משלוח
                </p>
                <p className="text-sm md:text-base text-red-200">
                  נשארו עוד 167 עותקים בלבד
                </p>
              </div>
              <button
                onClick={handleCTAClick}
                className="bg-white hover:bg-gray-100 text-red-800 px-8 py-4 rounded-xl text-xl md:text-2xl font-bold transition-all duration-300 shadow-xl whitespace-nowrap"
              >
                אני רוצה את הספר!
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AlexFreeBook;
