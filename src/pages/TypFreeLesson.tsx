import ScrollReveal from "@/components/ScrollReveal";

const TypFreeLesson = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white" dir="rtl">
      <div className="container mx-auto max-w-7xl px-4 py-16">
        <ScrollReveal delay={100}>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-black mb-6 text-red-600">
              מעולה! קיבלנו את הפרטים שלך! 🎉
            </h1>
            <h2 className="text-2xl md:text-4xl font-bold mb-8">
              בעוד 24 דקות בדיוק אתה תדע<br />
              איך להפוך כל התנגדות לסגירה.
            </h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-red-600 rounded-3xl p-8 md:p-12 mb-12 shadow-2xl">
            <p className="text-xl md:text-2xl mb-8 text-center leading-relaxed">
              רגע לפני שאתה רואה את השיעור, אני רוצה שתשמע את ההקלטה שצירפתי לך כאן למטה,<br />
              כדי שתדע בדיוק לאן אתה יכול להגיע גם! 👇
            </p>

            {/* Audio Player */}
            <div className="mb-12" dir="rtl">
              <div className="relative bg-gradient-to-br from-yellow-500/20 via-black/50 to-yellow-600/20 rounded-3xl p-8 border-2 border-yellow-400 shadow-2xl shadow-yellow-500/20 overflow-hidden">
                {/* Animated background effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 via-transparent to-yellow-400/5 animate-pulse"></div>
                
                <div className="relative z-10">
                  {/* Header */}
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-400 rounded-full mb-4 shadow-lg shadow-yellow-500/50 animate-bounce">
                      <span className="text-3xl">🎧</span>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-2">
                      הקלטה מיוחדת עבורך
                    </h3>
                    <div className="h-1 w-24 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto"></div>
                  </div>

                  {/* Simple Enhanced Audio Player */}
