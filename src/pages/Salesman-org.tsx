import { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

// Custom button styles
const buttonStyles = `
  .custom-button {
    line-height: 1.3;
    text-decoration: none;
    display: inline-flex;
    border: none;
    cursor: pointer;
    align-items: center;
    gap: 0.75rem;
    background: linear-gradient(135deg, #D4AF37 0%, #C5A028 50%, #B8941F 100%);
    color: #fff;
    border-radius: 10rem;
    font-weight: 600;
    padding: 0.75rem 1.5rem;
    padding-left: 20px;
    white-space: normal;
    overflow: visible;
    transition: all 0.3s ease;
    box-shadow: 0 8px 16px rgba(212, 175, 55, 0.4), 
                0 4px 8px rgba(0, 0, 0, 0.3),
                inset 0 2px 0 rgba(255, 255, 255, 0.4),
                inset 0 -2px 0 rgba(0, 0, 0, 0.2);
    transform: translateY(0);
    position: relative;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .custom-button:hover {
    background: linear-gradient(135deg, #DC143C 0%, #B22222 50%, #8B0000 100%);
    box-shadow: 0 12px 24px rgba(220, 20, 60, 0.5),
                0 6px 12px rgba(0, 0, 0, 0.4),
                inset 0 2px 0 rgba(255, 255, 255, 0.3),
                inset 0 -2px 0 rgba(0, 0, 0, 0.3);
    transform: translateY(-2px);
  }

  .custom-button:active {
    transform: translateY(1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3),
                inset 0 3px 8px rgba(0, 0, 0, 0.3);
  }

  .custom-button__icon-wrapper {
    flex-shrink: 0;
    width: 25px;
    height: 25px;
    position: relative;
    color: #D4AF37;
    background-color: #fff;
    border-radius: 50%;
    display: grid;
    place-items: center;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3),
                inset 0 1px 0 rgba(255, 255, 255, 0.5);
  }

  .custom-button:hover .custom-button__icon-wrapper {
    color: #DC143C;
    background-color: #fff;
  }

  .custom-button__icon-svg--copy {
    position: absolute;
    transform: translate(150%, 150%);
  }

  .custom-button:hover .custom-button__icon-svg:first-child {
    transition: transform 0.3s ease-in-out;
    transform: translate(-150%, -150%);
  }

  .custom-button:hover .custom-button__icon-svg--copy {
    transition: transform 0.3s ease-in-out 0.1s;
    transform: translate(0);
  }

  /* Mobile styles */
  @media (max-width: 768px) {
    .custom-button {
      font-size: 1.1rem;
      padding: 0.8rem 1rem;
      padding-left: 12px;
      gap: 0.6rem;
      width: 100%;
      max-width: 100%;
      text-align: center;
      justify-content: center;
      white-space: normal;
      line-height: 1.4;
      min-height: auto;
    }

    .custom-button span {
      white-space: normal;
      word-wrap: break-word;
      overflow-wrap: break-word;
      line-height: 1.4;
    }

    .custom-button__icon-wrapper {
      width: 22px;
      height: 22px;
      flex-shrink: 0;
    }
    
    /* Reduce section padding on mobile */
    section {
      padding-top: 3rem !important;
      padding-bottom: 3rem !important;
    }
    
    /* Reduce container padding on mobile */
    .container {
      padding-left: 1rem !important;
      padding-right: 1rem !important;
    }
    
    /* Reduce card padding and borders on mobile */
    .rounded-3xl, .rounded-2xl {
      padding: 1rem !important;
      border-width: 2px !important;
    }
    
    /* Reduce spacing between elements */
    .space-y-12 > * + * {
      margin-top: 2rem !important;
    }
    
    .space-y-10 > * + * {
      margin-top: 1.5rem !important;
    }
    
    .space-y-8 > * + * {
      margin-top: 1.5rem !important;
    }
    
    .space-y-6 > * + * {
      margin-top: 1rem !important;
    }
    
    /* Simplify nested card styles */
    .bg-gradient-to-br {
      padding: 1.5rem !important;
    }
  }

  @media (max-width: 480px) {
    .custom-button {
      font-size: 1rem;
      padding: 0.7rem 0.8rem;
      padding-left: 10px;
      gap: 0.5rem;
    }

    .custom-button__icon-wrapper {
      width: 20px;
      height: 20px;
    }
    
    /* Even tighter spacing on very small screens */
    section {
      padding-top: 2rem !important;
      padding-bottom: 2rem !important;
    }
    
    .rounded-3xl, .rounded-2xl {
      padding: 0.75rem !important;
      border-width: 1px !important;
      border-radius: 1rem !important;
    }
    
    .p-8, .p-10, .p-12, .p-16 {
      padding: 1rem !important;
    }
    
    .mb-16, .mb-12 {
      margin-bottom: 1.5rem !important;
    }
    
    .mb-8 {
      margin-bottom: 1rem !important;
    }
  }
`;

interface FormData {
  name: string;
  email: string;
  phone: string;
  marketingConsent: boolean;
  worksInSales?: string;
  monthlyIncome?: string;
  wantsToWorkInSales?: string;
}

type FormStep = 'details' | 'worksInSales' | 'income' | 'wantsToWork';

const SalesmanOrg = () => {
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
  const [currentStep, setCurrentStep] = useState<FormStep>('details');

  const WEBHOOK_URL = "https://hook.eu1.make.com/3g682923c5rn8fmmkuoowpkr4efj9uej";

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

  // Show footer after scrolling past salary slips section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      // Show footer after scrolling approximately 3.5 screen heights (after salary slips)
      setShowFooter(scrollPosition > windowHeight * 3.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Facebook Pixel
  useEffect(() => {
    // Meta Pixel Code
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

    // Initialize pixel with advanced matching only when form data is available
    const advancedMatching = {};
    
    // Only add advanced matching parameters if they have values
    if (formData.email) advancedMatching.em = formData.email;
    if (formData.phone) advancedMatching.ph = formData.phone;
    if (formData.name) advancedMatching.fn = formData.name;
    
    (window as any).fbq('init', '4998663680253063', advancedMatching);
    (window as any).fbq('init', '1087089366841063', advancedMatching);
    (window as any).fbq('track', 'PageView');
  }, [formData.email, formData.phone, formData.name]);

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
      
      // Send initial form data
      await sendToWebhook({ 
        page: "salesman-org",
        step: "details",
        name: formData.name, 
        email: formData.email,
        phone: formData.phone,
        marketingConsent: formData.marketingConsent,
        timestamp: new Date().toISOString(),
        ...utmParams
      });
      
      setIsSubmitting(false);
      setCurrentStep('worksInSales');
    }
  };

  const handleWorksInSales = async (answer: string) => {
    setIsSubmitting(true);
    const updatedData = { ...formData, worksInSales: answer };
    setFormData(updatedData);
    
    // Send with all previous data
    await sendToWebhook({
      page: "salesman-org",
      step: "worksInSales",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      marketingConsent: formData.marketingConsent,
      worksInSales: answer,
      timestamp: new Date().toISOString(),
      ...utmParams
    });
    
    setIsSubmitting(false);
    
    if (answer === 'כן') {
      setCurrentStep('income');
    } else {
      setCurrentStep('wantsToWork');
    }
  };

  const handleIncome = async (answer: string) => {
    setIsSubmitting(true);
    const updatedData = { ...formData, monthlyIncome: answer };
    setFormData(updatedData);
    
    // Send with all previous data
    await sendToWebhook({
      page: "salesman-org",
      step: "income",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      marketingConsent: formData.marketingConsent,
      worksInSales: formData.worksInSales,
      monthlyIncome: answer,
      timestamp: new Date().toISOString(),
      ...utmParams
    });
    
    setIsSubmitting(false);
    
    // Redirect to thank you page
    window.location.href = "/typ-salesman";
  };

  const handleWantsToWork = async (answer: string) => {
    setIsSubmitting(true);
    const updatedData = { ...formData, wantsToWorkInSales: answer };
    setFormData(updatedData);
    
    // Send with all previous data
    await sendToWebhook({
      page: "salesman-org",
      step: "wantsToWork",
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      marketingConsent: formData.marketingConsent,
      worksInSales: formData.worksInSales,
      wantsToWorkInSales: answer,
      timestamp: new Date().toISOString(),
      ...utmParams
    });
    
    setIsSubmitting(false);
    
    // Redirect to thank you page
    window.location.href = "/typ-salesman";
  };

  return (
    <>
      <style>{buttonStyles}</style>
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
              className="custom-button text-xl font-black shadow-xl"
            >
              <span>השאר פרטים עכשיו</span>
              <div className="custom-button__icon-wrapper">
                <svg className="custom-button__icon-svg" xmlns="http://www.w3.org/2000/svg" width="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                </svg>
                <svg className="custom-button__icon-svg custom-button__icon-svg--copy" xmlns="http://www.w3.org/2000/svg" width="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Lead Collection Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-gradient-to-br from-gray-900 to-black border-4 border-white text-white p-0 overflow-hidden" dir="rtl">
          <div className="relative p-8">
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {currentStep === 'details' && (
                <>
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
                </>
              )}

              {currentStep === 'worksInSales' && (
                <>
                  <h3 className="text-3xl font-black text-center bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent mb-6">
                    שאלה נוספת 🎯
                  </h3>
                  <p className="text-2xl text-center mb-8 font-bold">
                    האם אתה עובד היום במכירות?
                  </p>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => handleWorksInSales('כן')}
                      disabled={isSubmitting}
                      className="w-full bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/20 text-white py-5 rounded-xl text-2xl font-bold transition-all duration-300 shadow-xl disabled:opacity-50"
                    >
                      כן
                    </button>
                    <button
                      onClick={() => handleWorksInSales('לא')}
                      disabled={isSubmitting}
                      className="w-full bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/20 text-white py-5 rounded-xl text-2xl font-bold transition-all duration-300 shadow-xl disabled:opacity-50"
                    >
                      לא
                    </button>
                  </div>
                </>
              )}

              {currentStep === 'income' && (
                <>
                  <h3 className="text-3xl font-black text-center bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent mb-6">
                    שאלה אחרונה 🎯
                  </h3>
                  <p className="text-2xl text-center mb-8 font-bold">
                    כמה אתה מכניס בממוצע בחודש?
                  </p>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => handleIncome('עד 10,000')}
                      disabled={isSubmitting}
                      className="w-full bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/20 text-white py-5 rounded-xl text-xl font-bold transition-all duration-300 shadow-xl disabled:opacity-50"
                    >
                      עד 10,000 ש״ח
                    </button>
                    <button
                      onClick={() => handleIncome('10-20 אלף בחודש')}
                      disabled={isSubmitting}
                      className="w-full bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/20 text-white py-5 rounded-xl text-xl font-bold transition-all duration-300 shadow-xl disabled:opacity-50"
                    >
                      10-20 אלף בחודש
                    </button>
                    <button
                      onClick={() => handleIncome('מעל 20 אלף בחודש')}
                      disabled={isSubmitting}
                      className="w-full bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/20 text-white py-5 rounded-xl text-xl font-bold transition-all duration-300 shadow-xl disabled:opacity-50"
                    >
                      מעל 20 אלף בחודש
                    </button>
                  </div>
                </>
              )}

              {currentStep === 'wantsToWork' && (
                <>
                  <h3 className="text-3xl font-black text-center bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent mb-6">
                    שאלה אחרונה 🎯
                  </h3>
                  <p className="text-xl text-center mb-8 font-bold leading-relaxed">
                    האם היית רוצה לעבוד במכירות במקום בעבודות מזדמנות<br />
                    ולהרוויח 20 אלף בחודש ומעלה?
                  </p>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => handleWantsToWork('כן')}
                      disabled={isSubmitting}
                      className="w-full bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/20 text-white py-5 rounded-xl text-2xl font-bold transition-all duration-300 shadow-xl disabled:opacity-50"
                    >
                      כן
                    </button>
                    <button
                      onClick={() => handleWantsToWork('לא')}
                      disabled={isSubmitting}
                      className="w-full bg-transparent border-4 border-[#D4AF37] hover:bg-[#D4AF37]/20 text-white py-5 rounded-xl text-2xl font-bold transition-all duration-300 shadow-xl disabled:opacity-50"
                    >
                      לא
                    </button>
                  </div>
                </>
              )}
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
              
