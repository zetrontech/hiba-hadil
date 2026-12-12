import { useEffect } from 'react'
import Countdown from './Countdown.jsx'
import Credit from './Credit.jsx'

const EVENTS = [
  {
    label: 'Nikah',
    date: 'Friday, 9 April 2027',
    time: '4:00 PM',
    venue: 'Madakkara Juma Masjid',
    place: 'Madakkara',
    map: 'https://maps.app.goo.gl/8eHafiqnFeasAzXV8',
  },
  {
    label: 'Wedding',
    date: 'Sunday, 11 April 2027',
    time: '12:00 PM',
    venue: 'Kairali Auditorium',
    place: 'Koyilandy',
    map: 'https://maps.app.goo.gl/D3m2rkw8yHaBV7TW6',
  },
]

function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span />
      <i>✦</i>
      <span />
    </div>
  )
}

function Pin() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
    </svg>
  )
}

function Rings() {
  return (
    <svg width="30" height="22" viewBox="0 0 30 22" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <circle cx="11" cy="12" r="7.5" />
      <circle cx="19" cy="12" r="7.5" />
      <path d="M9 3.2 11 1l2 2.2" />
    </svg>
  )
}

export default function Page() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.15 }
    )
    document.querySelectorAll('.rv').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <main className="page">
      {/* 1. Bismillah + invitation */}
      <section className="sec">
        <p className="bism rv" dir="rtl" lang="ar">
          بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
        </p>
        <p className="bism-en rv">
          In the Name of Allah
          <br />
          The Most Gracious &amp; The Most Merciful
        </p>
        <Divider />
        <h2 className="h-script rv">You Are Cordially Invited</h2>
        <Divider />
        <p className="lead rv">
          With hearts full of joy and gratitude, we cordially invite your esteemed presence along with your family on the
          auspicious occasion of the Nikah and wedding celebrations of our beloved ones. Your prayers, blessings, and gracious presence will
          make this sacred and joyous occasion truly memorable.
        </p>
        <div className="scroll-hint" aria-hidden="true">
          <span>Scroll</span>
          <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M1 1l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* 2. Verse + couple */}
      <section className="sec">
        <p className="verse rv" dir="rtl" lang="ar">
          وَمِنْ اٰيٰتِهٖٓ اَنْ خَلَقَ لَكُمْ مِّنْ اَنْفُسِكُمْ اَزْوَاجًا
          <br />
          لِّتَسْكُنُوْٓا اِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَّوَدَّةً وَّرَحْمَةً
        </p>
        <p className="verse-ref rv">Surah Ar-Rum · 30:21</p>
        <p className="verse-en rv">“And He placed between you affection and mercy.”</p>
        <span className="rule rv" />
        <h1 className="name rv">Muhammad Hadil</h1>
        <p className="parents rv">S/O (Late) Hameed PP &amp; Sahira N</p>
        <p className="house rv">Hamd House, Madakkara</p>
        <div className="rings rv">
          <span />
          <Rings />
          <span />
        </div>
        <h1 className="name rv">Fathima Hiba</h1>
        <p className="parents rv">D/O (Late) Hamza &amp; Soudha</p>
        <p className="house rv">Alfouz House, Madakkara</p>
        <span className="rule rv" />
        <p className="date-line rv">9 &amp; 11 April 2027</p>
        <div className="chev" aria-hidden="true">
          <svg width="18" height="22" viewBox="0 0 18 22" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M2 2l7 7 7-7M2 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* 3. Events */}
      <section className="sec sec--events">
        {EVENTS.map((e) => (
          <div className="event" key={e.label}>
            <Divider />
            <p className="ev-label rv">{e.label}</p>
            <p className="ev-date rv">{e.date}</p>
            <p className="ev-time rv">{e.time}</p>
            <a className="venue rv" href={e.map} target="_blank" rel="noreferrer">
              <span className="venue__pin">
                <Pin />
              </span>
              <span className="venue__txt">
                <span className="venue__name">{e.venue}</span>
                <span className="venue__place">{e.place}</span>
              </span>
              <span className="venue__btn">Map →</span>
            </a>
          </div>
        ))}
      </section>

      {/* 4. Countdown */}
      <section className="sec">
        <div className="glass rv">
          <div className="divider divider--sm" aria-hidden="true">
            <span />
            <i>✦</i>
            <span />
          </div>
          <p className="cd__title">Counting down to the Wedding</p>
          <Countdown />
          <p className="cd__foot">Sunday · 11 April 2027 · 12:00 PM</p>
        </div>

      </section>

      {/* 5. Dua + footer */}
      <section className="sec">
        <div className="dua rv">
          <p className="dua__title">A Dua for the Couple</p>
          <Divider />
          <p className="dua__ar" dir="rtl" lang="ar">
            بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا
            <br />
            وَجَمَعَ بَيْنَكُمَا بِخَيْرٍ
          </p>
          <p className="dua__en">
            “May Allah bless you both, shower His blessings upon you both, and unite you both in goodness.”
          </p>
          <Divider />
          <p className="dua__sha">In Sha Allah</p>
        </div>

        <p className="closing rv">
          Muhammad Hadil
          <br />
          &amp; Fathima Hiba
        </p>

        <footer className="credit">
          <Credit />
        </footer>
      </section>
    </main>
  )
}