<div className="bg-black/40 rounded-2xl p-6 backdrop-blur-sm border border-yellow-400/30" dir="rtl">
                    <audio
                      id="customAudio"
                      src="https://misi.site/wp-content/uploads/2025/10/אנחנו-לא-סוגרים-את-זה-עכשיו.mp3"
                      className="hidden"
                      onLoadedMetadata={(e) => {
                        const audio = e.target;
                        const mins = Math.floor(audio.duration / 60);
                        const secs = Math.floor(audio.duration % 60);
                        document.getElementById('duration').textContent = mins + ':' + (secs < 10 ? '0' : '') + secs;
                      }}
                      onTimeUpdate={(e) => {
                        const audio = e.target;
                        const progress = (audio.currentTime / audio.duration) * 100;
                        const progressBar = document.getElementById('progressBar');
                        progressBar.value = progress;
                        progressBar.style.background = `linear-gradient(to left, #facc15 ${progress}%, #374151 ${progress}%)`;
                        const mins = Math.floor(audio.currentTime / 60);
                        const secs = Math.floor(audio.currentTime % 60);
                        document.getElementById('currentTime').textContent = mins + ':' + (secs < 10 ? '0' : '') + secs;
                      }}
                      onEnded={() => {
                        document.getElementById('playIcon').innerHTML = '<svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
                      }}
                    />
                    
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => {
                          const audio = document.getElementById('customAudio');
                          const icon = document.getElementById('playIcon');
                          if (audio.paused) {
                            audio.play();
                            icon.innerHTML = '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/></svg>';
                          } else {
                            audio.pause();
                            icon.innerHTML = '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
                          }
                        }}
                        className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-yellow-500/50 text-black"
                      >
                        <span id="playIcon">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                          </svg>
                        </span>
                      </button>

                      <div className="flex-1">
                        <input
                          type="range"
                          id="progressBar"
                          min="0"
                          max="100"
                          defaultValue="0"
                          className="w-full h-2 rounded-full appearance-none cursor-pointer"
                          style={{background: 'linear-gradient(to left, #facc15 0%, #374151 0%)'}}
                          onChange={(e) => {
                            const audio = document.getElementById('customAudio');
                            audio.currentTime = (e.target.value / 100) * audio.duration;
                          }}
                        />
                        <div className="flex justify-between items-center mt-2 text-sm text-yellow-200">
                          <span id="currentTime">0:00</span>
                          <span id="duration">0:00</span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          const audio = document.getElementById('customAudio');
                          const icon = document.getElementById('volumeIcon');
                          if (audio.volume > 0) {
                            audio.dataset.prevVolume = audio.volume;
                            audio.volume = 0;
                            icon.innerHTML = '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>';
                          } else {
                            audio.volume = audio.dataset.prevVolume || 1;
                            icon.innerHTML = '<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/></svg>';
                          }
                        }}
                        className="text-yellow-400 hover:text-yellow-300 transition-colors"
                      >
                        <span id="volumeIcon">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                          </svg>
                        </span>
                      </button>
                    </div>
                  </div>
                  {/* Decorative elements */}
                  <div className="flex justify-center gap-2 mt-6">
                    <div className="w-2 h-8 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0s'}}></div>
                    <div className="w-2 h-12 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-6 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-10 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.3s'}}></div>
                    <div className="w-2 h-8 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                    <div className="w-2 h-12 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                    <div className="w-2 h-7 bg-yellow-400 rounded-full animate-pulse" style={{animationDelay: '0.6s'}}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Section */}
            <div className="text-center mb-8">
              <h3 className="text-3xl md:text-4xl font-black mb-6 text-red-600">
                וכמו שהבטחתי, הנה השיעור במתנה:
              </h3>
            </div>

            {/* Vimeo Video Player */}
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src="https://player.vimeo.com/video/770907866?badge=0&autopause=0&player_id=0&app_id=58479"
                className="absolute top-0 left-0 w-full h-full rounded-xl"
                frameBorder="0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                title="שיעור על טיפול בהתנגדויות"
              ></iframe>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={300}>
          <div className="text-center">
            <p className="text-xl md:text-2xl text-yellow-400 font-bold">
              ⭐ צפה עכשיו והתחל לשנות את האופן שבו אתה סוגר עסקאות ⭐
            </p>
          </div>
        </ScrollReveal>

        {/* Book CTA Section */}
        <ScrollReveal delay={400}>
          <div className="mt-16 bg-gradient-to-br from-gray-800 to-gray-900 border-4 border-yellow-400 rounded-3xl p-8 md:p-12 shadow-2xl">
            <h3 className="text-3xl md:text-4xl font-black text-center mb-8 text-yellow-400">
              עדיין אין לך את הספר של אלכס גורבצ'וב?
            </h3>

            <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
              {/* Text Content - Right Side */}
              <div className="order-1 md:order-1">
                <p className="text-lg md:text-xl leading-relaxed text-white">
                  הספר <span className="font-bold text-yellow-400">הזאב מפתח תקווה</span> מהווה מדריך מעשי ומקיף בעולם המכירות ונכתב לא רק עבור "אנשי מכירות" אלא עבור כל אדם אשר משימתו להיות יותר טוב מאשר היה אתמול, ביטחון עצמי, תקשורת, העברת מסר, עמידה על דעתכם, הקשבה והכלה של הצד השני, הבנה בריאה מתי נסגרת עסקה ואיך אפשר (כמעט) תמיד ליצור Match בין קונה למוכר.
                </p>
              </div>

              {/* Book Image - Left Side */}
              <div className="order-2 md:order-2 flex justify-center">
                <div className="max-w-xs">
                  <img 
                    src="/lovable-uploads/הספר-עותק.png" 
                    alt="ספר הזאב מפתח תקווה" 
                    className="w-full h-auto rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center">
              <a
                href="https://land.alex-gorbachov.co.il/alex-free-book?ref=freelesson"
                className="inline-block bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 hover:from-yellow-300 hover:via-yellow-400 hover:to-yellow-500 text-black px-8 py-6 md:px-16 md:py-8 rounded-2xl text-xl md:text-3xl font-black transition-all duration-300 shadow-2xl border-4 border-yellow-700 transform hover:scale-105"
              >
                📚 קבל את הספר בחינם (שלם רק עלות משלוח) 📚
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
};

export default TypFreeLesson;
