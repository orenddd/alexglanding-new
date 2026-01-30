import { useState } from "react";
import { Button } from "@/components/ui/button";
import B2BForm from "@/components/B2BForm";

const TypTom = () => {
  const [currentLesson, setCurrentLesson] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const lessons = [
    {
      id: 1,
      title: "שיעור 1: מבוא לעולם המכירות",
      videoUrl: "https://www.youtube.com/embed/bgMe5LA8Baw",
    },
    {
      id: 2,
      title: "שיעור 2: טכניקות סגירה מתקדמות",
      videoUrl: "https://www.youtube.com/embed/jf0HKdsfhHw",
    },
  ];

  const currentLessonData = lessons.find((l) => l.id === currentLesson) || lessons[0];

  return (
    <div className="min-h-screen bg-black text-white font-sans" dir="rtl">
      {/* Header / Logo */}
      <header className="py-6 px-4 flex justify-center border-b border-white/10">
        <img 
          src="/lovable-uploads/LOGO.webp" 
          alt="אלכס גורבצ'וב - המכללה למכירות פרימיום" 
          className="h-12 md:h-16 object-contain"
        />
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 flex flex-col items-center gap-12">
        {/* Title Section */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-[#FF6B35] to-[#F7931E] bg-clip-text text-transparent">
            קורס המכירות של תום
          </h1>
          <h2 className="text-xl md:text-2xl font-bold text-gray-300">
            {currentLessonData.title}
          </h2>
        </div>

        {/* Video Player Container */}
        <div className="w-full aspect-video rounded-3xl overflow-hidden border-4 border-[#FF6B35]/20 shadow-[0_0_50px_rgba(255,107,53,0.15)] bg-gray-900">
          <iframe
            src={currentLessonData.videoUrl}
            title={currentLessonData.title}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>

        {/* Navigation / CTA */}
        <div className="flex flex-col items-center gap-6 w-full">
          {currentLesson < lessons.length ? (
            <Button
              onClick={() => setCurrentLesson(currentLesson + 1)}
              size="lg"
              className="bg-gradient-to-r from-[#FF6B35] to-[#F7931E] hover:from-[#F7931E] hover:to-[#FF6B35] text-white font-black text-2xl px-12 py-8 rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 w-full md:w-auto"
            >
              לשיעור הבא ←
            </Button>
          ) : (
            <Button
              onClick={() => setIsFormOpen(true)}
              size="lg"
              className="bg-gradient-to-r from-[#FF6B35] to-[#F7931E] hover:from-[#F7931E] hover:to-[#FF6B35] text-white font-black text-2xl px-12 py-8 rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 w-full md:w-auto"
            >
              אני רוצה להתקדם לשלב הבא!
            </Button>
          )}
          
          {currentLesson > 1 && (
            <button 
              onClick={() => setCurrentLesson(currentLesson - 1)}
              className="text-gray-400 hover:text-white transition-colors font-bold"
            >
              → חזרה לשיעור הקודם
            </button>
          )}
        </div>

        {/* Bottom Section / Form Preview */}
        <div className="w-full max-w-2xl bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 text-center space-y-8 mt-8">
          <h3 className="text-2xl md:text-3xl font-black">
            מוכן להפוך למכונת מכירות?
          </h3>
          <p className="text-gray-400 text-lg">
            השאר פרטים כאן למטה ותום יחזור אליך אישית עם כל הפרטים על התוכנית המלאה.
          </p>
          <Button
            onClick={() => setIsFormOpen(true)}
            className="w-full py-6 text-xl font-bold bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl transition-all"
          >
            מלא את השאלון עכשיו
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 text-center text-gray-500 text-sm border-t border-white/5 mt-12">
        <p>© 2026 אלכס גורבצ'וב - המכללה למכירות פרימיום. כל הזכויות שמורות.</p>
      </footer>

      {/* Form Modal */}
      <B2BForm 
        isOpen={isFormOpen} 
        onClose={() => setIsFormOpen(false)} 
      />
    </div>
  );
};

export default TypTom;
