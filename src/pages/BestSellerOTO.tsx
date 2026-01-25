import React, { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { useIsMobile } from "@/hooks/use-mobile";
import LazyBunnyVideo from "@/components/LazyBunnyVideo";
import MultiStepForm from "@/components/MultiStepForm";
import { Input } from "@/components/ui/input";

const BestSellerOTO = () => {
  const isMobile = useIsMobile();
  const [showForm, setShowForm] = useState(false);
  const [userData, setUserData] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes timer
  const [isRedirecting, setIsRedirecting] = useState(false);
  const [redirectCountdown, setRedirectCountdown] = useState(5);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: ''
  });

  useEffect(() => {
    if (isRedirecting) {
      setFormData({
        name: userData.name || userData.userName || userData['שם'] || '',
        phone: userData.phone || userData.userPhone || userData['טלפון'] || '',
        email: userData.email || userData.userEmail || userData['אימייל'] || ''
      });
    }
  }, [isRedirecting, userData]);

  const getTrainingUrl = (data: any) => {
    const baseUrl = "https://guide-nashine-git-main-orends-projects.vercel.app/training/a1b462fc-5458-4811-bdb2-3ad27ce962e9";
    
    // Extract parameters from data
    const name = data.name || data.userName || data['שם'] || '';
    const phone = data.phone || data.userPhone || data['טלפון'] || '';
    const email = data.email || data.userEmail || data['אימייל'] || '';

    const params = new URLSearchParams();
    if (name) params.append('name', name);
    if (phone) params.append('phone', phone);
    if (email) params.append('email', email);

    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  };

  const handleConfirmDetails = async () => {
    try {
      await fetch("https://hook.eu1.make.com/apg7sroa6joigv5biq4f5uucdwjpkma5", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source: "BestSellerOTO_Confirm",
          ...userData,
          ...formData,
          timestamp: new Date().toISOString(),
        }),
        keepalive: true
      });
      window.location.href = getTrainingUrl(formData);
    } catch (error) {
      console.error("Error sending to webhook:", error);
      window.location.href = getTrainingUrl(formData);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const data: Record<string, string> = {};
    for (const [key, value] of searchParams.entries()) {
      data[key] = value;
    }
    setUserData(data);
  }, []);

  const handleCTAClick = async () => {
    setIsRedirecting(true);
  };

  const handleSkipClick = () => {
    window.location.href = getTrainingUrl(userData);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-assistant selection:bg-red-600/30" dir="rtl">
      {/* Urgency Header */}
      <div className="bg-red-600 text-white py-2 px-4 text-center text-sm md:text-base font-bold sticky top-0 z-[100] animate-pulse">
        ⚠️ הצעה חד פעמית - אל תרענן את הדף, ההצעה תעלם בעוד {formatTime(timeLeft)} דקות
      </div>

      {/* Decorative background blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-red-900/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-yellow-900/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Header / OTO Notice */}
      <section className="relative py-16 md:py-24 px-4 overflow-hidden border-b border-white/5">
        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <ScrollReveal>
            <div className="inline-block bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-black mb-6 animate-bounce">
              כמעט סיימנו! הנה השיעור שלך...
            </div>
            <h1 className="text-3xl md:text-6xl font-black mb-8 leading-[1.1] tracking-tight text-white">
              נרשמת לקבל את השיעור במתנה <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">לטיפול בהתנגדויות</span>
            </h1>
            <p className="text-xl md:text-3xl font-medium text-gray-400 max-w-3xl mx-auto leading-relaxed">
              ועוד רגע אני אקח אותך לשם…
              <br />
              <span className="text-white font-bold mt-4 block underline decoration-red-600 underline-offset-8">אבל רגע לפני זה, יש משהו שאתה חייב לדעת.</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 px-4 relative">
        <div className="container mx-auto max-w-4xl relative z-10">
          <ScrollReveal delay={100}>
            <div className="relative group mb-20">
              {/* Massive Glow Background */}
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              
              {/* Combined Master Card */}
              <div className="relative bg-[#0a0a0a] border border-white/10 p-8 md:p-16 rounded-[3rem] shadow-2xl space-y-12">
                <div className="space-y-8 text-xl md:text-3xl leading-relaxed text-right">
                  <p className="text-gray-300">
                    טיפול בהתנגדויות הוא רק <span className="text-white font-black">חלק קטן</span> מתוך היכולת הקריטית של סגירת עסקאות לעסק שלך. 
                  </p>
                  
                  <div className="bg-white/5 border-r-4 border-red-600 p-8 md:p-10 rounded-2xl">
                    <p className="text-white">
                      אני יודע את זה כי <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500 font-black">אני מוכר במעל 6 מיליון שקל בשנה</span> ואני יודע באופן ודאי שכל אחד יכול לעשות את זה כי הכשרתי מאות אנשי מכירות בשנים האחרונות ועזרתי למאות בעלי עסקים למכור יותר.
                    </p>
                  </div>

                  <div className="pt-8">
                    <p className="font-black text-2xl md:text-4xl leading-tight mb-8">
                      הדרך שאנחנו עושים את זה היא על ידי התוכנית המובילה בישראל:
                    </p>
                    <div className="text-center md:text-right">
                      <span className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-red-500 to-yellow-500 block mb-6 tracking-tighter">
                        ״BEST SELLER"
                      </span>
                      <p className="text-gray-400 text-xl md:text-3xl font-medium">
                        התוכנית שתיתן לך את כל מה שאתה צריך כדי לסגור יותר לקוחות.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Main Video Section */}
          <ScrollReveal delay={200}>
            <div className="mb-20">
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-red-600"></div>
                <p className="text-xl md:text-3xl font-black text-white italic px-4 whitespace-nowrap">בוא תראה מה יש לבוגרי התוכנית:</p>
                <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-red-600"></div>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-4 bg-red-600/20 blur-[60px] rounded-full opacity-50 group-hover:opacity-100 transition duration-1000"></div>
                <div className="relative rounded-[2rem] overflow-hidden shadow-[0_0_50px_rgba(220,38,38,0.2)] border-4 border-white/10 aspect-video group-hover:border-red-600/30 transition-all duration-500">
                  <iframe 
                    src="https://iframe.mediadelivery.net/embed/553656/c596a359-a5a2-47ea-ab73-b3d97f93b26f?autoplay=true&loop=false&muted=true&preload=true&responsive=true" 
                    loading="lazy" 
                    className="absolute top-0 left-0 w-full h-full border-0"
                    allow="accelerometer;gyroscope;autoplay;encrypted-media;picture-in-picture;" 
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal delay={300}>
            <div className="flex flex-col items-center space-y-8 mb-24">
              <button 
                onClick={handleCTAClick}
                className="group relative w-full md:w-auto"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 animate-pulse-glow transition duration-1000"></div>
                <div className="relative px-12 py-8 bg-red-600 hover:bg-red-500 text-white text-2xl md:text-4xl font-black rounded-2xl transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-4">
                  <span>אני אשמח לקבל פרטים על התוכנית</span>
                  <span className="text-3xl">🔥</span>
                </div>
              </button>
              
              <button 
                onClick={handleSkipClick}
                className="text-gray-400 hover:text-white transition-all text-xl font-bold hover:underline underline-offset-8 bg-white/5 px-8 py-4 rounded-2xl border border-white/10 hover:bg-white/10"
              >
                לא, אני מוותר על הכל. קח אותי לשיעור החינמי.
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-4 relative overflow-hidden bg-white/5 backdrop-blur-sm border-y border-white/10">
        <div className="container mx-auto max-w-7xl relative z-10">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="text-red-500 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Social Proof</span>
              <h2 className="text-4xl md:text-7xl font-black text-white mb-8">
                הנה עוד ״קצת״ עדויות <br />
                <span className="text-gray-500">מבעלי עסקים בדיוק כמוך:</span>
              </h2>
              <div className="w-32 h-2 bg-gradient-to-r from-red-600 to-yellow-600 mx-auto rounded-full"></div>
            </div>
          </ScrollReveal>

          {/* Featured Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-20">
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
                <div className="absolute -top-6 -right-2 z-20 bg-yellow-500 text-black text-base font-black px-6 py-3 rounded-2xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-300">
                  {item.conversion}
                </div>
                <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden p-3 backdrop-blur-xl group-hover:bg-white/10 transition-all duration-500">
                  <div className="p-6">
                    <p className="text-center text-xl font-medium text-white italic leading-relaxed">"{item.quote}"</p>
                  </div>
                  <div className="rounded-[2rem] overflow-hidden">
                    <LazyBunnyVideo
                      videoUrl={item.videoUrl}
                      aspectRatio="133.33%"
                      alt={item.quote}
                      loadOnClickOnly={false}
                      autoplayOnVisible={false}
                      className="rounded-[2rem]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* WhatsApp Collage */}
          <div className="mb-32 flex justify-center px-4">
            <div className="relative group max-w-4xl">
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-[3rem] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <img 
                src="https://alexgorbachov.co.il/wp-content/uploads/2023/11/קולאז-ווטסאפ-לאורך.webp"
                alt="הודעות וואטסאפ"
                className="relative w-full h-auto rounded-[3rem] shadow-2xl border border-white/10"
              />
              <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>

          {/* Video testimonials grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-32">
            {[
              'https://iframe.mediadelivery.net/embed/553656/9ac76fba-e692-4147-924c-4775c2aef0f0',
              'https://iframe.mediadelivery.net/embed/553656/c20492f2-93cd-4d8f-a23c-c38b420e5d69',
              'https://iframe.mediadelivery.net/embed/553656/3d1a13f0-1bba-4a96-a485-e59a8838b24f',
              'https://iframe.mediadelivery.net/embed/553656/40be6bf2-b8b5-4aa4-ad60-48c553c09a73',
              'https://iframe.mediadelivery.net/embed/553656/5004200c-52f3-4b39-b07b-ed44c1035e6e',
              'https://iframe.mediadelivery.net/embed/553656/3d06ef52-e0c7-4baf-b51d-3e475b0be786',
              'https://iframe.mediadelivery.net/embed/553656/63655935-2035-4b1a-a04b-57bc511368cd',
              'https://iframe.mediadelivery.net/embed/553656/bc06bed3-5415-4406-b544-86ad5181aa7f'
            ].map((videoUrl, index) => (
              <div key={index} className="rounded-3xl overflow-hidden shadow-xl border border-white/5 hover:border-red-600/30 transition-all hover:scale-[1.05] duration-500">
                <LazyBunnyVideo
                  videoUrl={videoUrl}
                  aspectRatio="56.25%"
                  alt={`עדויות ${index + 1}`}
                  loadOnClickOnly={false}
                  autoplayOnVisible={false}
                  className="rounded-3xl"
                />
              </div>
            ))}
          </div>

          {/* Final CTA Buttons */}
          <ScrollReveal>
            <div className="flex flex-col items-center space-y-10 pb-20">
              <div className="text-center">
                <p className="text-2xl md:text-4xl font-black mb-4 text-white">מוכן להפוך ל-BEST SELLER?</p>
                <p className="text-gray-400 text-lg md:text-xl">אל תפספס את ההזדמנות הזאת, היא לא תחזור.</p>
              </div>

              <button 
                onClick={handleCTAClick}
                className="group relative w-full md:w-auto"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-yellow-600 rounded-2xl blur opacity-70 group-hover:opacity-100 animate-pulse-glow transition duration-1000"></div>
                <div className="relative px-16 py-8 bg-red-600 hover:bg-red-500 text-white text-2xl md:text-4xl font-black rounded-2xl transition-all hover:scale-[1.02] active:scale-95 flex items-center gap-4 text-center justify-center">
                  <span>אני רוצה פרטים עכשיו</span>
                  <span className="text-3xl animate-bounce">👇</span>
                </div>
              </button>

              <button 
                onClick={handleSkipClick}
                className="text-gray-400 hover:text-white transition-all text-xl font-bold hover:underline underline-offset-8 bg-white/5 px-8 py-4 rounded-2xl border border-white/10 hover:bg-white/10"
              >
                לא, אני מוותר על הכל. קח אותי לשיעור החינמי.
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Redirecting Popup */}
      {isRedirecting && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
          <div className="bg-gradient-to-br from-gray-900 to-[#0a0a0a] border border-red-600/50 p-6 md:p-10 rounded-[2rem] max-w-md w-full text-center shadow-[0_0_50px_rgba(220,38,38,0.2)] animate-scale-in my-auto">
            <div className="w-14 h-14 md:w-20 md:h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
              <svg className="w-7 h-7 md:w-10 md:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h2 className="text-2xl md:text-4xl font-black mb-2 md:mb-4 text-white">מעולה!</h2>
            <p className="text-lg md:text-xl text-gray-300 mb-6 md:mb-8 leading-snug">
              זה הזמן לוודא שהפרטים נכונים 👇
            </p>

            <div className="space-y-3 md:space-y-4 mb-6 md:mb-8 text-right" dir="rtl">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 pr-1">שם מלא</label>
                <Input 
                  value={formData.name} 
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-white/5 border-white/10 text-white text-base h-11 md:h-12 text-right focus:border-red-600/50 transition-colors rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 pr-1">טלפון</label>
                <Input 
                  value={formData.phone} 
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-white/5 border-white/10 text-white text-base h-11 md:h-12 text-right focus:border-red-600/50 transition-colors rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1 pr-1">אימייל</label>
                <Input 
                  value={formData.email} 
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-white/5 border-white/10 text-white text-base h-11 md:h-12 text-right focus:border-red-600/50 transition-colors rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={handleConfirmDetails}
                className="w-full bg-red-600 hover:bg-red-500 text-white text-lg md:text-xl font-black py-3.5 md:py-4 rounded-xl md:rounded-2xl transition-all hover:scale-[1.01] active:scale-95 shadow-lg shadow-red-600/20"
              >
                אישור ושליחה
              </button>
              
              <p className="text-gray-500 text-[11px] md:text-xs">
                לאחר השליחה תועברו לשיעור ההתנגדיות במתנה.
              </p>

              <button 
                onClick={() => setIsRedirecting(false)}
                className="text-gray-600 hover:text-gray-400 text-xs md:text-sm font-medium transition-colors pt-2"
              >
                ביטול וחזרה
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Multi-Step Form Modal */}
      {showForm && (
        <MultiStepForm 
          onClose={() => setShowForm(false)} 
          utmParams={userData} 
          isSimpleForm={true}
          customWebhook="https://hook.eu1.make.com/apg7sroa6joigv5biq4f5uucdwjpkma5"
        />
      )}
    </div>
  );
};

export default BestSellerOTO;
