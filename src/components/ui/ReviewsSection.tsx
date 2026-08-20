import { Star } from "lucide-react";

type Review = {
  title: string;
  author: string;
  date: string;
  body: string;
  reply?: string;
};

const reviews: Review[] = [
  {
    title: "Top Umsetzung",
    author: "ViBI03",
    date: "22. Juni",
    body: "Ich habe schon viele solcher Apps ausprobiert und muss sagen, dass diese mir mit Abstand am besten gefällt. Die Bedienung ist sehr intuitiv und funktioniert reibungslos. Super App!",
  },
  {
    title: "Wow, echt praktisch!",
    author: "Nil.dela",
    date: "2. Juli",
    body: "Seit 3 Monaten benutze ich jetzt PicSwipe und bin mehr als zufrieden. Habe mir jetzt auch das Abo geholt, welches im Nachhinein sehr preiswert ist.",
  },
  {
    title: "Sehr gut",
    author: "huanwerdageldausgibt",
    date: "27. März",
    body: "An sich finde ich die Umsetzung sehr schön und es funktioniert auch soweit. Aber könntet ihr bitte einen Button einbauen, mit dem man in einem bestimmten Monat auf Bild XY springen kann? Weil sich die App oft bei 100–120 Bildern aufhängt und man dann alle alten auf Keep swipen muss, um dahin zu kommen, wo man war …",
    reply:
      "Vielen Dank für das Feedback! Die App wurde seit deiner Bewertung umfassend überarbeitet. Unter anderem wurde die Navigation verbessert und die beschriebenen Probleme sollten inzwischen behoben sein.",
  },
];

const columns = [
  reviews,
  [...reviews.slice(1), reviews[0]],
  [...reviews.slice(2), ...reviews.slice(0, 2)],
];

function Stars() {
  return (
    <span className="flex gap-0.5 text-[#ff9f0a]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} size={16} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}
function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="rounded-xl border border-black/[.09] bg-white p-[18px] shadow-[0_1px_1px_rgba(15,17,30,.02)]">
      <div className="flex items-start justify-between gap-5">
        <div>
          <h3 className="text-[16px] font-semibold tracking-[-.015em] text-[#15161a]">
            {review.title}
          </h3>
          <div className="mt-2">
            <Stars />
          </div>
        </div>
        <div className="shrink-0 text-right text-[12px] leading-[1.45] text-[#8a8f9b]">
          <p>{review.date}</p>
          <p>{review.author}</p>
        </div>
      </div>
      <p className="mt-5 text-[14px] leading-[1.55] text-[#555b68]">
        {review.body}
      </p>
      {review.reply && (
        <div className="mt-5 border-t border-black/[.07] pt-4">
          <p className="text-[13px] font-semibold text-[#15161a]">
            Developer response
          </p>
          <p className="mt-2 text-[13px] leading-[1.55] text-[#6c707b]">
            {review.reply}
          </p>
        </div>
      )}
    </article>
  );
}

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative mt-0 h-[570px] overflow-hidden bg-white"
    >
      <div className="mx-auto grid h-full max-w-[1072px] grid-cols-1 gap-5 px-4 sm:grid-cols-3 md:px-10">
        {columns.map((column, index) => (
          <div
            key={index}
            className={`h-[620px] overflow-hidden ${index === 0 ? "block" : "hidden sm:block"}`}
          >
            <div
              className="review-column flex flex-col gap-4 pt-4"
              style={
                {
                  "--review-duration": `${index === 1 ? 38 : index === 2 ? 46 : 42}s`,
                  animationDelay: `${index === 1 ? "-13s" : index === 2 ? "-24s" : "-6s"}`,
                } as React.CSSProperties
              }
            >
              {[...column, ...column].map((review, reviewIndex) => (
                <ReviewCard
                  key={`${review.title}-${reviewIndex}`}
                  review={review}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[170px] bg-[linear-gradient(180deg,#fff_0%,#fff_10%,rgba(255,255,255,.9)_48%,rgba(255,255,255,0)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] bg-[linear-gradient(180deg,rgba(255,255,255,0),#fff_84%)]" />
    </section>
  );
}