<div className="mt-12 flex justify-center">
                <button
                  onClick={handleCTAClick}
                  className="custom-button text-2xl md:text-3xl font-black shadow-2xl"
                  style={{ padding: '2rem 3rem', paddingLeft: '20px' }}
                >
                  <span>אלכס, אני רוצה ללמוד למכור את עצמי לעולם</span>
                  <div className="custom-button__icon-wrapper" style={{ width: '35px', height: '35px' }}>
                    <svg className="custom-button__icon-svg" xmlns="http://www.w3.org/2000/svg" width="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                    </svg>
                    <svg className="custom-button__icon-svg custom-button__icon-svg--copy" xmlns="http://www.w3.org/2000/svg" width="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                    </svg>
                  </div>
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
                  src="https://alexgorbachov.co.il/wp-content/uploads/2025/11/1e828b5c-5d5b-4f4c-b71c-f714c5b030f7-1-min.png" 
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
                  כבר מהמפגש הראשון מתחילים "לצוד" אותך עסקים עם מוצרים מעולים.<br />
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

          {/* First 3 Video Testimonials */}
          <ScrollReveal delay={550}>
            <div className="mt-16">
              <h3 className="text-3xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                סיפורי הצלחה של תלמידים
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {/* דין */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043421478?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">דין</span>
                  </p>
                </div>

                {/* שי */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043421460?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">שי</span>
                  </p>
                </div>

                {/* אלון */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043421439?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">אלון</span>
                  </p>
                </div>
              </div>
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
                4 מפגשים פרונטליים בהם תלמד שלב־אחרי־שלב איך למכור,<br />
                לשכנע ולסגור עסקאות גם אם אין לך ניסיון קודם.
              </p>

<div className="space-y-6 mb-12">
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
                    ✅ אימונים אישיים עם מאמן מכירות:
                  </h4>
                  <p className="text-xl md:text-2xl">
                    סימולציות, תרגול חי, ופידבק אישי על כל שלב בתהליך המכירה.
                  </p>
                </div>
              </div>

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
                  className="custom-button text-2xl md:text-3xl font-black shadow-2xl animate-pulse"
                  style={{ padding: '2rem 3rem', paddingLeft: '20px' }}
                >
                  <span>כאן לוחצים כדי להשאיר פרטים</span>
                  <div className="custom-button__icon-wrapper" style={{ width: '35px', height: '35px' }}>
                    <svg className="custom-button__icon-svg" xmlns="http://www.w3.org/2000/svg" width="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                    </svg>
                    <svg className="custom-button__icon-svg custom-button__icon-svg--copy" xmlns="http://www.w3.org/2000/svg" width="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                    </svg>
                  </div>
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Second 3 Video Testimonials */}
          <ScrollReveal delay={250}>
            <div className="mt-16">
              <h3 className="text-3xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                עוד סיפורי הצלחה
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {/* יאיר */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043421485?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">יאיר</span>
                  </p>
                </div>

                {/* יוחאי */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043421500?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">יוחאי</span>
                  </p>
                </div>

                {/* יותם */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043421511?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">יותם</span>
                  </p>
                </div>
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

          {/* Third 6 Video Testimonials - Final Group */}
          <ScrollReveal delay={600}>
            <div className="mt-16">
              <div className="text-center mb-12">
                <h3 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent mb-4">
                  עוד סיפורי הצלחה
                </h3>
                <p className="text-lg md:text-xl font-bold text-white">
                  יש מלא מה נעשה...
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {/* הדר */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043424302?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">הדר</span>
                  </p>
                </div>

                {/* תום */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043421534?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">תום</span>
                  </p>
                </div>

                {/* לירן */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043421524?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">לירן</span>
                  </p>
                </div>

                {/* דוד (שני) */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043424327?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">דוד</span>
                  </p>
                </div>

                {/* אדם */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043424340?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">אדם</span>
                  </p>
                </div>

                {/* יונתן */}
                <div className="flex flex-col items-center">
                  <div className="relative bg-gradient-to-b from-gray-800 to-black rounded-[3rem] p-3 shadow-2xl border-4 border-gray-700" style={{ width: '280px' }}>
                    <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
                    <div className="relative bg-black rounded-[2.5rem] overflow-hidden" style={{ aspectRatio: '9/16' }}>
                      <iframe
                        src="https://player.vimeo.com/video/1043424350?title=0&byline=0&portrait=0"
                        style={{ width: '100%', height: '100%' }}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                  <p className="mt-4 text-xl md:text-2xl font-bold text-center">
                    סיפור ההצלחה של <span className="text-[#D4AF37]">יונתן</span>
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Important Notice Letter Section */}
      <section className="py-32 px-4 bg-gradient-to-b from-black to-gray-900" dir="rtl">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal delay={100}>
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-4 border-yellow-600 rounded-3xl p-8 md:p-12 shadow-2xl">
              <h3 className="text-3xl md:text-4xl font-black text-center mb-8 text-red-600">
                שימו לב!
              </h3>
              
              <div className="space-y-6 text-lg md:text-xl leading-relaxed text-black">
                <p className="font-bold">
                  תכנית ההכשרה מיועדת לאנשים רציניים שהולכים לפתח קריירה מדהימה במכירות בשכר גבוה ובחברות מובילות
                </p>
                
                <p>
                  אם חיפשתם עבודה מהבית, הכנסה אינטרנטית "פאסיבית" (אין דבר כזה!) או משרה חלקית, תעצרו כאן, התכנית הזאת לא בשבילכם.
                </p>
                
                <p className="font-bold text-xl md:text-2xl">
                  אנחנו לא מוכרים חלומות! אלא קריירה חלומית במכירות.
                </p>
                
                <p>
                  התכנית מיועדת לבני 21 ומעלה, משוחררים מהצבא, עם שליטה מושלמת בשפה העברית ומוטיבציה מטורפת לטרוף את העולם!
                </p>
                
                <p className="font-black text-2xl md:text-3xl text-center text-red-600 mt-8">
                  חושבים שזה אתם?<br />
                  תסתכלו כאן למטה ותבינו לאן אנחנו יכולים לקחת אתכם!
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4 Benefits Cards Section */}
      <section className="py-32 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-5xl font-black text-center mb-12 bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
              מה כלול בתכנית?
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {/* Card 1 */}
              <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black border-4 border-[#D4AF37] rounded-3xl p-8 shadow-2xl">
                <div className="text-6xl mb-4 text-center">📚</div>
                <h4 className="text-2xl md:text-3xl font-bold mb-4 text-center bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                  מסלול הכשרה פרונטלי של 4 שבועות
                </h4>
                <p className="text-lg md:text-xl text-center">
                  חוויה מעשית במשרדי החברה, עם ליווי מקצועי צמוד.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black border-4 border-[#D4AF37] rounded-3xl p-8 shadow-2xl">
                <div className="text-6xl mb-4 text-center">🎯</div>
                <h4 className="text-2xl md:text-3xl font-bold mb-4 text-center bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                  4 מפגשים אישיים 1:1 עם מאמן מכירות
                </h4>
                <p className="text-lg md:text-xl text-center">
                  סימולציות, תרגול חי, ופידבק אישי על כל שלב בתהליך המכירה.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black border-4 border-[#D4AF37] rounded-3xl p-8 shadow-2xl">
                <div className="text-6xl mb-4 text-center">💼</div>
                <h4 className="text-2xl md:text-3xl font-bold mb-4 text-center bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                  הכנה מלאה לראיונות עבודה
                </h4>
                <p className="text-lg md:text-xl text-center">
                  כולל סימולציות ותרגול מצבי אמת כדי לוודא שתגיע מוכן.
                </p>
              </div>

              {/* Card 4 */}
              <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black border-4 border-[#D4AF37] rounded-3xl p-8 shadow-2xl">
                <div className="text-6xl mb-4 text-center">⭐</div>
                <h4 className="text-2xl md:text-3xl font-bold mb-4 text-center bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">
                  גישה בלעדית למשרות איכותיות
                </h4>
                <p className="text-lg md:text-xl text-center">
                  מעסיקים מובילים מחפשים במיוחד בוגרים של התכנית שלנו.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="bg-gradient-to-br from-green-900/50 to-green-950/50 border-4 border-green-600 rounded-3xl p-8 shadow-2xl">
              <p className="text-2xl md:text-3xl font-black text-center text-green-400">
                אין צורך בתואר, ניסיון קודם או קורות חיים נוצצים -<br />
                רק מוטיבציה ורצון להצליח.
              </p>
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
                className="custom-button text-2xl md:text-3xl font-black shadow-2xl"
                style={{ padding: '2rem 3rem', paddingLeft: '20px' }}
              >
                <span>לחץ כאן והשאר פרטים עכשיו</span>
                <div className="custom-button__icon-wrapper" style={{ width: '35px', height: '35px' }}>
                  <svg className="custom-button__icon-svg" xmlns="http://www.w3.org/2000/svg" width="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                  <svg className="custom-button__icon-svg custom-button__icon-svg--copy" xmlns="http://www.w3.org/2000/svg" width="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                </div>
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
                כשאתה מנסה לשכנע חבר לבוא איתך לחו״ל,<br />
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
                ללמוד מכירות זה לא רק ללמוד מקצוע,<br />
                <span className="text-4xl md:text-5xl lg:text-6xl">זה ללמוד תקשורת אנושית ברמה הכי גבוהה שיש.</span>
              </p>
              <p className="text-2xl md:text-3xl lg:text-4xl text-black text-center leading-relaxed">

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
                className="custom-button text-2xl md:text-3xl font-black shadow-2xl"
                style={{ padding: '2rem 3rem', paddingLeft: '20px' }}
              >
                <span>השאר פרטים עכשיו</span>
                <div className="custom-button__icon-wrapper" style={{ width: '35px', height: '35px' }}>
                  <svg className="custom-button__icon-svg" xmlns="http://www.w3.org/2000/svg" width="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                  <svg className="custom-button__icon-svg custom-button__icon-svg--copy" xmlns="http://www.w3.org/2000/svg" width="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                </div>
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
                שאלת את עצמך פעם
              </h3>
              <p className="text-4xl md:text-5xl font-black text-red-600 leading-tight">
                למה כל כך הרבה אנשים מוכשרים<br />
                לא מצליחים להגיע לאן שהם באמת יכולים?
              </p>
            </div>
          </ScrollReveal>

          {/* Main Content */}
          <ScrollReveal delay={200}>
            <div className="mb-8">
              <p className="text-2xl md:text-3xl text-white font-bold mb-8 leading-relaxed">
                אני רואה את זה כל הזמן.
              </p>

              <p className="text-2xl md:text-3xl text-white font-bold mb-8 leading-relaxed">
                כי יש שני סוגים של אנשים מלאים ב״פוטנציאל״ לא ממומש.
              </p>

              <div className="space-y-6 text-xl md:text-2xl text-white leading-relaxed mb-8">
                <p>
                  או שהם חבר׳ה חכמים, עם רצון ויכולת,<br />
                  אבל בלי כיוון ברור.<br />
                  אז בגלל ש״צריך״ הם עובדים בעבודות זמניות רק כדי להכניס קצת כסף
                </p>

                <p>
                  או שהם כן כבר התחילו משהו,<br />
                  אולי למדו, אולי ניסו עסק קטן,<br />
                  אבל לא באמת מצליחים לגרום לזה להמריא.
                </p>
              </div>

              <div className="border-t-2 border-red-600 pt-8 mt-8">
                <p className="text-2xl md:text-3xl text-white font-bold mb-6">
                  והתסכול? הוא תמיד אותו תסכול.
                </p>
                <div className="space-y-3 text-xl md:text-2xl text-white leading-relaxed">
                  <p>אתה יודע שיש בך יותר.</p>
                  <p>אתה רואה אחרים מצליחים,</p>
                  <p>ואתה מרגיש שאתה יכול להגיע לשם</p>
                  <p>אבל משהו עוצר אותך.</p>
                </div>
              </div>

              <div className="mt-8 space-y-6 text-xl md:text-2xl text-white leading-relaxed">
                <p className="text-2xl md:text-3xl font-bold text-red-600">
                  אז למה זה קורה?
                </p>
                <p>
                  כי אף אחד לא מלמד אותנו את הדבר שהכי קובע בחיים<br />
                  איך לתקשר, לשכנע ולהשפיע.
                </p>

                <p>
                  כי בכנות, בעולם האמיתי זה כל הסיפור.<br />
                  ואתה יודע את זה כי אם הגעת עד לפה בדף<br />
                  כנראה שמשהו פה קרץ לך.
                </p>

                <p>
                  היכולת לדבר עם אנשים,<br />
                  לגרום להם להקשיב לך, להשפיע ולשכנע<br />
                  זה אשכרה הסקיל היחיד בעולם העסקים<br />
                  שהוא רלוונטי לא משנה מה אתה עושה.
                </p>

                <p>
                  תחשוב איך החיים שלך נראים כשאתה שולט בזה.<br />
                  כשאתה יודע ״להכניס את עצמך בדלת״,<br />
                  כשכל שיחה בבר או מסעדה יכולה להפוך לעסקה<br />
                  וכשיש לך את הביטחון שלא משנה לאן השיחה תלך - אתה תדע מה להגיד.
                </p>

                <p>
                  כשאתה מבין איך אנשים חושבים ומחליטים,<br />
                  אתה הופך לבן אדם שמוביל.
                </p>

                <p className="text-2xl md:text-3xl font-bold">
                  זה לא רק לדעת למכור<br />
                  זה לדעת לבנות לעצמך את החיים שאתה רוצה.
                </p>

                <p className="text-2xl md:text-3xl font-bold text-red-600">
                  וזה בדיוק מה שאני הולך ללמד אותך.<br />
                  בקורס הזה אתה לומד לתקשר, להשפיע<br />
                  ולבנות לעצמך ביטחון וכלים שילכו איתך לכל מקום.
                </p>

                <p className="text-xl italic">
                  (שוב, במידה ואתה כבר יודע שאתה הולך להיות יזם.)
                </p>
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
                <span className="font-black bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#C5A028] bg-clip-text text-transparent">בעלי חברות מובילים בארץ מתחילים לעקוב אחריך.</span>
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
                className="custom-button text-2xl md:text-3xl font-black shadow-2xl"
                style={{ padding: '2rem 3rem', paddingLeft: '20px' }}
              >
                <span>לחץ כאן</span>
                <div className="custom-button__icon-wrapper" style={{ width: '35px', height: '35px' }}>
                  <svg className="custom-button__icon-svg" xmlns="http://www.w3.org/2000/svg" width="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                  <svg className="custom-button__icon-svg custom-button__icon-svg--copy" xmlns="http://www.w3.org/2000/svg" width="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                </div>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
      </div>
    </>
  );
};

export default SalesmanOrg;
