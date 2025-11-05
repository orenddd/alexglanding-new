import { useEffect, useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";

const TypWantsCall = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  useEffect(() => {
    // Get form data from URL params or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const name = urlParams.get('name') || localStorage.getItem('userName') || '';
    const email = urlParams.get('email') || localStorage.getItem('userEmail') || '';
    const phone = urlParams.get('phone') || localStorage.getItem('userPhone') || '';
    
    setFormData({ name, email, phone });
  }, []);

  const handleCtaClick = () => {
    const filloutUrl = `https://forms.fillout.com/t/gSKPCGTzrrus?name=${encodeURIComponent(formData.name)}&email=${encodeURIComponent(formData.email)}&phone=${encodeURIComponent(formData.phone)}`;
    window.location.href = filloutUrl;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white" dir="rtl">
      <div className="container mx-auto max-w-5xl px-4 py-16">
        <ScrollReveal delay={100}>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-black mb-6 text-red-600">
              קיבלנו את הפרטים שלכם 🎉
            </h1>
            <h2 className="text-2xl md:text-4xl font-bold mb-8">
              ורגע לפני שאתם מקבלים את ההדרכה<br />
              יש משהו שחשוב שתקראו 👇
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="bg-white/95 backdrop-blur-sm border-4 border-gray-300 rounded-lg p-12 md:p-16 mb-12 shadow-2xl max-w-4xl mx-auto" style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }}>
            <div className="space-y-6 text-lg md:text-xl leading-relaxed text-gray-800 font-serif">
              {/* למי שלא מכיר */}
              <div className="mb-8">
                <p className="text-xl md:text-2xl font-bold text-gray-700 mb-4 italic">
                  למי שלא מכיר,
                </p>
                <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  אלכס גורבצ׳וב
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-gray-700">
                  בשנים האחרונות העברתי מעל 24 מחזורים להכשרת אנשי המכירות הטובים בישראל.
                </p>
              </div>

              <div className="border-t-2 border-gray-300 pt-8 mt-8">
                <p className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                  רציתי להגיד לכם,
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-6">
                  כל הכבוד שהגעתם לשלב הזה ובחרתם לקחת צעד אל עבר ההצלחה של העסק שלכם.
                </p>
              </div>

              <div className="border-t-2 border-gray-300 pt-8 mt-8">
                <p className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                  עכשיו תיראו,
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-4">
                  רוב האנשים נתקעים בלחפש עוד איזה טיפ ביוטיוב ולא עושים איתו כלום.
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-4">
                  ואני אגיד לכם את האמת - שגם לא מעט אנשים נרשמים להדרכה המטורפת על הטיפול בהתנגדויות ואפילו לא צופים בה עד הסוף.
                </p>
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-600 rounded p-6 my-8">
                <p className="text-lg md:text-xl leading-relaxed text-gray-800 font-semibold">
                  אבל אתם בחרתם לא רק להירשם אלא לקחת את ההזדמנות ב2 הידיים ולקבל שיחה אישית עם מאמן מכירות במטרה להעלות את אחוזי הסגירה ולמכור הרבה יותר.
                </p>
              </div>

              <div className="border-t-2 border-gray-300 pt-8 mt-8">
                <p className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                  בשביל שנוכל לתת לכם שיחת אימון אמיתית,
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-6">
                  מתחת לטקסט יש כפתור שיקח אתכם אל שאלון היכרות. תענו על השאלון בכנות כי זה יעזור לנו בפגישה לתת לכם יעוץ אמיתי.
                </p>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-600 rounded p-6 my-8">
                <p className="text-lg md:text-xl leading-relaxed text-gray-800 mb-4">
                  <span className="font-bold text-gray-900">לאחר מילוי השאלון,</span> יצור אתכם קשר אחד מהצוות שלי להכיר ולבדוק שיש התאמה בינינו.
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-gray-800">
                  במידה וכן, הוא יקבע לכם פגישה ללא עלות עם מאמן מכירות שיעזור לכם להבין מה מונע מכם כדי לסגור כמו שאתם רוצים, ומה אפשר לשפר כדי להגיע לאחוזי סגירה של פי 2 ופי 4.
                </p>
              </div>

              <div className="bg-green-50 border-l-4 border-green-600 rounded p-6 my-8">
                <p className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                  וכן חשוב לי שתדעו,
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-gray-800">
                  את ההזדמנות הזאת מקבלים רק בעלי עסקים רציניים שבאמת מאמינים בעסק שלהם.
                </p>
              </div>

              <div className="border-t-2 border-gray-300 pt-8 mt-12 mb-8">
                <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                  יאללה תנו בראש!
                </p>
                <p className="text-lg md:text-xl leading-relaxed text-gray-700 mb-6">
                  תלחצו על הכפתור שפה למטה ובדף הבא מחכה לכם השאלון.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center mt-12">
              <button
                onClick={handleCtaClick}
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white px-8 py-6 md:px-16 md:py-8 rounded-lg text-xl md:text-2xl font-bold transition-all duration-300 shadow-xl transform hover:scale-105"
              >
                📋 קח אותי לשאלון ההתאמה 📋
              </button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="text-center mt-12">
            <p className="text-xl md:text-2xl text-gray-600 font-serif italic">
              נתראה בקרוב בשיחה,
            </p>
            <p className="text-2xl md:text-3xl text-gray-800 font-bold mt-2">
              אלכס גורבצ׳וב
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default TypWantsCall;
