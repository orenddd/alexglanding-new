import { useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";

const TypSalesman = () => {
  // Facebook Pixel
  useEffect(() => {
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

    (window as any).fbq('init', '831459265935365');
    (window as any).fbq('init', '1087089366841063');
    (window as any).fbq('track', 'PageView');
    (window as any).fbq('track', 'Lead'); // Track lead conversion
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white" dir="rtl">
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <ScrollReveal delay={100}>
          <div className="text-center mb-12">
            <div className="mb-8">
              <span className="text-8xl">🎉</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black mb-8 text-red-600">
              מעולה!
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              קיבלנו את הפרטים שלך!
            </h2>
            <p className="text-2xl md:text-4xl leading-relaxed text-yellow-400 font-bold">
              מישהו מהצוות שלנו יחזור אליך בהקדם 📞
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-12 mb-12 shadow-2xl">
            <div className="text-center space-y-6">
              <div className="mb-8">
                <span className="text-6xl">✅</span>
              </div>
              <h3 className="text-2xl md:text-4xl font-black text-red-600 mb-6">
                הצעד הבא:
              </h3>
              <p className="text-xl md:text-2xl leading-relaxed">
                אחד ממומחי המכירות שלנו יצור איתך קשר בימים הקרובים<br />
                כדי לספר לך עוד על הקורס ולענות על כל השאלות שיש לך.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="bg-gradient-to-br from-red-900/50 to-red-950/50 border-4 border-red-600 rounded-3xl p-8 md:p-12 shadow-2xl">
            <h3 className="text-2xl md:text-4xl font-black text-center mb-8 text-yellow-400">
              בינתיים, תדע שאתה עושה את הצעד הנכון! 💪
            </h3>
            
            <div className="space-y-6 text-lg md:text-xl leading-relaxed">
              <p className="text-center">
                רוב האנשים ממשיכים לעבוד בעבודות זמניות<br />
                ומחכים ש״משהו יקרה״.
              </p>
              
              <p className="text-center font-bold text-red-400">
                אבל אתה החלטת לקחת אחריות על העתיד שלך<br />
                וללמוד מיומנות שתשרת אותך כל החיים.
              </p>
              
              <p className="text-center text-2xl md:text-3xl font-black text-yellow-400">
                זה בדיוק מה שמבדיל בין אנשים שמצליחים<br />
                לבין אנשים שרק מדברים על להצליח.
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* Additional CTA Section */}
        <ScrollReveal delay={400}>
          <div className="mt-16 text-center bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-yellow-400 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="mb-6">
              <span className="text-6xl">📚</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-black mb-6 text-yellow-400">
              רוצה להתחיל ללמוד עוד עכשיו?
            </h3>
            <p className="text-xl md:text-2xl mb-8 leading-relaxed">
              הספר "הזאב מפתח תקווה" של אלכס גורבצ'וב<br />
              מלא בתובנות ששינו את חיי אלפי אנשי מכירות.
            </p>
            <a
              href="https://land.alex-gorbachov.co.il/alex-free-book?ref=salesman"
              className="inline-block bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 hover:from-yellow-300 hover:via-yellow-400 hover:to-yellow-500 text-black px-8 py-6 md:px-12 md:py-8 rounded-2xl text-xl md:text-2xl font-black transition-all duration-300 shadow-2xl border-4 border-yellow-700 transform hover:scale-105"
            >
              📖 קבל את הספר בחינם (שלם רק משלוח) 📖
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={500}>
          <div className="mt-12 text-center">
            <p className="text-xl md:text-2xl text-gray-400">
              נתראה בקרוב! 👋
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default TypSalesman;
