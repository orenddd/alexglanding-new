import { useEffect } from "react";
import ScrollReveal from "@/components/ScrollReveal";

const ThankYou99Meeting = () => {
  useEffect(() => {
    // Meta Pixel Lead Event
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'Lead');
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white" dir="rtl">
      {/* Thank You Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal delay={100}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-16 shadow-2xl">
              <h1 className="text-3xl md:text-5xl font-black text-red-500 text-center mb-12 leading-tight">
                אם הגעת לפה<br />
                סימן שעשית את מה<br />
                שרוב בעלי העסקים לא מעזים לעשות:
              </h1>

              <div className="bg-black/50 rounded-2xl p-8 md:p-12 mb-12">
                <p className="text-2xl md:text-3xl font-black text-white text-center leading-tight mb-6">
                  הפסקת לשקר לעצמך<br />
                  והחלטת להתחיל למכור כמו מישהו שמרוויח באמת.
                </p>
              </div>

              <div className="space-y-8 text-xl md:text-2xl text-white">
                <div className="flex items-start gap-4">
                  <span className="text-red-500 text-3xl">📍</span>
                  <p>
                    <span className="font-bold">בתוך זמן קצר ניצור איתך קשר כדי לתאם את מועד הפגישה.</span>
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-red-500 text-3xl">📍</span>
                  <p>
                    <span className="font-bold">תוודא שאתה עונה לטלפון</span> כי זו לא סתם שיחה, זו שיחה שיכולה לשנות את המספרים בעסק שלך.
                  </p>
                </div>

                <div className="flex items-start gap-4">
                  <span className="text-red-500 text-3xl">📍</span>
                  <p>
                    <span className="font-bold">תגיע מוכן עם שאלות, נתונים ודוגמאות אמיתיות מתוך העסק שלך,</span> כדי שנוכל לנתח יחד ולבנות תכנית פעולה שמביאה תוצאות.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-red-800 to-red-900 rounded-2xl p-8 md:p-10 mt-12">
                <p className="text-xl md:text-2xl text-white leading-relaxed text-center">
                  בפגישה הזאת <span className="font-black">לא נדבר על תיאוריה.</span><br />
                  <span className="font-black">לא נזרוק קלישאות.</span><br />
                  נעבוד צעד אחר צעד על הדרך שלך להרוויח 30,000 ש"ח בחודש עם מה שכבר יש לך היום.
                </p>
              </div>

              <p className="text-3xl md:text-4xl font-black text-white text-center mt-12">
                נדבר בקרוב.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto max-w-7xl">
          <ScrollReveal delay={100}>
            <h2 className="text-3xl md:text-5xl font-black text-center text-white mb-16 leading-tight">
              מה אומרים אנשים שכבר עברו אימון מכירות?
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {/* Video 1 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996875?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 2 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921997024?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 3 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996791?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 4 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921997034?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={300}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Video 5 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996854?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 6 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996948?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 7 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921997002?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>

              {/* Video 8 */}
              <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border-2 border-red-600">
                <div style={{ aspectRatio: "9/16" }}>
                  <iframe
                    src="https://player.vimeo.com/video/921996899?title=0&byline=0&portrait=0"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};

export default ThankYou99Meeting;
