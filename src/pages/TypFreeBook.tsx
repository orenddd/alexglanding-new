import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

declare global {
  interface Window {
    fbq?: (action: string, eventName: string, data?: Record<string, any>) => void;
  }
}

const TypFreeBook = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    agreeToMarketing: false,
    goalAnswer: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Track Purchase event when page loads
    if (window.fbq) {
      window.fbq('track', 'Purchase', {
        currency: 'ILS',
        value: 0.00
      });
    }
  }, []);

  const handleStep1Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.agreeToMarketing) {
      alert('נא למלא את כל השדות ולאשר קבלת דיוור');
      return;
    }

    setIsSubmitting(true);

    try {
      // First webhook call - only user details
      const response = await fetch('https://hook.eu2.make.com/tqs1uitibw8ijz3nyfjzf1hyx9t9we8d', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          agreeToMarketing: formData.agreeToMarketing,
        }),
      });

      if (response.ok) {
        setStep(2);
      } else {
        throw new Error('Failed to submit');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('אירעה שגיאה, אנא נסה שוב');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStep2Submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.goalAnswer) {
      alert('נא לענות על השאלה');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://hook.eu2.make.com/tqs1uitibw8ijz3nyfjzf1hyx9t9we8d', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          agreeToMarketing: formData.agreeToMarketing,
          goalAnswer: formData.goalAnswer,
        }),
      });

      if (response.ok) {
        alert('תודה רבה! נחזור אליך בהקדם');
        setShowPopup(false);
        setStep(1);
        setFormData({
          name: '',
          email: '',
          phone: '',
          agreeToMarketing: false,
          goalAnswer: ''
        });
      } else {
        throw new Error('Failed to submit');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('אירעה שגיאה, אנא נסה שוב');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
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
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-6xl font-bold leading-tight mb-8">
              <span className="text-red-600 font-extrabold">הספר בדרך אליך!</span>
            </h2>
            <p className="text-2xl md:text-3xl leading-relaxed">
              עשית את הצעד הראשון ועכשיו זה הזמן להפוך אותו לתוצאות.
            </p>
          </div>

          {/* Content with Image and Text */}
          <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
            {/* Book Image - Left Side */}
            <div className="flex flex-col items-center md:order-1 gap-4">
              <img 
                src="/lovable-uploads/הספר-עותק.png" 
                alt="ספר מצאתי מפת הזהב" 
                className="max-w-full h-auto rounded-lg shadow-2xl"
              />
            </div>

            {/* Text Content - Right Side */}
            <div className="space-y-8 text-center md:text-right md:order-2">
              <div>
                {/* Animated line above */}
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent animate-pulse mb-8"></div>
                
                <p className="text-xl md:text-2xl mb-6 leading-relaxed">
                  רגע לפני שאתה יוצא מהדף הזה,<br />
                  אני רוצה להציע לך הטבה חד פעמית<br />
                  <span className="text-red-600 font-bold">(רק מהדף הזה!)</span>
                </p>

                {/* Red border badge */}
                <div className="border-4 border-red-600 rounded-2xl p-6 shadow-2xl">
                  <p className="text-xl md:text-2xl font-bold leading-relaxed text-white text-center md:text-right mb-6">
                    רק למי שהזמין את הספר -<br />
                    <span className="font-black text-red-600 text-2xl md:text-3xl">פגישת ייעוץ חד־פעמית ב־99 ₪ בלבד</span>
                  </p>
                  
                  {/* CTA Button inside the badge */}
                  <div className="flex justify-center md:justify-end">
                    <button
                      onClick={() => setShowPopup(true)}
                      className="bg-gradient-to-r from-red-800 to-red-900 hover:from-red-700 hover:to-red-800 text-white px-6 py-4 md:px-12 md:py-6 rounded-2xl text-lg md:text-2xl font-bold transition-all duration-300 shadow-2xl border-2 border-red-700"
                    >
                      אני רוצה להוסיף את הפגישה &gt;&gt;
                    </button>
                  </div>
                </div>

                {/* Animated underline */}
                <div className="w-full h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent animate-pulse mt-8"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popup Dialog */}
      <Dialog open={showPopup} onOpenChange={setShowPopup}>
        <DialogContent className="sm:max-w-[500px] bg-white" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center text-black">
              {step === 1 ? 'הזן את הפרטים שלך' : 'עוד שאלה אחת...'}
            </DialogTitle>
          </DialogHeader>
          
          {step === 1 ? (
            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-right text-black">שם מלא</Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="text-right"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-right text-black">אימייל</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="text-right"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-right text-black">טלפון</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="text-right"
                  required
                />
              </div>

              <div className="flex items-center space-x-2 space-x-reverse">
                <Checkbox
                  id="marketing"
                  checked={formData.agreeToMarketing}
                  onCheckedChange={(checked) => 
                    setFormData({ ...formData, agreeToMarketing: checked as boolean })
                  }
                  required
                />
                <Label 
                  htmlFor="marketing" 
                  className="text-sm text-black cursor-pointer"
                >
                  אני מאשר/ת קבלת דיוור שיווקי
                </Label>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-red-600 hover:bg-red-700 text-white text-lg py-6"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'שולח...' : 'המשך'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleStep2Submit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="goal" className="text-right text-black text-lg">
                  עם מה הכי חשוב לך לצאת מהפגישה שלנו?
                </Label>
                <Textarea
                  id="goal"
                  value={formData.goalAnswer}
                  onChange={(e) => setFormData({ ...formData, goalAnswer: e.target.value })}
                  className="text-right min-h-[150px]"
                  placeholder="שתף אותנו במטרות שלך..."
                  required
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-red-600 hover:bg-red-700 text-white text-lg py-6"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'שולח...' : 'שלח'}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default TypFreeBook;
