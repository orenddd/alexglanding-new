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
  income?: string;
  blocking?: string;
  callDay?: string;
  callTime?: string;
}

interface MultiStepFormProps {
  onClose: () => void;
}

const MultiStepForm = ({ onClose }: MultiStepFormProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    marketingConsent: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendWebhook = async (data: FormData) => {
    try {
      const dataWithTimestamp = {
        ...data,
        timestamp: new Date().toISOString()
      };
      await fetch("https://hook.eu2.make.com/2fmq9n1bpjx4pax1ahy6rov2kr2p2r52", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataWithTimestamp),
      });
    } catch (error) {
      console.error("Webhook error:", error);
    }
  };

  const getDateString = (daysFromNow: number) => {
    const date = new Date();
    date.setDate(date.getDate() + daysFromNow);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear()).slice(-2);
    return `${day}.${month}.${year}`;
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
    setStep(2);
  };

  const handleIncomeSelect = async (income: string) => {
    const updatedData = { ...formData, income };
    setFormData(updatedData);
    await sendWebhook(updatedData);
    setStep(3);
  };

  const handleBlockingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.blocking) return;

    const updatedData = { ...formData };
    setFormData(updatedData);
    await sendWebhook(updatedData);
    setStep(4);
  };

  const handleCallSchedule = async (day: string, time: string) => {
    const updatedData = { ...formData, callDay: day, callTime: time };
    setFormData(updatedData);
    await sendWebhook(updatedData);
    
    // Show success message and close
    alert("תודה רבה! ניצור איתך קשר בהקדם.");
    onClose();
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
                {isSubmitting ? "שולח..." : "המשך לשאלון →"}
              </Button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-3xl font-black text-white mb-8 text-center">
              כמה כסף אתה מכניס היום?
            </h2>
            <div className="space-y-4">
              <Button
                onClick={() => handleIncomeSelect("מתחת ל10,000")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
              >
                מתחת ל10,000
              </Button>
              <Button
                onClick={() => handleIncomeSelect("10,000-20,000")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
              >
                10,000-20,000
              </Button>
              <Button
                onClick={() => handleIncomeSelect("20,000 ומעלה")}
                className="w-full bg-gray-800 hover:bg-gray-700 text-white py-6 text-xl font-bold"
              >
                20,000 ומעלה
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-3xl font-black text-white mb-6 text-center">
              מה לדעתך מונע ממך להכניס יותר?
            </h2>
            <form onSubmit={handleBlockingSubmit} className="space-y-6">
              <textarea
                value={formData.blocking || ""}
                onChange={(e) => setFormData({ ...formData, blocking: e.target.value })}
                className="w-full p-4 border-2 border-blue-700 rounded-xl text-lg min-h-[150px] bg-white/10 text-white placeholder:text-gray-400"
                placeholder="ספר לנו בכמה מילים..."
                required
              />
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white py-6 text-xl font-bold"
              >
                המשך →
              </Button>
            </form>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-3xl font-black text-white mb-8 text-center">
              מתי להתקשר אליך לתאם?
            </h2>
            
            <div className="mb-8">
              <h3 className="text-xl font-bold mb-4 text-center text-white">בחר יום:</h3>
              <div className="grid grid-cols-3 gap-4 mb-8">
                <Button
                  onClick={() => {
                    const dayWithDate = `היום(${getDateString(0)})`;
                    const tempData = { ...formData, callDay: dayWithDate };
                    setFormData(tempData);
                  }}
                  className={`py-6 text-lg font-bold ${
                    formData.callDay?.startsWith("היום") 
                      ? "bg-red-600 text-white" 
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  היום<br />({getDateString(0)})
                </Button>
                <Button
                  onClick={() => {
                    const dayWithDate = `מחר(${getDateString(1)})`;
                    const tempData = { ...formData, callDay: dayWithDate };
                    setFormData(tempData);
                  }}
                  className={`py-6 text-lg font-bold ${
                    formData.callDay?.startsWith("מחר") 
                      ? "bg-red-600 text-white" 
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  מחר<br />({getDateString(1)})
                </Button>
                <Button
                  onClick={() => {
                    const dayWithDate = `מחרתיים(${getDateString(2)})`;
                    const tempData = { ...formData, callDay: dayWithDate };
                    setFormData(tempData);
                  }}
                  className={`py-6 text-lg font-bold ${
                    formData.callDay?.startsWith("מחרתיים") 
                      ? "bg-red-600 text-white" 
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  מחרתיים<br />({getDateString(2)})
                </Button>
              </div>
            </div>

            {formData.callDay && (
              <div>
                <h3 className="text-xl font-bold mb-4 text-center text-white">בחר שעה:</h3>
                <div className="grid grid-cols-3 gap-4">
                  <Button
                    onClick={() => handleCallSchedule(formData.callDay!, "בוקר")}
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white py-6 text-lg font-bold"
                  >
                    בוקר
                  </Button>
                  <Button
                    onClick={() => handleCallSchedule(formData.callDay!, "צהריים")}
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white py-6 text-lg font-bold"
                  >
                    צהריים
                  </Button>
                  <Button
                    onClick={() => handleCallSchedule(formData.callDay!, "ערב")}
                    className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white py-6 text-lg font-bold"
                  >
                    ערב
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiStepForm;
