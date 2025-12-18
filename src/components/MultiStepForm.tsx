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
}

const MultiStepForm = ({ onClose, utmParams = {}, isSimpleForm = false, customWebhook }: MultiStepFormProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    marketingConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendWebhook = async (data: any) => {
    try {
      const dataWithTimestamp = {
        ...data,
        ...utmParams,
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
    await sendWebhook(formData);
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
    await sendWebhook(updatedData);
    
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
    await sendWebhook(updatedData);
    setStep(3);
  };

  const handleLeadsPerMonthSelect = async (leads: string) => {
    const updatedData = { ...formData, leadsPerMonth: leads };
    setFormData(updatedData);
    await sendWebhook(updatedData);
    setStep(4);
  };

  const handleClosingRateSelect = async (rate: string) => {
    const updatedData = { ...formData, closingRate: rate };
    setFormData(updatedData);
    await sendWebhook(updatedData);
    
    // Navigate to thank you page
    window.location.href = "/thank-you-99meeting";
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-gradient-to-br from-blue-950 via-gray-900 to-black rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border-2 border-blue-800" 
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <button
          onClick={onClose}
          className="float-left text-gray-400 hover:text-white text-3xl font-bold"
        >
          ×
        </button>

        {step === 1 && (
          <div>
            <h2 className="text-3xl font-black text-white mb-6 text-center">
              בוא נתחיל! מלא את הפרטים שלך
            </h2>
            <form onSubmit={handleInitialSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-lg font-bold text-white">שם מלא *</Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-2 text-lg p-6 bg-white/10 border-blue-700 text-white placeholder:text-gray-400"
                  placeholder="השם המלא שלך"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-lg font-bold text-white">אימייל *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-2 text-lg p-6 bg-white/10 border-blue-700 text-white placeholder:text-gray-400"
                  placeholder="האימייל שלך"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-lg font-bold text-white">טלפון *</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="mt-2 text-lg p-6 bg-white/10 border-blue-700 text-white placeholder:text-gray-400"
                  placeholder="מספר הטלפון שלך"
                  required
                />
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="consent"
                  checked={formData.marketingConsent}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, marketingConsent: checked as boolean })
                  }
                  className="mt-1 border-blue-700"
                />
                <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer text-gray-300">
                  אני מאשר/ת קבלת דיוור שיווקי ומידע רלוונטי *
                </Label>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white py-6 text-xl font-bold"
              >
                {isSubmitting ? "שולח..." : isSimpleForm ? "אני רוצה לשמוע פרטים" : "המשך לשאלון →"}
              </Button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-3xl font-black text-white mb-8 text-center">
              במה אתה עוסק?
            </h2>
            {formData.occupation !== "אחר" ? (
              <div className="space-y-4">
                <Button
                  onClick={() => handleOccupationSelect("ייעוץ")}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
                >
                  ייעוץ
                </Button>
                <Button
                  onClick={() => handleOccupationSelect("טיפול")}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
                >
                  טיפול
                </Button>
                <Button
                  onClick={() => handleOccupationSelect("אימון")}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
                >
                  אימון
                </Button>
                <Button
                  onClick={() => handleOccupationSelect("דיגיטל")}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
                >
                  דיגיטל
                </Button>
                <Button
                  onClick={() => handleOccupationSelect("אחר")}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
                >
                  אחר
                </Button>
              </div>
            ) : (
              <form onSubmit={handleOccupationOtherSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="occupationOther" className="text-lg font-bold text-white">במה אתה עוסק? *</Label>
                  <Input
                    id="occupationOther"
                    type="text"
                    value={formData.occupationOther || ""}
                    onChange={(e) => setFormData({ ...formData, occupationOther: e.target.value })}
                    className="mt-2 text-lg p-6 bg-white/10 border-blue-700 text-white placeholder:text-gray-400"
                    placeholder="הזן במה אתה עוסק"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white py-6 text-xl font-bold"
                >
                  המשך →
                </Button>
              </form>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-3xl font-black text-white mb-8 text-center">
              כמה לידים נכנסים בחודש?
            </h2>
            <div className="space-y-4">
              <Button
                onClick={() => handleLeadsPerMonthSelect("מתחת ל-10")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
              >
                מתחת ל-10
              </Button>
              <Button
                onClick={() => handleLeadsPerMonthSelect("10-30")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
              >
                10-30
              </Button>
              <Button
                onClick={() => handleLeadsPerMonthSelect("מעל 30")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
              >
                מעל 30
              </Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-3xl font-black text-white mb-8 text-center">
              מה יחס הסגירות הממוצע שלך?
            </h2>
            <div className="space-y-4">
              <Button
                onClick={() => handleClosingRateSelect("עד 10%")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
              >
                עד 10%
              </Button>
              <Button
                onClick={() => handleClosingRateSelect("10-50%")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
              >
                10-50%
              </Button>
              <Button
                onClick={() => handleClosingRateSelect("מעל 50%")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
              >
                מעל 50%
              </Button>
              <Button
                onClick={() => handleClosingRateSelect("לא יודע")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
              >
                לא יודע
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;
