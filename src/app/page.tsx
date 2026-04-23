import { prayers, type Prayer } from "@/data/prayers";

function PrayerCard({ prayer }: { prayer: Prayer }) {
  const isConclusion = prayer.title === "Conclusion";

  return (
    <section className="h-[100dvh] w-full snap-start snap-always flex flex-col items-center justify-center relative overflow-hidden">
      {/*
        The scrollable container now occupies the full height allowed by the section.
        Internal padding and flex centering ensure short prayers stay in the middle.
      */}
      <div className="max-w-2xl w-full h-full overflow-y-auto hide-scrollbar px-6 sm:px-0">
        <div className="min-h-full flex flex-col justify-center py-12">
          <header className="mb-4 sm:mb-8 text-center sm:text-left shrink-0">
            <h2
              className={`text-xs sm:text-sm tracking-[0.2em] uppercase text-gray-400 dark:text-gray-400 font-sans font-medium mb-1 sm:mb-2 ${isConclusion ? "hidden" : ""}`}
            >
              {prayer.title}
            </h2>
            {isConclusion && (
              <h2 className="text-lg sm:text-xl font-medium italic text-gray-400 dark:text-gray-400 mb-8 sm:mb-12 text-center border-t border-gray-100 dark:border-gray-900 pt-12">
                {prayer.title}
              </h2>
            )}
          </header>

          <div className="space-y-6 text-lg sm:text-xl leading-relaxed text-gray-800 dark:text-gray-200">
            {prayer.body.map((paragraph, pIndex) => {
              const isOurFather = paragraph === "Our Father. Hail Mary.";
              const shouldHaveDropCap =
                (pIndex === 0 && !isOurFather) ||
                (pIndex === 1 && prayer.body[0] === "Our Father. Hail Mary.");

              if (shouldHaveDropCap) {
                const firstLetter = paragraph.charAt(0);
                const restOfParagraph = paragraph.slice(1);
                return (
                  <p key={pIndex} className="relative">
                    <span className="float-left text-6xl leading-[0.7] mt-2 mr-3 font-medium text-gray-900 dark:text-gray-50 select-none">
                      {firstLetter}
                    </span>
                    {restOfParagraph}
                  </p>
                );
              }

              return (
                <p
                  key={pIndex}
                  className={
                    isOurFather
                      ? "italic text-gray-400 dark:text-gray-400 text-base sm:text-lg border-b border-gray-100 dark:border-gray-900 pb-2 mb-8 inline-block"
                      : ""
                  }
                >
                  {paragraph}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main
      id="main-scroll-container"
      className="h-[100dvh] w-full overflow-y-scroll snap-y snap-mandatory scroll-auto hide-scrollbar focus:outline-none"
    >
      {/* Intro Section */}
      <section
        id="intro-section"
        className="h-[100dvh] w-full snap-start snap-always flex flex-col items-center justify-center px-6 text-center"
      >
        <h1 className="text-4xl sm:text-5xl font-light tracking-tight text-gray-900 dark:text-gray-50 mb-6">
          The Prayers of St. Bridget
        </h1>
        <div className="h-px w-16 bg-gray-200 dark:bg-gray-800 mb-8" />
        <p className="text-gray-400 dark:text-gray-400 text-sm tracking-widest uppercase font-sans animate-pulse">
          Scroll to begin
        </p>
      </section>

      {/* Prayers Sections */}
      {prayers.map((prayer, index) => (
        <PrayerCard key={index} prayer={prayer} />
      ))}

      {/* Simple Footer Slide */}
      <section className="h-[100dvh] w-full snap-start snap-always flex flex-col items-center justify-center px-6 text-center">
        <div className="mb-12 opacity-20 dark:opacity-60 text-gray-900 dark:text-gray-50">
          <svg
            className="w-16 h-16 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={0.5}
              d="M12 3v18m-5-13h10"
            />
          </svg>
        </div>
        <div className="space-y-4">
          <h3 className="text-xl sm:text-2xl tracking-[0.6em] uppercase text-gray-900 dark:text-gray-100 font-serif font-light">
            XV OOS
          </h3>
          <p className="text-base sm:text-lg italic text-gray-500 dark:text-gray-400 font-serif font-light">
            St. Bridget of Sweden
          </p>
        </div>
      </section>
    </main>
  );
}
