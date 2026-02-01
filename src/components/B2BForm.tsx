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
  doesOwnSales?: string;
  avgDealSize?: string;
  salesCycle?: string;
}

interface B2BFormProps {
  onClose: () => void;
  isOpen?: boolean;
  utmParams?: Record<string, string>;
}

const B2BForm = ({ onClose, isOpen = true, utmParams = {} }: B2BFormProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(() => {
    const searchParams = new URLSearchParams(window.location.search);
    return {
      name: "",
      email: searchParams.get("email") || "",
      phone: "",
      marketingConsent: false,
    };
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const sendWebhook = async (data: any, stepNumber: number) => {
    try {
      const dataWithTimestamp = {
        ...data,
        ...utmParams,
        formStep: stepNumber,
        source: "B2B_Sales_Form",
        timestamp: new Date().toISOString()
      };
      
      const webhookUrl = "https://hook.eu1.make.com/g0iioex9tsgh2m18f65r8xoqe69gkw83";
      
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
    setStep(2);
  };

  const handleB2BQuestion = async (field: keyof FormData, value: string, nextStep: number | "finish") => {
    const updatedData = { ...formData, [field]: value };
    setFormData(updatedData);
    
    // Send all current answers in each step
    await sendWebhook(updatedData, step);
    
    if (nextStep === "finish") {
      window.location.href = "/thank-you-99meeting";
    } else {
      setStep(nextStep);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-[2rem] p-6 md:p-12 max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#FF6B35]/30 shadow-[0_20px_60px_rgba(255,107,53,0.2)]" 
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <button
          onClick={onClose}
          className="float-left text-gray-400 hover:text-white text-3xl font-bold transition-colors"
        >
          ×
        </button>

        {/* Progress Bar & Back Button */}
        <div className="flex items-center gap-4 mb-10">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="text-gray-400 hover:text-white transition-colors text-sm font-bold flex items-center gap-1 shrink-0"
            >
              <span>→</span>
              <span>חזור</span>
            </button>
          )}
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#FF6B35] to-[#F7931E] transition-all duration-500"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {step === 1 && (
          <div className="animate-in fade-in duration-300">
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
                  className="mt-2 text-lg p-7 bg-white/5 border-[#FF6B35]/30 focus:border-[#FF6B35] text-white placeholder:text-gray-500 rounded-xl transition-all"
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
                  className="mt-2 text-lg p-7 bg-white/5 border-[#FF6B35]/30 focus:border-[#FF6B35] text-white placeholder:text-gray-500 rounded-xl transition-all"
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
                  className="mt-2 text-lg p-7 bg-white/5 border-[#FF6B35]/30 focus:border-[#FF6B35] text-white placeholder:text-gray-500 rounded-xl transition-all"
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
                  className="mt-1 border-[#FF6B35] data-[state=checked]:bg-[#FF6B35]"
                />
                <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer text-gray-300">
                  אני מאשר/ת קבלת דיוור שיווקי ומידע רלוונטי *
                </Label>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-8 text-2xl font-black rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-[#FF6B35] to-[#F7931E] hover:from-[#F7931E] hover:to-[#FF6B35] text-white shadow-lg shadow-[#FF6B35]/20"
              >
                {isSubmitting ? "שולח..." : "המשך לשאלון ←"}
              </Button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-300">
            <h2 className="text-3xl font-black text-white mb-4 text-center">
              האם אתה עושה את שיחות המכירה בעצמך?
            </h2>
            <p className="text-gray-400 text-center mb-8 text-lg">בחר את האופציה שמתארת אותך הכי טוב</p>
            <div className="grid grid-cols-1 gap-4">
              {[
                "כן, אני עושה הכל לבד",
                "יש לי צוות אבל אני עדיין מעורב",
                "יש לי צוות מכירות מלא",
                "לא יודע / אחר"
              ].map((opt) => (
                <Button
                  key={opt}
                  onClick={() => handleB2BQuestion("doesOwnSales", opt, 3)}
                  className="w-full py-8 text-xl font-bold rounded-xl border-2 border-[#FF6B35]/20 bg-white/5 hover:bg-[#FF6B35]/10 hover:border-[#FF6B35] text-white transition-all"
                >
                  {opt}
                </Button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-300">
            <h2 className="text-3xl font-black text-white mb-4 text-center">
              מה גודל העסקה הממוצעת שלך?
            </h2>
            <p className="text-gray-400 text-center mb-8 text-lg">בחר את הטווח הממוצע לעסקה אחת</p>
            <div className="grid grid-cols-1 gap-4">
              {[
                "עד 5,000 ₪",
                "5,000 - 20,000 ₪",
                "20,000 - 100,000 ₪",
                "מעל 100,000 ₪",
                "לא יודע"
              ].map((opt) => (
                <Button
                  key={opt}
                  onClick={() => handleB2BQuestion("avgDealSize", opt, 4)}
                  className="w-full py-8 text-xl font-bold rounded-xl border-2 border-[#FF6B35]/20 bg-white/5 hover:bg-[#FF6B35]/10 hover:border-[#FF6B35] text-white transition-all"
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
              מה אורך מחזור המכירה שלך?
            </h2>
            <p className="text-gray-400 text-center mb-8 text-lg">כמה זמן לוקח מרגע הליד ועד הסגירה?</p>
            <div className="grid grid-cols-1 gap-4">
              {[
                "סגירה במקום (שיחה אחת)",
                "עד שבוע",
                "שבוע עד חודש",
                "מעל חודש (תהליך ארוך)",
                "לא יודע"
              ].map((opt) => (
                <Button
                  key={opt}
                  onClick={() => handleB2BQuestion("salesCycle", opt, "finish")}
                  className="w-full py-8 text-xl font-bold rounded-xl border-2 border-[#FF6B35]/20 bg-white/5 hover:bg-[#FF6B35]/10 hover:border-[#FF6B35] text-white transition-all"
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

export default B2BForm;
