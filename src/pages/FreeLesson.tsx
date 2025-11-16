import { useState, useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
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
  isBusinessOwner: string;
  wantsToImprove: string;
  wantsMeeting: string;
  revenue: string;
  leads: string;
  closingRate: string;
}

const FreeLesson = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    marketingConsent: false,
    isBusinessOwner: "",
    wantsToImprove: "",
    wantsMeeting: "",
    revenue: "",
    leads: "",
    closingRate: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [score, setScore] = useState(0);
  const [utmParams, setUtmParams] = useState<Record<string, string>>({});

  const WEBHOOK_URL = "https://hook.eu1.make.com/5lsib5gx4dyduwl6ca36lw1qbql8kfff";

  // Extract UTM parameters from URL
  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    const utms: Record<string, string> = {};
    
    // UTM parameters to track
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

    (window as any).fbq('init', '831459265935365', {
      em: formData.email,   // Values will be hashed automatically by the pixel using SHA-256
      ph: formData.phone,
      fn: formData.name
    });
    (window as any).fbq('track', 'PageView');
  }, [formData.email, formData.phone, formData.name]);

  // Score mapping for each answer
  const getRevenueScore = (revenue: string): number => {
    if (revenue === "עד 8000") return 1;
    if (revenue === "8000-150000") return 2;
    if (revenue === "150000 ומעלה") return 3;
    return 0;
  };

  const getLeadsScore = (leads: string): number => {
    if (leads === "מתחת ל10") return 1;
    if (leads === "10-30") return 2;
    if (leads === "30 ומעלה") return 3;
    return 0;
  };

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
    setCurrentStep(1);
  };

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone && formData.marketingConsent) {
      setIsSubmitting(true);
      await sendToWebhook({ 
        step: "contact_info",
        name: formData.name, 
        email: formData.email,
        phone: formData.phone,
        marketingConsent: formData.marketingConsent,
        ...utmParams
      });
      setIsSubmitting(false);
      setCurrentStep(2);
    }
  };

  const handleBusinessOwnerSelect = async (answer: string) => {
    const updatedData = { ...formData, isBusinessOwner: answer };
    setFormData(updatedData);
    setIsSubmitting(true);
    await sendToWebhook({ 
      step: "business_owner",
      timestamp: new Date().toISOString(),
      name: formData.name, 
      email: formData.email,
      phone: formData.phone,
      isBusinessOwner: answer,
      ...utmParams
    });
    setIsSubmitting(false);
    setCurrentStep(3);
  };

  const handleImproveSelect = async (answer: string) => {
    const updatedData = { ...formData, wantsToImprove: answer };
    setFormData(updatedData);
    setIsSubmitting(true);
    await sendToWebhook({ 
      step: "wants_to_improve",
      timestamp: new Date().toISOString(),
      name: formData.name, 
      email: formData.email,
      phone: formData.phone,
      isBusinessOwner: formData.isBusinessOwner,
      wantsToImprove: answer,
      ...utmParams
    });
    setIsSubmitting(false);
    setCurrentStep(4);
  };

  const handleMeetingSelect = async (answer: string) => {
    const updatedData = { ...formData, wantsMeeting: answer };
    setFormData(updatedData);
    setIsSubmitting(true);
    await sendToWebhook({ 
      step: "wants_meeting",
      timestamp: new Date().toISOString(),
      name: formData.name, 
      email: formData.email,
      phone: formData.phone,
      isBusinessOwner: formData.isBusinessOwner,
      wantsToImprove: formData.wantsToImprove,
      wantsMeeting: answer,
      ...utmParams
    });
    setIsSubmitting(false);
    
    if (answer === "כן") {
      setCurrentStep(5); // Go to revenue/leads/closing questions
    } else {
      setCurrentStep(6); // Go to retry screen
    }
  };

  const handleRetryYes = async () => {
    const updatedData = { ...formData, wantsMeeting: "כן" };
    setFormData(updatedData);
    setIsSubmitting(true);
    await sendToWebhook({ 
      step: "retry_yes",
      timestamp: new Date().toISOString(),
      name: formData.name, 
      email: formData.email,
      phone: formData.phone,
      isBusinessOwner: formData.isBusinessOwner,
      wantsToImprove: formData.wantsToImprove,
      wantsMeeting: "כן - after retry",
      ...utmParams
    });
    setIsSubmitting(false);
    setCurrentStep(5); // Go to revenue/leads/closing questions
  };

  const handleRetryNo = async () => {
    setIsSubmitting(true);
    await sendToWebhook({ 
      step: "retry_no",
      timestamp: new Date().toISOString(),
      name: formData.name, 
      email: formData.email,
      phone: formData.phone,
      isBusinessOwner: formData.isBusinessOwner,
      wantsToImprove: formData.wantsToImprove,
      wantsMeeting: "לא - gave up",
      ...utmParams
    });
    setIsSubmitting(false);
    // Redirect to thank you page
    window.location.href = "/typ-free-lesson";
  };

  const handleRevenueSelect = async (revenue: string) => {
    const updatedData = { ...formData, revenue };
    setFormData(updatedData);
    setIsSubmitting(true);
    await sendToWebhook({ 
      step: "revenue",
      timestamp: new Date().toISOString(),
      name: formData.name, 
      email: formData.email,
      phone: formData.phone,
      isBusinessOwner: formData.isBusinessOwner,
      wantsToImprove: formData.wantsToImprove,
      wantsMeeting: formData.wantsMeeting,
      revenue,
      ...utmParams
    });
    setIsSubmitting(false);
    setCurrentStep(7);
  };

  const handleLeadsSelect = async (leads: string) => {
    const updatedData = { ...formData, leads };
    setFormData(updatedData);
    
    // Calculate score: revenue score + leads score
    const revenueScore = getRevenueScore(formData.revenue);
    const leadsScore = getLeadsScore(leads);
    const totalScore = revenueScore + leadsScore;
    setScore(totalScore);
    
    setIsSubmitting(true);
    await sendToWebhook({ 
      step: "leads",
      timestamp: new Date().toISOString(),
      name: formData.name, 
      email: formData.email,
      phone: formData.phone,
      isBusinessOwner: formData.isBusinessOwner,
      wantsToImprove: formData.wantsToImprove,
      wantsMeeting: formData.wantsMeeting,
      revenue: formData.revenue, 
      leads,
      score: totalScore,
      ...utmParams
    });
    setIsSubmitting(false);
    setCurrentStep(8);
  };

  const handleClosingRateSelect = async (closingRate: string) => {
    const updatedData = { ...formData, closingRate };
    setFormData(updatedData);
    setIsSubmitting(true);
    await sendToWebhook({ 
      step: "closing_rate",
      timestamp: new Date().toISOString(),
      name: formData.name, 
      email: formData.email,
      phone: formData.phone,
      isBusinessOwner: formData.isBusinessOwner,
      wantsToImprove: formData.wantsToImprove,
      wantsMeeting: formData.wantsMeeting,
      revenue: formData.revenue, 
      leads: formData.leads, 
      closingRate,
      score: score,
      ...utmParams
    });
    setIsSubmitting(false);
    
    // Store user data in localStorage for TypWantsCall page
    localStorage.setItem('userName', formData.name);
    localStorage.setItem('userEmail', formData.email);
    localStorage.setItem('userPhone', formData.phone);
    
    // Redirect to typ-wants-call page with user data
    const params = new URLSearchParams({
      name: formData.name,
      email: formData.email,
      phone: formData.phone
    });
    window.location.href = `/typ-wants-call?${params.toString()}`;
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Multi-Step Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-gradient-to-br from-gray-900 to-black border-4 border-red-600 text-white p-0 overflow-hidden" dir="rtl">
          <div className="relative">
            {/* Progress Bar */}
            <div className="h-2 bg-gray-800">
              <div 
                className="h-full bg-gradient-to-r from-yellow-400 to-red-600 transition-all duration-500"
                style={{ width: `${(currentStep / 8) * 100}%` }}
              />
            </div>

            <div className="p-8">
              {/* Step 1: Name & Email */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-3xl font-black text-center text-red-600 mb-6">
                    כמעט שם! 🎯
                  </h3>
                  <p className="text-xl text-center mb-8">
                    תגיד לי איך קוראים לך ולאיזה מייל לשלוח את השיעור?
                  </p>
                  
                  <form onSubmit={handleStep1Submit} className="space-y-6">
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
                        placeholder="לאיזה מייל לשלוח את השיעור"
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
                      {isSubmitting ? "שולח..." : "המשך →"}
                    </button>
                  </form>
                </div>
              )}

              {/* Step 2: Business Owner */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-3xl font-black text-center text-red-600 mb-6">
                    מעולה! 👏
                  </h3>
                  <p className="text-2xl text-center mb-8 font-bold">
                    האם אתה בעל עסק?
                  </p>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => handleBusinessOwnerSelect("כן")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      כן
                    </button>
                    
                    <button
                      onClick={() => handleBusinessOwnerSelect("לא")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      לא
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Want to Improve */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-3xl font-black text-center text-red-600 mb-6">
                    מצוין! 🚀
                  </h3>
                  <p className="text-2xl text-center mb-8 font-bold">
                    האם היית רוצה לשפר את אחוזי הסגירה שלך?
                  </p>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => handleImproveSelect("כן")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      כן
                    </button>
                    
                    <button
                      onClick={() => handleImproveSelect("לא")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      לא
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Want Meeting */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black p-6 rounded-t-2xl shadow-lg">
                    <h3 className="text-3xl font-black text-center mb-4">
                      הצעה מיוחדת! 🎁
                    </h3>
                    <div className="text-center">
                      <p className="text-2xl font-bold mb-2">
                        רגע לפני שאתה עובר להדרכה יש לנו הצעה מיוחדת עבורך
                      </p>
                      <p className="text-xl font-semibold mb-2">
                        שיחה אישית עם מאמן מכירות מקצועי
                      </p>
                      <p className="text-lg">
                        (לשיפור משמעותי באחוזי הסגירה שלך)
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-white border-4 border-yellow-400 p-6 rounded-b-2xl shadow-lg">
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4 mb-6">
                      <p className="text-lg text-blue-800 text-center leading-relaxed">
                        <span className="font-bold">שימו לב:</span> זוהי הזדמנות חד-פעמית לקבל הדרכה אישית בשווי של מאות שקלים בחינם!
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <button
                        onClick={() => handleMeetingSelect("כן")}
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 shadow-lg border-2 border-green-700"
                      >
                        כן, אני רוצה לקבל את השיחה החינמית!
                      </button>
                      
                      <button
                        onClick={() => handleMeetingSelect("לא")}
                        disabled={isSubmitting}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 rounded-xl text-lg font-normal transition-all duration-300 disabled:opacity-50 border-2 border-gray-300"
                      >
                        לא, אני מוותר על ההזדמנות, תעביר אותי להדרכה
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 5: Revenue */}
              {currentStep === 5 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-3xl font-black text-center text-red-600 mb-6">
                    יופי! 🎯
                  </h3>
                  <p className="text-2xl text-center mb-8 font-bold">
                    כמה כסף אתה מכניס היום בחודש מהעסק?
                  </p>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => handleRevenueSelect("עד 8000")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      עד 8,000 ₪
                    </button>
                    
                    <button
                      onClick={() => handleRevenueSelect("8000-150000")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      8,000 - 150,000 ₪
                    </button>
                    
                    <button
                      onClick={() => handleRevenueSelect("150000 ומעלה")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      150,000 ₪ ומעלה
                    </button>
                  </div>
                </div>
              )}

              {/* Step 6: Retry Screen */}
              {currentStep === 6 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black p-6 rounded-t-2xl shadow-lg">
                    <h3 className="text-3xl font-black text-center mb-4">
                      הצעה אחרונה! ⚠️
                    </h3>
                    <div className="text-center">
                      <p className="text-2xl font-bold mb-2">
                        אתה בטוח שאתה לא רוצה את השיחה?
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-white border-4 border-yellow-400 p-6 rounded-b-2xl shadow-lg">
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-6">
                      <p className="text-xl text-blue-800 text-center leading-relaxed mb-4">
                        זו יכולה להיות הזדמנות מטורפת בשבילך לשפר את אחוזי הסגירה שלך.
                      </p>
                      <p className="text-xl text-blue-800 text-center leading-relaxed mb-4">
                        אנחנו מתחילים בשיחת טלפון פשוטה וללא עלות, כך שאין לך מה להפסיד
                      </p>
                      <p className="text-xl text-blue-800 text-center leading-relaxed font-bold text-green-600">
                        (מקסימום תעלה את אחוזי הסגירה שלך)
                      </p>
                    </div>
                    
                    <div className="space-y-4">
                      <button
                        onClick={handleRetryYes}
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-400 hover:to-green-500 text-white py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 shadow-lg border-2 border-green-700"
                      >
                        כן אני רוצה את השיחה
                      </button>
                      
                      <button
                        onClick={handleRetryNo}
                        disabled={isSubmitting}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-4 rounded-xl text-lg font-normal transition-all duration-300 disabled:opacity-50 border-2 border-gray-300"
                      >
                        לא, תעביר אותי להדרכה
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 7: Leads */}
              {currentStep === 7 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-3xl font-black text-center text-red-600 mb-6">
                    מצוין! 🔥
                  </h3>
                  <p className="text-2xl text-center mb-8 font-bold">
                    כמה לידים אתה מקבל בחודש?
                  </p>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => handleLeadsSelect("מתחת ל10")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      מתחת ל-10
                    </button>
                    
                    <button
                      onClick={() => handleLeadsSelect("10-30")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      10-30
                    </button>
                    
                    <button
                      onClick={() => handleLeadsSelect("30 ומעלה")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      30 ומעלה
                    </button>
                  </div>
                </div>
              )}

              {/* Step 8: Closing Rate */}
              {currentStep === 8 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h3 className="text-3xl font-black text-center text-red-600 mb-6">
                    שאלה אחרונה! 🎉
                  </h3>
                  <p className="text-2xl text-center mb-8 font-bold">
                    מה אחוז הסגירה שלך היום?
                  </p>
                  
                  <div className="space-y-4">
                    <button
                      onClick={() => handleClosingRateSelect("עד 5%")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      עד 5%
                    </button>
                    
                    <button
                      onClick={() => handleClosingRateSelect("5%-10%")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      5%-10%
                    </button>
                    
                    <button
                      onClick={() => handleClosingRateSelect("10% ומעלה")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      10% ומעלה
                    </button>
                    
                    <button
                      onClick={() => handleClosingRateSelect("לא יודע")}
                      disabled={isSubmitting}
                      className="w-full bg-gray-800 hover:bg-red-600 border-2 border-red-600 py-6 rounded-xl text-xl font-bold transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                    >
                      לא יודע
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hero Section */}
      <section 
        className="relative py-16 px-4 overflow-hidden bg-white" 
        dir="rtl"
        style={{
          backgroundImage: "url('/lovable-uploads/Untitled-design-47.webp')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="container mx-auto max-w-7xl relative z-10">
          <ScrollReveal delay={100}>
            {/* Top Section - Centered Content */}
            <div className="text-center mb-16">
              {/* Objections */}
              <div className="space-y-3 mb-12">
                <p className="text-2xl md:text-4xl text-red-600 font-bold">❌ "יקר לי"</p>
                <p className="text-2xl md:text-4xl text-red-600 font-bold">❌ "אני אדבר עם אשתי"</p>
                <p className="text-2xl md:text-4xl text-red-600 font-bold">❌ "אני צריך לחשוב על זה"</p>
                <p className="text-2xl md:text-4xl text-red-600 font-bold">❌ "תן לי שבוע אני אחזור אליך״</p>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-black leading-tight text-black mb-12">
                אם זה נשמע לך מוכר, <span className="text-red-600">תמשיך לקרוא.</span>
              </h2>

              <h3 className="text-2xl md:text-4xl leading-relaxed mb-4 text-black font-bold">
                הכנתי לך שיעור מיוחד (במתנה!) בנושא התנגדויות מתוך קורס "הסולקים"
              </h3>
              
              <p className="text-xl md:text-5xl font-bold text-yellow-600 mb-12">
                הקורס המוביל בארץ שכבר עזר לאלפי בעלי עסקים למכור יותר
              </p>

              {/* 3 Benefit Boxes in a Row - Grid Layout */}
              <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-8">
                {/* Benefit Box 1 */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-2xl p-6 shadow-2xl">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="bg-green-600 rounded-2xl p-4 w-20 h-20 flex items-center justify-center">
                      <span className="text-5xl text-white font-bold">✓</span>
                    </div>
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      איך לזהות מה באמת עומד מאחורי כל התנגדות,
                    </p>
                  </div>
                </div>

                {/* Benefit Box 2 */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-2xl p-6 shadow-2xl">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="bg-green-600 rounded-2xl p-4 w-20 h-20 flex items-center justify-center">
                      <span className="text-5xl text-white font-bold">✓</span>
                    </div>
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      איך לענות נכון בלי לשכנע או ללחוץ
                    </p>
                  </div>
                </div>

                {/* Benefit Box 3 */}
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-2xl p-6 shadow-2xl">
                  <div className="flex flex-col items-center text-center gap-4">
                    <div className="bg-green-600 rounded-2xl p-4 w-20 h-20 flex items-center justify-center">
                      <span className="text-5xl text-white font-bold">✓</span>
                    </div>
                    <p className="text-base md:text-lg text-white leading-relaxed">
                      ואיך להפוך את הרגע הכי בעייתי בשיחה לרגע שבו הלקוח מחליט לסגור.
                    </p>
                  </div>
                </div>
              </div>

              {/* Gold Card - Final Emphasis */}
              <div className="max-w-6xl mx-auto mb-12">
                <div className="bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 border-4 border-yellow-700 rounded-3xl p-8 md:p-12 shadow-2xl">
                  <p className="text-2xl md:text-3xl lg:text-4xl font-black text-black text-center leading-tight">
                    כל זה - בלי להרגיש לוחץ, מכירתי או ״פישי״.
                  </p>
                </div>
              </div>

              {/* CTA Container - Beautifully Designed */}
              <div className="max-w-6xl mx-auto mb-8">
                <div className="bg-gradient-to-br from-red-950 via-red-900 to-black border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-600/10 rounded-full blur-3xl"></div>
                  
                  <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                    {/* Text and Button Section - Right Side */}
                    <div className="order-1 md:order-2 space-y-8">
                      <h3 className="text-2xl md:text-3xl lg:text-4xl font-black text-white text-center leading-tight">
                        לקבלת גישה מיידית לשיעור (ללא עלות) לחצו על הכפתור הענק והבולט שלמטה
                      </h3>
                      
                      {/* MEGA CTA Button */}
                      <div className="relative group">
                        {/* Button glow effect */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                        
                        <button
                          onClick={handleCTAClick}
                          className="relative w-full bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-500 hover:via-red-600 hover:to-red-700 text-white px-6 py-8 md:px-10 md:py-10 rounded-3xl text-xl md:text-3xl font-black transition-all duration-300 shadow-2xl border-4 border-yellow-400 hover:border-yellow-300 transform hover:scale-105 hover:-translate-y-1"
                        >
                          <span className="relative z-10 drop-shadow-lg whitespace-nowrap">
                            🎯 שלח לי את השיעור 🎯
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-t from-yellow-400/20 to-transparent rounded-3xl"></div>
                        </button>
                      </div>
                      
                      {/* Additional emphasis */}
                      <div className="text-center">
                        <p className="text-yellow-400 font-bold text-xl md:text-2xl animate-pulse">
                          ⚡ גישה מיידית ⚡ 100% בחינם ⚡
                        </p>
                      </div>
                    </div>

                    {/* Image Section - Left Side (Smaller) */}
                    <div className="order-2 md:order-1 flex justify-center">
                      <div className="max-w-xs md:max-w-sm">
                        <img 
                          src="/lovable-uploads/free_lesson_photo.png" 
                          alt="שיעור על טיפול בהתנגדויות" 
                          className="w-full h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2 - The Problem */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-5xl font-bold text-center mb-12 leading-tight">
              כמה פעמים יצאת משיחה טובה שבה הלקוח התעניין, שאל שאלות,<br />
              ואז פתאום… משהו השתנה?
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-8 text-2xl md:text-3xl leading-relaxed mb-12 text-center max-w-4xl mx-auto">
              <p>
                הטון שלו ירד, אתה הרגשת את זה,<br />
                והמשפט הבא היה אחד מהקלאסיים:<br />
                "אני צריך לחשוב על זה" או "תן לי לחזור אליך".
              </p>
              
              <p className="font-bold text-red-600">
                וברגע הזה, רוב בעלי העסקים יעשו בדיוק את אותה טעות.
              </p>
              
              <p>
                הם יתחילו להסביר שוב את מה שכבר אמרו,<br />
                להדגיש את הערך, להוריד קצת במחיר,<br />
                או לנסות לשכנע שזה באמת כדאי.
              </p>
              
              <p className="font-bold text-red-600">
                והכי גרוע - לפעמים הם פשוט יוותרו על העסקה<br />
                ויגידו ״תחזור אליי אם זה יהיה רלוונטי״
              </p>
              
              <p className="font-bold">
                אבל האמת היא שכשהלקוח כבר בהתנגדות,<br />
                כל מילה נוספת רק מרחיקה אותו.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="bg-gradient-to-br from-red-900/50 to-red-950/50 border-2 border-red-600 rounded-3xl p-8 md:p-12 mb-12 max-w-4xl mx-auto">
              <p className="text-2xl md:text-3xl leading-relaxed mb-6 text-center">
                עוד לפני שאתם רואים את השיעור אני רוצה שתזכרו את זה טוב טוב:<br />
                הליד שלך לא צריך שתסביר לו שוב למה השירות שלך טוב,
              </p>
              
              <h4 className="text-3xl md:text-5xl font-black text-red-600 text-center">
                הוא צריך שתראה לו שאתה מבין את ההתנגדות שלו!
              </h4>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={400}>
            <div className="space-y-8 text-2xl md:text-3xl leading-relaxed text-center max-w-4xl mx-auto">
              <p className="font-bold">
                אבל ברגע האמת, אתה לא מצליח להעביר את זה.
              </p>
              
              <p>
                ואז מה קורה?<br />
                הם הולכים למתחרה שלך.<br />
                כי אין מה לעשות,<br />
                לליד שלך יש בעיה והוא מחפש פתרון,<br />
                אחרת הוא לא היה ליד, נכון?
              </p>
              
              <p>
                אז הוא ימצא את זה אצל המתחרה שלך..<br />
                וזה לא כי המתחרה שלך יותר טוב ממך.
              </p>
              
              <p className="font-bold text-red-600">
                זה פשוט כי במקום ״לאכול״ את ההתנגדויות הפיקטיביות,<br />
                הוא ידע לשאול את השאלות הנכונות, להבין את ההתנגדות האמיתית מהשורש<br />
                ובסוף להפוך את השיחה הזאת לשיחה שנסגרת.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={500}>
            <div className="bg-black/70 border-2 border-red-600 rounded-3xl p-8 md:p-12 mt-12 max-w-4xl mx-auto">
              <h4 className="text-3xl md:text-4xl font-bold text-center mb-8 leading-tight">
                עכשיו חשוב לי שתבין זה לא כי אתה ״לא טוב במכירות״<br />
                וזה לא כי אתה לא כריזמטי מספיק.
              </h4>
              
              <p className="text-2xl md:text-3xl text-center font-bold text-red-600">
                זה פשוט כי אף אחד לא לימד אותך<br />
                איך לדבר על ההתנגדות בצורה נכונה ואמיתית,<br />
                במקום לנסות לשכנע או להסביר יותר מדי.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3 - The Solution */}
      <section className="py-16 px-4 bg-white" dir="rtl" style={{ backgroundImage: "url('/lovable-uploads/Untitled-design-47.webp')" }}>
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-4xl font-black text-black text-center mb-8 leading-tight">
              אחרי יותר מ־10,000 תלמידים,<br />
              אלפי שיחות מכירה וליווי של בעלי עסקים מכל תחום,
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="bg-black/90 border-4 border-red-600 rounded-3xl p-8 md:p-12 mb-12">
              <h4 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
                פיתחתי שיטה שעוזרת להפוך כל התנגדות לרגע של סגירה,<br />
                בלי לשכנע, בלי ללחוץ ובלי משחקים.
              </h4>
              
              <p className="text-xl md:text-2xl text-white leading-relaxed mb-6">
                וכדי להראות לך איך לעשות את זה בעצמך,<br />
                החלטתי לשחרר [לגמרי בחינם]<br />
                שיעור שלם על התנגדויות מתוך הקורס "הסולקים" שבסופו אתה תדע:
              </p>
              
              <div className="border-t-2 border-red-600 pt-6 mt-6">
                <p className="text-xl md:text-2xl text-red-400 font-bold text-center leading-relaxed">
                  איך לזהות את ההתנגדות האמיתית<br />
                  שמסתתרת מאחורי כל "יקר לי" או "אני צריך לחשוב על זה"<br />
                  כדי שתפסיק לענות לסימפטום של הבעיה (״יקר לי״),<br />
                  אלא לבעיה האמיתית שמונעת מהלקוח לסגור (״אני לא סומך עליך״)
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="text-center">
              <h3 className="text-3xl md:text-4xl font-black text-black mb-8">
                לקבלת גישה מידיית לשיעור לחצו על הכפתור 👇
              </h3>
              
              <button
                onClick={handleCTAClick}
                className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-3xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
              >
                אלכס שלח לי את השיעור
              </button>
            </div>
          </ScrollReveal>
        </div>
        
      </section>

      {/* Section 4 - What You'll Learn */}
      <section className="py-16 px-4 bg-gradient-to-b from-black to-gray-900" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-4xl font-black text-center mb-12">
              בשיעור אני הולך להראות לך בדיוק:
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-4 mb-12">
              <div className="flex items-start gap-4 bg-gray-800/50 p-6 rounded-2xl border-2 border-red-600">
                <span className="text-green-500 text-2xl flex-shrink-0">✅</span>
                <p className="text-lg md:text-xl">איך להבין מה באמת עומד מאחורי כל התנגדות ולמה זה כמעט אף פעם לא על כסף.</p>
              </div>
              
              <div className="flex items-start gap-4 bg-gray-800/50 p-6 rounded-2xl border-2 border-red-600">
                <span className="text-green-500 text-2xl flex-shrink-0">✅</span>
                <p className="text-lg md:text-xl">איך לזהות את הרגע שבו הלקוח מתחיל להתרחק ולעצור את זה בזמן.</p>
              </div>
              
              <div className="flex items-start gap-4 bg-gray-800/50 p-6 rounded-2xl border-2 border-red-600">
                <span className="text-green-500 text-2xl flex-shrink-0">✅</span>
                <p className="text-lg md:text-xl">איך לענות בצורה שמורידה הגנות ומחזירה את השיחה למסלול.</p>
              </div>
              
              <div className="flex items-start gap-4 bg-gray-800/50 p-6 rounded-2xl border-2 border-red-600">
                <span className="text-green-500 text-2xl flex-shrink-0">✅</span>
                <p className="text-lg md:text-xl">איך להפוך "יקר לי" ל־"יאללה, סוגרים" בלי לשכנע או ללחוץ.</p>
              </div>
              
              <div className="flex items-start gap-4 bg-gray-800/50 p-6 rounded-2xl border-2 border-red-600">
                <span className="text-green-500 text-2xl flex-shrink-0">✅</span>
                <p className="text-lg md:text-xl">איך לשדר ביטחון גם כשהלקוח לא בטוח בעצמו.</p>
              </div>
              
              <div className="flex items-start gap-4 bg-gray-800/50 p-6 rounded-2xl border-2 border-red-600">
                <span className="text-green-500 text-2xl flex-shrink-0">✅</span>
                <p className="text-lg md:text-xl">איך להשתמש בשאלות חכמות במקום בהסברים ארוכים.</p>
              </div>
              
              <div className="flex items-start gap-4 bg-gray-800/50 p-6 rounded-2xl border-2 border-red-600">
                <span className="text-green-500 text-2xl flex-shrink-0">✅</span>
                <p className="text-lg md:text-xl">איך לגרום ללקוח להבין לבד למה הוא צריך אותך בלי שתגיד מילה על מחיר.</p>
              </div>
              
              <div className="flex items-start gap-4 bg-gray-800/50 p-6 rounded-2xl border-2 border-red-600">
                <span className="text-green-500 text-2xl flex-shrink-0">✅</span>
                <p className="text-lg md:text-xl">איך להפוך כל התנגדות לרגע שבו אתה סוגר לא נתקע.</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 5 - Imagine Your Success */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-900 to-red-950" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <h4 className="text-3xl md:text-4xl font-bold text-center mb-12">
              תדמיין איך זה נראה כשהכול משתנה.
            </h4>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-6 text-xl md:text-2xl leading-relaxed mb-12">
              <p>
                כשאתה מתחיל שיחה עם ליד<br />
                כשאתה לא מפחד לשמוע "יקר לי" או ״אני אחשוב על זה״<br />
                כי אתה יודע בדיוק מה להגיד ואיך להפוך כל התנגדות להזדמנות לסגירה.
              </p>
              
              <p className="font-bold text-red-400">
                כשבמקום 5% סגירה אתה פתאום על 15% סגירה<br />
                וההכנסות שלך מתחילות להכפיל את עצמן ולשלש בצורה יציבה.<br />
                וכל זה בלי שאתה מעלה תקציבים או משקיע יותר על פרסום.
              </p>
              
              <p>
                כשאתה קם בבוקר עם שקט בראש<br />
                כי אתה יודע שהכסף נכנס, שהעסק רץ
              </p>
              
              <p className="font-bold">
                ואולי יותר חשוב מהכל,<br />
                שאתה יכול לבחור את הלקוחות שלך<br />
                ולעבוד רק עם אנשים שבאמת מתאימים לך.<br />
                לא עם כל אחד שמוכן לשלם.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="text-center">
              <button
                onClick={handleCTAClick}
                className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-3xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
              >
                אלכס שלח לי את השיעור עכשיו!
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 6 - The Freedom */}
      <section className="py-16 px-4 bg-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="text-center mb-12">
              <h3 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                אתה מבין?
              </h3>
              
              <h4 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-red-600">
                כשאתה מדבר בביטחון,
              </h4>
              
              <h4 className="text-3xl md:text-5xl font-bold mb-6 leading-tight text-red-600">
                מוביל את השיחה בדיוק לאן שאתה רוצה,
              </h4>
              
              <h4 className="text-3xl md:text-5xl font-bold mb-12 leading-tight text-red-600">
                ומרגיש חופשי לבחור את מי שאתה רוצה לעבוד איתו
              </h4>
              
              <h3 className="text-4xl md:text-6xl font-black text-white mb-12">
                אתה כבר לא תלוי באף אחד.
              </h3>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="space-y-6 text-xl md:text-2xl leading-relaxed text-center mb-12">
              <p>
                זה לא רק לסגור יותר עסקאות.<br />
                זה לדעת שהעסק שלך בידיים שלך<br />
                ושום התנגדות לא תעצור אותך יותר.
              </p>
              
              <p className="font-bold text-red-600">
                צפה עכשיו בשיעור על טיפול בהתנגדויות 👇
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="text-center">
              <button
                onClick={handleCTAClick}
                className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-3xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
              >
                קבל גישה לשיעור בחינם &gt;&gt;
              </button>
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

      {/* Section 7 - FAQ */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal delay={100}>
            <h3 className="text-3xl md:text-4xl font-black text-center mb-12">
              שאלות ותשובות
            </h3>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="bg-gray-800/50 border-2 border-red-600 rounded-xl px-6">
                <AccordionTrigger className="text-xl md:text-2xl font-bold text-right hover:text-red-500">
                  ❓ למי השיעור הזה מתאים?
                </AccordionTrigger>
                <AccordionContent className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  לכל בעל עסק שמקבל פניות או לידים אבל מרגיש שהשיחות נתקעות בשלב הסגירה.
                  לא משנה אם אתה מוכר שירות, מוצר דיגיטלי או פגישות: אם יש לך לידים, יש לך התנגדויות.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="bg-gray-800/50 border-2 border-red-600 rounded-xl px-6">
                <AccordionTrigger className="text-xl md:text-2xl font-bold text-right hover:text-red-500">
                  ❓ אני לא איש מכירות, זה עדיין רלוונטי לי?
                </AccordionTrigger>
                <AccordionContent className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  חד משמעית כן.
                  השיעור הזה לא מלמד למכור אלא איך לדבר עם אנשים בצורה שגורמת להם להבין בעצמם שהם צריכים אותך.
                  זו תקשורת אנושית, לא טכניקת מכירה.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="bg-gray-800/50 border-2 border-red-600 rounded-xl px-6">
                <AccordionTrigger className="text-xl md:text-2xl font-bold text-right hover:text-red-500">
                  ❓ זה שיעור תיאורטי או משהו שאני יכול ליישם מיד?
                </AccordionTrigger>
                <AccordionContent className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  זה שיעור פרקטי לחלוטין.
                  מהשנייה הראשונה אתה מקבל כלים, משפטים ודוגמאות אמיתיות משיחות אמיתיות,
                  דברים שתוכל ליישם כבר בשיחה הבאה שלך.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="bg-gray-800/50 border-2 border-red-600 rounded-xl px-6">
                <AccordionTrigger className="text-xl md:text-2xl font-bold text-right hover:text-red-500">
                  ❓ כמה זמן השיעור?
                </AccordionTrigger>
                <AccordionContent className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  24 דקות בדיוק.
                  מרוכז, ישיר ולעניין.
                  בלי הקדמות, בלי סיפורים,
                  רק כלים שיעזרו לך להבין את הראש של הלקוח ולסגור עסקאות בקלות.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="bg-gray-800/50 border-2 border-red-600 rounded-xl px-6">
                <AccordionTrigger className="text-xl md:text-2xl font-bold text-right hover:text-red-500">
                  ❓ ואם כבר סגרתי כמה עסקאות, מה אני אלמד חדש?
                </AccordionTrigger>
                <AccordionContent className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  רוב בעלי העסקים שסוגרים עסקאות עושים את זה על אינטואיציה.
                  פה אתה תלמד את המערכת שמאחורי זה. להבין למה זה עובד ואיך לשחזר את זה עם כל לקוח.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="bg-gray-800/50 border-2 border-red-600 rounded-xl px-6">
                <AccordionTrigger className="text-xl md:text-2xl font-bold text-right hover:text-red-500">
                  ❓ אני לא אוהב ללחוץ על אנשים, זה לא מרגיש לי טבעי.
                </AccordionTrigger>
                <AccordionContent className="text-lg md:text-xl text-gray-300 leading-relaxed">
                  מעולה. כי גם אני לא.
                  בדיוק בשביל זה יצרתי את השיעור הזה.
                  כדי שתראה שאפשר למכור נכון, בלי לחץ, בלי משחקים ובלי לאבד את עצמך בדרך.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 8 - Benefits Grid */}
      <section className="py-16 px-4 bg-black" dir="rtl">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal delay={100}>
            <div className="grid md:grid-cols-3 gap-6">
              
              {/* Benefit 1 */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-red-600 rounded-2xl p-8 shadow-xl">
                <div className="text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <h4 className="text-xl md:text-2xl font-bold mb-4 text-red-600">
                    גישה מיידית לשיעור המלא
                  </h4>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    ברגע שאתה נרשם תקבל גישה ישירה לשיעור ותוכל להתחיל לצפות כבר עכשיו.
                  </p>
                </div>
              </div>

              {/* Benefit 2 */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-red-600 rounded-2xl p-8 shadow-xl">
                <div className="text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <h4 className="text-xl md:text-2xl font-bold mb-4 text-red-600">
                    צפייה מכל מכשיר
                  </h4>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    מחשב, טלפון או טאבלט אתה נכנס מתי שנוח לך וממשיך מאיפה שהפסקת.
                  </p>
                </div>
              </div>

              {/* Benefit 3 */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-red-600 rounded-2xl p-8 shadow-xl">
                <div className="text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <h4 className="text-xl md:text-2xl font-bold mb-4 text-red-600">
                    גישה חוזרת ללא הגבלת זמן
                  </h4>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    תוכל לחזור לשיעור שוב ושוב ולחדד כל חלק בקצב שלך.
                  </p>
                </div>
              </div>

              {/* Benefit 4 */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-red-600 rounded-2xl p-8 shadow-xl">
                <div className="text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <h4 className="text-xl md:text-2xl font-bold mb-4 text-red-600">
                    דוגמאות אמיתיות משיחות מכירה אמיתיות
                  </h4>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    לא תיאוריה ולא משפטים של ספרים, אלא בדיוק מה שעובד בשטח עם לקוחות אמיתיים.
                  </p>
                </div>
              </div>

              {/* Benefit 5 */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-red-600 rounded-2xl p-8 shadow-xl">
                <div className="text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <h4 className="text-xl md:text-2xl font-bold mb-4 text-red-600">
                    תובנות שילוו אותך לכל החיים
                  </h4>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    הבנה עמוקה של התנגדויות ותקשורת שתשנה את הדרך שבה אתה מדבר עם לקוחות, סוגר עסקאות ומוביל אנשים לפעולה.
                  </p>
                </div>
              </div>

              {/* Benefit 6 */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-red-600 rounded-2xl p-8 shadow-xl">
                <div className="text-center">
                  <div className="text-4xl mb-4">✅</div>
                  <h4 className="text-xl md:text-2xl font-bold mb-4 text-red-600">
                    גישה לשיטה שמבוססת על יותר מעשרת אלפים תלמידים
                  </h4>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    כל מה שתראה כאן נבדק, נוסה ועבד לבעלי עסקים בדיוק כמוך, כאלה שמקבלים לידים ורוצים לראות תוצאות אמיתיות.
                  </p>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 9 - Personal Message */}
      <section className="py-16 px-4 bg-gradient-to-b from-gray-900 to-black" dir="rtl">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={100}>
            <div className="bg-gradient-to-br from-red-900/50 to-red-950/50 border-4 border-red-600 rounded-3xl p-8 md:p-16 shadow-2xl">
              <h3 className="text-3xl md:text-4xl font-black text-center mb-8 text-red-600">
                מילה אישית ממני
              </h3>
              
              <div className="space-y-6 text-xl md:text-2xl leading-relaxed">
                <p>
                  אם אתה כבר מקבל לידים לעסק שלך<br />
                  ועדיין לא סוגר כמו שאתה יודע שאתה יכול<br />
                  <span className="font-black text-red-400">השיעור הזה הוא לא המלצה, הוא חובה.</span>
                </p>
                
                <p>
                  זו לא שיחת השראה,<br />
                  זו תכנית פעולה אמיתית שתרכז לך את כל מה שאתה צריך לדעת<br />
                  כדי להפסיק להפסיד עסקאות ולשלוט בשיחות שלך.
                </p>
                
                <p>
                  אני רוצה שתראה בעצמך<br />
                  שזה לא עניין של מזל או של אופי<br />
                  זה עניין של שיטה, של הבנה ושל מיומנות<br />
                  שכל אחד יכול ללמוד.
                </p>
              </div>
              
              <div className="mt-12 text-center">
                <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                  תשקיע 24 דקות מהיום שלך,
                </h2>
                <h2 className="text-3xl md:text-5xl font-black text-red-600 mb-12 leading-tight">
                  ואני מבטיח לך שתרגיש את ההבדל כבר בשיחה הבאה.
                </h2>
                
                <p className="text-xl md:text-2xl font-bold text-white mb-8">
                  צפה עכשיו בשיעור על טיפול בהתנגדויות 👇
                </p>
                
                <button
                  onClick={handleCTAClick}
                  className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-3xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
                >
                  אני רוצה לצפות בשיעור!
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

    </div>
  );
};

export default FreeLesson;
