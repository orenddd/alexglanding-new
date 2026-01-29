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
    (window as any).fbq('init', '1087089366841063', {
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
      revenue,
      ...utmParams
    });
    setIsSubmitting(false);
    setCurrentStep(5);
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
      revenue: formData.revenue, 
      leads,
      score: totalScore,
      ...utmParams
    });
    setIsSubmitting(false);
    setCurrentStep(6);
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
    
    // Redirect to best-seller-one-time-offer page with all user data
    const params = new URLSearchParams({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      isBusinessOwner: formData.isBusinessOwner,
      wantsToImprove: formData.wantsToImprove,
      revenue: formData.revenue,
      leads: formData.leads,
      closingRate: closingRate,
      ...utmParams
    });
    window.location.href = `/best-seller-one-time-offer?${params.toString()}`;
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-cyan-500/30" dir="rtl">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.03]" />
      </div>

      {/* Multi-Step Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px] bg-[#0a0a0a] border border-white/10 text-white p-0 overflow-hidden rounded-[2rem]" dir="rtl">
          <div className="relative">
            {/* Progress Bar */}
            <div className="h-1.5 bg-white/5">
              <div 
                className="h-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)] transition-all duration-500"
                style={{ width: `${(currentStep / 6) * 100}%` }}
              />
            </div>

            <div className="p-8 md:p-12">
              {/* Step 1: Name & Email */}
              {currentStep === 1 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center space-y-2">
                    <h3 className="text-3xl font-black text-white">
                      כמעט שם! 🎯
                    </h3>
                    <p className="text-gray-400 text-lg">
                      תגיד לי איך קוראים לך ולאיזה מייל לשלוח את השיעור?
                    </p>
                  </div>
                  
                  <form onSubmit={handleStep1Submit} className="space-y-4">
                    <div className="space-y-4">
                      <Input
                        type="text"
                        placeholder="השם שלך"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full h-16 px-6 bg-white/5 border-white/10 text-white text-lg rounded-2xl focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                        required
                        disabled={isSubmitting}
                      />
                      
                      <Input
                        type="email"
                        placeholder="לאיזה מייל לשלוח את השיעור"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-16 px-6 bg-white/5 border-white/10 text-white text-lg rounded-2xl focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                        required
                        disabled={isSubmitting}
                      />
                      
                      <Input
                        type="tel"
                        placeholder="מספר הטלפון שלך"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full h-16 px-6 bg-white/5 border-white/10 text-white text-lg rounded-2xl focus:ring-cyan-500/50 focus:border-cyan-500 transition-all"
                        required
                        disabled={isSubmitting}
                      />
                    </div>
                    
                    <div className="flex items-start gap-3 p-4 rounded-2xl bg-white/5 border border-white/5">
                      <input
                        type="checkbox"
                        id="marketingConsent"
                        checked={formData.marketingConsent}
                        onChange={(e) => setFormData({ ...formData, marketingConsent: e.target.checked })}
                        className="mt-1 w-5 h-5 rounded border-white/10 bg-white/5 text-cyan-500 focus:ring-cyan-500/50 transition-all"
                        required
                        disabled={isSubmitting}
                      />
                      <label htmlFor="marketingConsent" className="text-sm text-gray-400 leading-relaxed cursor-pointer">
                        אני מאשר/ת קבלת תכנים שיווקיים ומידע על מוצרים ושירותים חדשים באמצעות דואר אלקטרוני וטלפון
                      </label>
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full h-16 bg-white text-black hover:bg-cyan-400 font-black text-xl rounded-2xl transition-all duration-300 shadow-xl disabled:opacity-50"
                    >
                      {isSubmitting ? "שולח..." : "המשך ←"}
                    </button>
                  </form>
                </div>
              )}

              {/* Step 2: Business Owner */}
              {currentStep === 2 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center space-y-2">
                    <h3 className="text-3xl font-black text-white">מעולה! 👏</h3>
                    <p className="text-gray-400 text-lg">האם אתה בעל עסק?</p>
                  </div>
                  
                  <div className="grid gap-4">
                    {["כן", "לא"].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleBusinessOwnerSelect(option)}
                        disabled={isSubmitting}
                        className="w-full h-20 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xl font-bold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Want to Improve */}
              {currentStep === 3 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center space-y-2">
                    <h3 className="text-3xl font-black text-white">מצוין! 🚀</h3>
                    <p className="text-gray-400 text-lg">האם היית רוצה לשפר את אחוזי הסגירה שלך?</p>
                  </div>
                  
                  <div className="grid gap-4">
                    {["כן", "לא"].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleImproveSelect(option)}
                        disabled={isSubmitting}
                        className="w-full h-20 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xl font-bold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Revenue */}
              {currentStep === 4 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center space-y-2">
                    <h3 className="text-3xl font-black text-white">יופי! 🎯</h3>
                    <p className="text-gray-400 text-lg">כמה כסף אתה מכניס היום בחודש מהעסק?</p>
                  </div>
                  
                  <div className="grid gap-4">
                    {[
                      { label: "עד 8,000 ₪", value: "עד 8000" },
                      { label: "8,000 - 150,000 ₪", value: "8000-150000" },
                      { label: "150,000 ₪ ומעלה", value: "150000 ומעלה" }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleRevenueSelect(option.value)}
                        disabled={isSubmitting}
                        className="w-full h-20 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xl font-bold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5: Leads */}
              {currentStep === 5 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center space-y-2">
                    <h3 className="text-3xl font-black text-white">מצוין! 🔥</h3>
                    <p className="text-gray-400 text-lg">כמה לידים אתה מקבל בחודש?</p>
                  </div>
                  
                  <div className="grid gap-4">
                    {[
                      { label: "מתחת ל-10", value: "מתחת ל10" },
                      { label: "10-30", value: "10-30" },
                      { label: "30 ומעלה", value: "30 ומעלה" }
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleLeadsSelect(option.value)}
                        disabled={isSubmitting}
                        className="w-full h-20 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-xl font-bold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 6: Closing Rate */}
              {currentStep === 6 && (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="text-center space-y-2">
                    <h3 className="text-3xl font-black text-white">שאלה אחרונה! 🎉</h3>
                    <p className="text-gray-400 text-lg">מה אחוז הסגירה שלך היום?</p>
                  </div>
                  
                  <div className="grid gap-4">
                    {["עד 5%", "5%-10%", "10% ומעלה", "לא יודע"].map((option) => (
                      <button
                        key={option}
                        onClick={() => handleClosingRateSelect(option)}
                        disabled={isSubmitting}
                        className="w-full h-16 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-lg font-bold transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Header / Logo */}
      <header className="relative z-20 pt-12 pb-8 flex flex-col items-center">
        <ScrollReveal delay={100}>
          <div className="relative group">
            <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <img 
              src="/lovable-uploads/LOGO.webp" 
              alt="Logo" 
              className="h-12 md:h-16 relative z-10 brightness-110"
            />
          </div>
          
          <div className="mt-8 inline-flex items-center gap-2 px-6 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.2)]">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span className="text-sm md:text-base font-black tracking-wider text-cyan-400 uppercase">100% בחינם</span>
          </div>
        </ScrollReveal>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 pt-8 pb-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal delay={200}>
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-7xl font-black tracking-tight leading-[1.1]">
                  <span className="block text-white">גלה איך סוף סוף להתמודד עם התנגדויות כמו</span>
                  <span className="block mt-2 bg-gradient-to-l from-cyan-400 via-cyan-300 to-white bg-clip-text text-transparent">
                    ״יקר לי״ ו״אני צריך לחשוב על זה״
                  </span>
                </h1>
              </div>

              {/* Video Preview / CTA Container */}
              <div className="relative max-w-4xl mx-auto mt-12 group">
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-[2rem] blur-2xl opacity-50 group-hover:opacity-75 transition duration-1000" />
                
                <div className="relative aspect-video rounded-[1.5rem] md:rounded-[2rem] overflow-hidden border border-white/10 bg-gray-900 shadow-2xl">
                  {/* Placeholder Image with Play Button */}
                  <div className="absolute inset-0">
                    <img 
                      src="/lovable-uploads/free_lesson_photo.png" 
                      alt="Free Lesson Preview" 
                      className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button 
                      onClick={handleCTAClick}
                      className="group/play relative flex items-center justify-center w-20 h-20 md:w-28 md:h-28"
                    >
                      <div className="absolute inset-0 bg-cyan-500 rounded-full blur-md opacity-40 group-hover/play:scale-125 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full shadow-xl group-hover/play:scale-110 transition-transform duration-500" />
                      <div className="relative z-10 w-0 h-0 border-t-[12px] border-t-transparent border-r-[20px] border-r-white border-b-[12px] border-b-transparent mr-1" />
                    </button>
                  </div>

                  {/* Objections Floating Badges (Replacing the list) */}
                  <div className="absolute top-6 right-6 flex flex-col gap-3 pointer-events-none">
                    {["❌ יקר לי", "❌ אדבר עם אשתי", "❌ צריך לחשוב"].map((text, i) => (
                      <div 
                        key={i}
                        className="px-4 py-2 rounded-lg bg-black/60 backdrop-blur-md border border-white/10 text-white text-sm font-bold shadow-lg transform -rotate-2"
                        style={{ animationDelay: `${i * 200}ms` }}
                      >
                        {text}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto pt-8">
                {[
                  "זיהוי התנגדויות אמיתיות",
                  "מענה נכון בלי לחץ",
                  "סגירה בביטחון מלא"
                ].map((benefit, i) => (
                  <div key={i} className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-cyan-500" />
                    </div>
                    <span className="text-sm md:text-base font-semibold text-gray-200">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Problem Section - Dark & Moody */}
      <section className="relative z-10 py-24 px-4 bg-[#080808]">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="text-center space-y-12">
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                כמה פעמים יצאת משיחה טובה שבה הלקוח התעניין,<br className="hidden md:block" />
                ואז פתאום… <span className="text-cyan-500">משהו השתנה?</span>
              </h2>

              <div className="grid gap-8">
                <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 space-y-6">
                  <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
                    הטון שלו ירד, אתה הרגשת את זה, והמשפט הבא היה אחד מהקלאסיים:
                    <br />
                    <span className="text-white font-bold italic">"אני צריך לחשוב על זה"</span> או <span className="text-white font-bold italic">"תן לי לחזור אליך"</span>.
                  </p>
                  
                  <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                  
                  <p className="text-xl md:text-2xl font-bold text-cyan-400">
                    וברגע הזה, רוב בעלי העסקים יעשו בדיוק את אותה טעות.
                  </p>
                </div>

                <div className="space-y-6 text-lg md:text-xl text-gray-400">
                  <p>
                    הם יתחילו להסביר שוב את מה שכבר אמרו, להדגיש את הערך, להוריד קצת במחיר, או לנסות לשכנע שזה באמת כדאי.
                  </p>
                  <p className="text-white font-bold">
                    והכי גרוע - לפעמים הם פשוט יוותרו על העסקה ויגידו ״תחזור אליי אם זה יהיה רלוונטי״
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Insight Section - High Contrast */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="relative p-1 rounded-[2.5rem] bg-gradient-to-br from-cyan-500/50 via-cyan-500/10 to-transparent">
              <div className="bg-[#0a0a0a] rounded-[2.4rem] p-10 md:p-16 text-center space-y-8">
                <p className="text-xl md:text-2xl text-gray-400">
                  עוד לפני שאתם רואים את השיעור אני רוצה שתזכרו את זה טוב טוב:
                  <br />
                  הליד שלך לא צריך שתסביר לו שוב למה השירות שלך טוב,
                </p>
                
                <h3 className="text-4xl md:text-6xl font-black bg-gradient-to-l from-cyan-400 to-cyan-200 bg-clip-text text-transparent">
                  הוא צריך שתראה לו שאתה מבין את ההתנגדות שלו!
                </h3>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Solution Section - Modern & Clean */}
      <section className="relative z-10 py-24 px-4 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal>
            <div className="text-center space-y-16">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold">
                  אחרי יותר מ־10,000 תלמידים,
                  <br />
                  <span className="text-gray-500">אלפי שיחות מכירה וליווי של בעלי עסקים.</span>
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8 text-right" dir="rtl">
                <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-2xl">✨</div>
                  <h4 className="text-2xl font-bold text-white">השיטה שמשנה הכל</h4>
                  <p className="text-gray-400 leading-relaxed">
                    פיתחתי שיטה שעוזרת להפוך כל התנגדות לרגע של סגירה, בלי לשכנע, בלי ללחוץ ובלי משחקים.
                  </p>
                </div>

                <div className="p-8 rounded-3xl bg-cyan-500 text-black space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-black/10 flex items-center justify-center text-black text-2xl">🎯</div>
                  <h4 className="text-2xl font-bold">מה תלמד בשיעור?</h4>
                  <p className="font-medium leading-relaxed">
                    איך לזהות את ההתנגדות האמיתית שמסתתרת מאחורי כל "יקר לי" או "אני צריך לחשוב על זה".
                  </p>
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={handleCTAClick}
                  className="group relative px-12 py-6 rounded-2xl bg-white text-black font-black text-xl md:text-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
                >
                  <span className="relative z-10">קבל גישה לשיעור בחינם</span>
                  <div className="absolute inset-0 rounded-2xl bg-cyan-400 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300" />
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Checklist Section */}
      <section className="relative z-10 py-24 px-4 bg-white/[0.02]">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="space-y-12">
              <h3 className="text-3xl md:text-4xl font-bold text-center">בשיעור אני הולך להראות לך בדיוק:</h3>
              
              <div className="grid gap-4">
                {[
                  "איך להבין מה באמת עומד מאחורי כל התנגדות ולמה זה כמעט אף פעם לא על כסף.",
                  "איך לזהות את הרגע שבו הלקוח מתחיל להתרחק ולעצור את זה בזמן.",
                  "איך לענות בצורה שמורידה הגנות ומחזירה את השיחה למסלול.",
                  "איך להפוך \"יקר לי\" ל־\"יאללה, סוגרים\" בלי לשכנע או ללחוץ.",
                  "איך לשדר ביטחון גם כשהלקוח לא בטוח בעצמו.",
                  "איך להשתמש בשאלות חכמות במקום בהסברים ארוכים.",
                  "איך לגרום ללקוח להבין לבד למה הוא צריך אותך בלי שתגיד מילה על מחיר."
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-cyan-500/30 transition-colors group">
                    <div className="mt-1 w-6 h-6 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-500 group-hover:bg-cyan-500 group-hover:text-black transition-all">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-lg text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials - Clean Video Grid */}
      <section className="relative z-10 py-24 px-4">
        <div className="container mx-auto max-w-5xl">
          <ScrollReveal>
            <div className="space-y-12">
              <div className="text-center space-y-4">
                <h3 className="text-3xl md:text-5xl font-bold">הצטרף לאלפי תלמידים מצליחים</h3>
                <p className="text-gray-500 text-lg">סיפורי הצלחה מהשטח</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="aspect-video rounded-3xl overflow-hidden border border-white/10 bg-gray-900 shadow-2xl">
                  <iframe
                    src="https://player.vimeo.com/video/864397454?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="aspect-video rounded-3xl overflow-hidden border border-white/10 bg-gray-900 shadow-2xl">
                  <iframe
                    src="https://player.vimeo.com/video/921965863?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section - Modern Accordion */}
      <section className="relative z-10 py-24 px-4 bg-white/[0.01]">
        <div className="container mx-auto max-w-3xl">
          <ScrollReveal>
            <div className="space-y-12">
              <h3 className="text-3xl md:text-4xl font-bold text-center">שאלות נפוצות</h3>
              
              <Accordion type="single" collapsible className="space-y-4">
                {[
                  { q: "למי השיעור הזה מתאים?", a: "לכל בעל עסק שמקבל פניות או לידים אבל מרגיש שהשיחות נתקעות בשלב הסגירה. לא משנה אם אתה מוכר שירות, מוצר דיגיטלי או פגישות: אם יש לך לידים, יש לך התנגדויות." },
                  { q: "אני לא איש מכירות, זה עדיין רלוונטי לי?", a: "חד משמעית כן. השיעור הזה לא מלמד למכור אלא איך לדבר עם אנשים בצורה שגורמת להם להבין בעצמם שהם צריכים אותך. זו תקשורת אנושית, לא טכניקת מכירה." },
                  { q: "זה שיעור תיאורטי או משהו שאני יכול ליישם מיד?", a: "זה שיעור פרקטי לחלוטין. מהשנייה הראשונה אתה מקבל כלים, משפטים ודוגמאות אמיתיות משיחות אמיתיות, דברים שתוכל ליישם כבר בשיחה הבאה שלך." },
                  { q: "כמה זמן השיעור?", a: "24 דקות בדיוק. מרוכז, ישיר ולעניין. בלי הקדמות, בלי סיפורים, רק כלים שיעזרו לך להבין את הראש של הלקוח ולסגור עסקאות בקלות." }
                ].map((item, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border border-white/5 bg-white/[0.02] rounded-2xl px-6 overflow-hidden">
                    <AccordionTrigger className="text-lg md:text-xl font-bold text-right py-6 hover:text-cyan-400 transition-colors">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-400 text-lg leading-relaxed pb-6">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Final CTA - High Impact */}
      <section className="relative z-10 py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-cyan-500/10 blur-[150px] rounded-full" />
        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <ScrollReveal>
            <div className="space-y-12">
              <h2 className="text-4xl md:text-7xl font-black leading-tight">
                מוכן לשלוט ב
                <span className="text-cyan-500">מכירות שלך?</span>
              </h2>
              
              <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto">
                תשקיע 24 דקות מהיום שלך, ואני מבטיח לך שתרגיש את ההבדל כבר בשיחה הבאה.
              </p>

              <div className="pt-4">
                <button
                  onClick={handleCTAClick}
                  className="group relative px-16 py-8 rounded-3xl bg-cyan-500 text-black font-black text-2xl md:text-3xl transition-all duration-500 hover:scale-110 hover:shadow-[0_0_50px_rgba(6,182,212,0.4)]"
                >
                  אני רוצה לצפות בשיעור!
                </button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 border-t border-white/5 text-center">
        <div className="container mx-auto px-4 space-y-6">
          <img src="/lovable-uploads/LOGO.webp" alt="Logo" className="h-8 mx-auto opacity-50" />
          <p className="text-gray-600 text-sm">© 2026 אלכס גורבצ'וב. כל הזכויות שמורות.</p>
        </div>
      </footer>

    </div>
  );
};

export default FreeLesson;
