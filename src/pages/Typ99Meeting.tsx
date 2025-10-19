import { useEffect } from 'react';

declare global {
  interface Window {
    fbq?: (action: string, eventName: string, data?: Record<string, any>) => void;
  }
}

const Typ99Meeting = () => {
  useEffect(() => {
    // Track Lead event when page loads
    if (window.fbq) {
      window.fbq('track', 'Lead');
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-16 px-4 overflow-hidden min-h-screen flex items-center" dir="rtl">
        {/* Curved Background Element */}
        <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-gray-800/30 to-transparent"></div>
        <div 
          className="absolute top-0 left-0 w-full h-96"
          style={{
            background: 'radial-gradient(ellipse at top, rgba(75, 75, 75, 0.3) 0%, transparent 70%)'
          }}
        ></div>

        <div className="container mx-auto max-w-4xl relative z-10">
          {/* Main Content - Centered */}
          <div className="text-center space-y-8">
            {/* Main Heading */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-white-600 font-bold">כל הכבוד <br></br>שלקחת את הצעד הבא!</span>
            </h1>

            {/* Animated line */}
            <div className="w-full max-w-2xl mx-auto h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent animate-pulse"></div>

            {/* Main Text */}
            <div className="space-y-6 max-w-3xl mx-auto">
              <p className="text-2xl md:text-3xl leading-relaxed text-white">
                נרשמת לפגישת הייעוץ, ועכשיו אנחנו הולכים לבנות יחד תוכנית שתייצר לך תוצאות אמיתיות בשטח.
              </p>

              {/* Info Box */}
              <div className="border-4 border-red-600 rounded-2xl p-8 md:p-12 shadow-2xl bg-black/50 backdrop-blur-sm">
                <div className="space-y-6">
                  <p className="text-xl md:text-2xl font-bold text-white leading-relaxed">
                    📅 בימים הקרובים ניצור איתך קשר לתיאום מועד הפגישה.
                  </p>
                  
                  <p className="text-lg md:text-xl text-gray-200 leading-relaxed">
                    בינתיים תתכונן לשיחה שתעשה לך סדר, תחדד לך מה חסר, ותראה לך בדיוק איך מתחילים להכניס יותר כסף.
                  </p>
                </div>
              </div>

              {/* Final Message */}
              <div className="pt-6">
                <p className="text-2xl md:text-3xl font-black text-red-600 leading-relaxed">
                  זה לא עוד פגישה. זו נקודת פתיחה חדשה.
                </p>
              </div>
            </div>

            {/* Animated line */}
            <div className="w-full max-w-2xl mx-auto h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent animate-pulse mt-8"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Typ99Meeting;
