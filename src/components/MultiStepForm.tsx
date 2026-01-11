import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";

interface FormData {
  name: string;
  email: string;
  phone: string;
  marketingConsent: boolean;
  occupation?: string;
  occupationOther?: string;
  leadsPerMonth?: string;
  closingRate?: string;
}

interface MultiStepFormProps {
  onClose: () => void;
  utmParams?: Record<string, string>;
  isSimpleForm?: boolean;
  customWebhook?: string;
  variant?: "default" | "best-seller";
  isOpen?: boolean;
}

const MultiStepForm = ({ onClose, utmParams = {}, isSimpleForm = false, customWebhook, variant = "default", isOpen = true }: MultiStepFormProps) => {
  const [step, setStep] = useState(1);
  const isBestSeller = variant === "best-seller";

  if (!isOpen) return null;

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    marketingConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendWebhook = async (data: any, stepNumber: number) => {
    try {
      const dataWithTimestamp = {
        ...data,
        ...utmParams,
        formStep: stepNumber,
        formVariant: variant,
        source: isSimpleForm ? "BestSellerOTO_SimpleForm" : "MultiStepForm",
        timestamp: new Date().toISOString()
      };
      
      const webhookUrl = customWebhook || "https://hook.eu1.make.com/sj4zul1qe9hs840ilwvy4op09mld222x";
      
      await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataWithTimestamp),
        keepalive: true
      });
    } catch (error) {
      console.error("Webhook error:", error);
    }
  };

  const handleInitialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.marketingConsent) {
      alert("אנא מלא את כל השדות ואשר את הסכמתך לקבלת דיוור");
      return;
    }

    setIsSubmitting(true);
    await sendWebhook(formData, 1);
    setIsSubmitting(false);
    
    if (isSimpleForm) {
      window.location.href = "/typ-free-lesson";
    } else {
      setStep(2);
    }
  };

  const handleOccupationSelect = async (occupation: string) => {
    const updatedData = { ...formData, occupation };
    setFormData(updatedData);
    await sendWebhook(updatedData, 2);
    
    if (occupation === "אחר") {
      // Stay on step 2 to show the "other" input field
    } else {
      setStep(3);
    }
  };

  const handleOccupationOtherSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.occupationOther) {
      alert("אנא הזן במה אתה עוסק");
      return;
    }

    const updatedData = { ...formData, occupation: `אחר: ${formData.occupationOther}` };
    setFormData(updatedData);
    await sendWebhook(updatedData, 2);
    setStep(3);
  };

  const handleLeadsPerMonthSelect = async (leads: string) => {
    const updatedData = { ...formData, leadsPerMonth: leads };
    setFormData(updatedData);
    await sendWebhook(updatedData, 3);
    setStep(4);
  };

  const handleClosingRateSelect = async (rate: string) => {
    const updatedData = { ...formData, closingRate: rate };
    setFormData(updatedData);
    await sendWebhook(updatedData, 4);
    
    // Navigate to thank you page
    if (isBestSeller) {
      window.location.href = "/best-seller";
    } else {
      window.location.href = "/thank-you-99meeting";
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className={`bg-gradient-to-br ${
          isBestSeller 
            ? "from-[#1a0505] via-[#0a0a0a] to-black border-red-600/50 shadow-[0_20px_60px_rgba(220,38,38,0.3)]" 
            : "from-blue-950 via-gray-900 to-black border-blue-800 shadow-[0_20px_60px_rgba(30,58,138,0.3)]"
        } rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-12 max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2`} 
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <button
          onClick={onClose}
          className="float-left text-gray-400 hover:text-white text-3xl font-bold transition-colors"
        >
          ×
        </button>

        {/* Progress Bar */}
        {!isSimpleForm && (
          <div className="w-full h-2 bg-white/10 rounded-full mb-10 overflow-hidden">
            <div 
              className={`h-full transition-all duration-500 ${
                isBestSeller ? 'bg-gradient-to-r from-red-600 to-yellow-500 shadow-[0_0_15px_rgba(220,38,38,0.5)]' : 'bg-blue-600'
              }`}
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4 text-center">
              בוא נתחיל! 
            </h2>
            <p className="text-gray-400 text-center mb-8 text-lg">מלא את הפרטים שלך כדי שנוכל לחזור אליך</p>
            <form onSubmit={handleInitialSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-lg font-bold text-white mb-2 block">שם מלא *</Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`mt-2 text-lg p-7 bg-white/5 ${
                    isBestSeller ? 'border-red-600/30 focus:border-red-600' : 'border-blue-700 focus:border-blue-500'
                  } text-white placeholder:text-gray-500 rounded-xl transition-all`}
                  placeholder="השם המלא שלך"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-lg font-bold text-white mb-2 block">אימייל *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`mt-2 text-lg p-7 bg-white/5 ${
                    isBestSeller ? 'border-red-600/30 focus:border-red-600' : 'border-blue-700 focus:border-blue-500'
                  } text-white placeholder:text-gray-500 rounded-xl transition-all`}
                  placeholder="האימייל שלך"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-lg font-bold text-white mb-2 block">טלפון *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={`mt-2 text-lg p-7 bg-white/5 ${
                    isBestSeller ? 'border-red-600/30 focus:border-red-600' : 'border-blue-700 focus:border-blue-500'
                  } text-white placeholder:text-gray-500 rounded-xl transition-all`}
                  placeholder="מספר הטלפון שלך"
                  required
                />
              </div>

              <div className="flex items-start gap-3 bg-white/5 p-4 rounded-xl">
                <Checkbox
                  id="consent"
                  checked={formData.marketingConsent}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, marketingConsent: checked as boolean })
                  }
                  className={`mt-1 ${isBestSeller ? 'border-red-600 data-[state=checked]:bg-red-600' : 'border-blue-700'}`}
                />
                <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer text-gray-300">
                  אני מאשר/ת קבלת דיוור שיווקי ומידע רלוונטי *
                </Label>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-8 text-2xl font-black rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] ${
                  isBestSeller 
                    ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 shadow-lg shadow-red-600/30' 
                    : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 shadow-lg shadow-blue-600/30'
                } text-white`}
              >
                {isSubmitting ? "שולח..." : isSimpleForm ? "אני רוצה לשמוע פרטים" : "המשך לשאלון ←"}
              </Button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-300">
            <h2 className="text-3xl font-black text-white mb-4 text-center">
              במה אתה עוסק?
            </h2>
            <p className="text-gray-400 text-center mb-8 text-lg">בחר את התחום שהכי קרוב לעסק שלך</p>
            {formData.occupation !== "אחר" ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["ייעוץ", "טיפול", "אימון", "דיגיטל", "אחר"].map((opt) => (
                  <Button
                    key={opt}
                    onClick={() => handleOccupationSelect(opt)}
                    className={`w-full py-8 text-xl font-bold rounded-xl border-2 transition-all hover:scale-105 ${
                      isBestSeller 
                        ? 'bg-white/5 border-red-600/20 hover:border-red-600 hover:bg-red-600/10 text-white' 
                        : 'bg-gray-800 border-transparent hover:bg-gray-700 text-white'
                    }`}
                  >
                    {opt}
                  </Button>
                ))}
              </div>
            ) : (
              <form onSubmit={handleOccupationOtherSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="occupationOther" className="text-lg font-bold text-white mb-2 block">במה אתה עוסק? *</Label>
                  <Input
                    id="occupationOther"
                    type="text"
                    value={formData.occupationOther || ""}
                    onChange={(e) => setFormData({ ...formData, occupationOther: e.target.value })}
                    className={`mt-2 text-lg p-7 bg-white/5 ${
                      isBestSeller ? 'border-red-600/30 focus:border-red-600' : 'border-blue-700 focus:border-blue-500'
                    } text-white placeholder:text-gray-500 rounded-xl transition-all`}
                    placeholder="הזן במה אתה עוסק"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className={`w-full py-8 text-2xl font-black rounded-xl transition-all ${
                    isBestSeller 
                      ? 'bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 shadow-lg shadow-red-600/30' 
                      : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600'
                  } text-white`}
                >
                  המשך ←
                </Button>
              </form>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-300">
            <h2 className="text-3xl font-black text-white mb-4 text-center">
              כמה לידים נכנסים בחודש?
            </h2>
            <p className="text-gray-400 text-center mb-8 text-lg">בחר את הטווח הממוצע שלך</p>
            <div className="grid grid-cols-1 gap-4">
              {["מתחת ל-10", "10-30", "מעל 30"].map((opt) => (
                <Button
                  key={opt}
                  onClick={() => handleLeadsPerMonthSelect(opt)}
                  className={`w-full py-8 text-xl font-bold rounded-xl border-2 transition-all hover:scale-[1.02] ${
                    isBestSeller 
                      ? 'bg-white/5 border-red-600/20 hover:border-red-600 hover:bg-red-600/10 text-white' 
                      : 'bg-gray-800 border-transparent hover:bg-gray-700 text-white'
                  }`}
                >
                  {opt}
                </Button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-300">
            <h2 className="text-3xl font-black text-white mb-4 text-center">
              מה יחס הסגירות הממוצע שלך?
            </h2>
            <p className="text-gray-400 text-center mb-8 text-lg">בחר את האחוז הכי קרוב למציאות</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {["עד 10%", "10-50%", "מעל 50%", "לא יודע"].map((opt) => (
                <Button
                  key={opt}
                  onClick={() => handleClosingRateSelect(opt)}
                  className={`w-full py-8 text-xl font-bold rounded-xl border-2 transition-all hover:scale-105 ${
                    isBestSeller 
                      ? 'bg-white/5 border-red-600/20 hover:border-red-600 hover:bg-red-600/10 text-white' 
                      : 'bg-gray-800 border-transparent hover:bg-gray-700 text-white'
                  }`}
                >
                  {opt}
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;
