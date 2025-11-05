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
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-12 mb-12 shadow-2xl">
            <div className="space-y-6 text-lg md:text-xl leading-relaxed">
              {/* למי שלא מכיר */}
              <div className="text-center mb-8">
                <h3 className="text-3xl md:text-4xl font-black text-yellow-400 mb-4">
                  למי שלא מכיר
                </h3>
                <p className="text-2xl md:text-3xl font-bold text-red-600">
                  אלכס גורבצ׳וב
                </p>
                <p className="text-xl md:text-2xl mt-4">
                  בשנים האחרונות העברתי מעל 24 מחזורים<br />
                  להכשרת אנשי המכירות הטובים בישראל.
                </p>
              </div>

              <div className="border-t-2 border-red-600 pt-6">
                <p className="text-center mb-6 text-2xl font-bold text-yellow-400">
                  רציתי להגיד לכם
                </p>
                <p className="text-center text-xl md:text-2xl mb-6">
                  כל הכבוד שהגעתם לשלב הזה<br />
                  ובחרתם לקחת צעד אל עבר ההצלחה של העסק שלכם
                </p>
              </div>

              <div className="border-t-2 border-red-600 pt-6">
                <p className="text-center mb-6 text-2xl font-bold text-red-600">
                  עכשיו תיראו
                </p>
                <p className="mb-4">
                  רוב האנשים נתקעים בלחפש עוד איזה טיפ ביוטיוב ולא עושים איתו כלום.
                </p>
                <p className="mb-4">
                  ואני אגיד לכם את האמת<br />
                  שגם לא מעט אנשים נרשמים להדרכה המטורפת על הטיפול בהתנגדויות ואפילו לא צופים בה עד הסוף
                </p>
              </div>

              <div className="bg-gradient-to-r from-yellow-900/30 to-red-900/30 border-2 border-yellow-400 rounded-2xl p-6 my-8">
                <p className="text-center text-xl md:text-2xl font-bold text-yellow-400">
                  אבל אתם בחרתם לא רק להירשם אלא לקחת את ההזדמנות ב2 הידיים<br />
                  ולקבל שיחה אישית עם מאמן מכירות במטרה להעלות את אחוזי הסגירה ולמכור הרבה יותר.
                </p>
              </div>

              <div className="border-t-2 border-red-600 pt-6">
                <p className="text-center mb-6 text-2xl font-bold text-red-600">
                  בשביל שנוכל לתת לכם שיחת אימון אמיתית
                </p>
                <p className="text-center text-xl mb-6">
                  מתחת לטקסט יש כפתור שיקח אתכם אל שאלון היכרות<br />
                  תענו על השאלון בכנות כי זה יעזור לנו בפגישה לתת לכם יעוץ אמיתי.
                </p>
              </div>

              <div className="bg-black/50 border-2 border-yellow-400 rounded-2xl p-6 my-8">
                <p className="text-xl mb-4">
                  <span className="font-bold text-yellow-400">לאחר מילוי השאלון</span><br />
                  יצור אתכם קשר אחד מהצוות שלי להכיר ולבדוק שיש התאמה בינינו.
                </p>
                <p className="text-xl">
                  במידה וכן הוא יקבע לכם פגישה ללא עלות עם מאמן מכירות<br />
                  שיעזור לכם להבין מה מונע מכם כדי לסגור כמו שאתם רוצים<br />
                  ומה אפשר לשפר כדי להגיע לאחוזי סגירה של פי 2 ופי 4.
                </p>
              </div>

              <div className="text-center bg-gradient-to-r from-red-900/50 to-yellow-900/50 border-2 border-red-600 rounded-2xl p-6 my-8">
                <p className="text-xl md:text-2xl font-bold text-yellow-400">
                  וכן חשוב לי שתדעו
                </p>
                <p className="text-lg md:text-xl mt-4">
                  את ההזדמנות הזאת מקבלים רק בעלי עסקים רציניים<br />
                  שבאמת מאמינים בעסק שלהם
                </p>
              </div>

              <div className="text-center mt-12 mb-8">
                <p className="text-3xl md:text-4xl font-black text-red-600 mb-8">
                  יאללה תנו בראש!
                </p>
                <p className="text-xl md:text-2xl mb-6">
                  תלחצו על הכפתור שפה למטה<br />
                  ובדף הבא מחכה לכם השאלון!
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center mt-12">
              <button
                onClick={handleCtaClick}
                className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 hover:from-yellow-300 hover:via-yellow-400 hover:to-yellow-500 text-black px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-3xl font-black transition-all duration-300 shadow-2xl border-4 border-yellow-700 transform hover:scale-105"
              >
                📋 קח אותי לשאלון ההתאמה 📋
              </button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="text-center mt-8">
            <p className="text-xl md:text-2xl text-yellow-400 font-bold">
              ⭐ נתראה בקרוב בשיחה! ⭐
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default TypWantsCall;
