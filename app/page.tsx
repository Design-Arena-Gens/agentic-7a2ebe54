export default function Home() {
  const quotes = [
    {
      arabic: "البكاء من خشية الله تعالى هو من أعظم العبادات",
      albanian: "Të qarat nga frika e Allahut është nga adhurimet më të mëdha.",
      context: "Abdullah ibn Mubarak theksonte se lotët e sinqertë që rrjedhin nga frika e Allahut janë shenjë e një zemre të gjallë dhe pranimit të adhurimit."
    },
    {
      arabic: "من بكى من خشية الله لم تمسه النار",
      albanian: "Kush qan nga frika e Allahut, nuk do ta prekë zjarri.",
      context: "Ky hadith që Abdullah ibn Mubarak e transmeton shpesh, na mëson për shpërblimin e madh të atyre që qajnë në adhurim dhe lutje."
    },
    {
      arabic: "إذا قسا قلبك فابكِ على نفسك",
      albanian: "Kur zemra jote ngurtësohet, qaj për veten tënde.",
      context: "Ibn Mubarak këshillonte që kur ndjejmë ngurtësi në zemër, duhet të kërkojmë butësinë e saj përmes lotëve dhe pendimit."
    },
    {
      arabic: "الدمعة التي تسقط من خشية الله أحب إلى الله من صدقة ألف دينار",
      albanian: "Një lot që bie nga frika e Allahut është më i dashur tek Allahu se sadakaja prej një mijë dinarësh.",
      context: "Kjo fjalë tregon për vlerën e madhe të një zemre të thyer dhe të sinqertë në praninë e Allahut."
    },
    {
      arabic: "البكاء في السجود يطفئ غضب الرب",
      albanian: "Të qarat në sexhde shuajnë zemërimin e Zotit.",
      context: "Abdullah ibn Mubarak theksonte rëndësinë e përuljes dhe lotëve gjatë namazit, veçanërisht në sexhde."
    },
    {
      arabic: "من لم يبكِ من خشية الله فليبكِ على عدم بكائه",
      albanian: "Kush nuk qan nga frika e Allahut, le të qajë për faktin që nuk qan.",
      context: "Një këshillë e thellë që na kujton se aftësia për të qarë në adhurim është një dhuratë që duhet kërkuar."
    },
    {
      arabic: "القلب الذي لا يبكي هو قلب قاسٍ",
      albanian: "Zemra që nuk qan është zemër e ngurtësuar.",
      context: "Ibn Mubarak na mëson se butësia e zemrës manifestohet përmes lotëve të pendimit dhe adhurimit."
    },
    {
      arabic: "دموع الليل تمحو ذنوب النهار",
      albanian: "Lotët e natës fshijnë mëkatet e ditës.",
      context: "Një përkujtim i bukur për fuqinë e adhurimit nate dhe të qarit në errësirën e natës kur askush nuk sheh përveç Allahut."
    }
  ];

  return (
    <div className="container">
      <header className="header">
        <h1>
          <span className="icon">💧</span>
          Abdullah ibn Mubarak
        </h1>
        <p>Fjalë të Urta për Lotin dhe Qarjen</p>
      </header>

      <main className="quotes-grid">
        {quotes.map((quote, index) => (
          <article key={index} className="quote-card">
            <p className="quote-arabic">{quote.arabic}</p>
            <p className="quote-albanian">"{quote.albanian}"</p>
            <p className="quote-context">{quote.context}</p>
          </article>
        ))}
      </main>

      <footer className="footer">
        <p>Abdullah ibn al-Mubarak (rahimahullah) - Dijetar i madh, muhaddith dhe zahid i shekullit të dytë islamik</p>
        <p style={{marginTop: '10px', opacity: 0.7}}>Allahu e mëshiroftë dhe na bëftë nga ata që qajnë nga frika e Tij</p>
      </footer>
    </div>
  );
}
