import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronDown, Clock3, Compass, Leaf, MapPin, Menu, Mountain, Phone, Snowflake, Sun, TentTree, Trees, Users, X } from 'lucide-react'
import './style.css'

const activities = [
  { tag: 'ЛЕСНЫЕ ТРОПЫ', title: 'Прогулки среди елей', copy: 'Лесные маршруты и горный воздух для всей семьи.', image: 'https://oq-prod.storage.yandexcloud.kz/media-test/dc09954344ceef7c8730400ad93dd82d.jpg', icon: Trees },
  { tag: 'ЗИМА', title: 'Снежные маршруты', copy: 'Свежий снег, хвойный лес и панорамы Заилийского Алатау.', image: 'https://oq-prod.storage.yandexcloud.kz/media-test/d59e055a7d1cc224d7682167c5b27497.jpg', icon: Snowflake },
  { tag: 'ПРОЖИВАНИЕ', title: 'Апартаменты Aqtas', copy: 'Современный интерьер и уют среди гор.', image: 'https://oq-prod.storage.yandexcloud.kz/media-test/60cce4196e05362688506204749a3a28.jpg', icon: TentTree },
]

const stays = [
  { title: 'Современный интерьер Aqtas', kind: 'АПАРТАМЕНТЫ', image: 'https://oq-prod.storage.yandexcloud.kz/media-test/cd16af4ddcf4afde1aee575e9c487d2a.jpg' },
  { title: 'Семейный Новый год в горах', kind: 'ЗИМНИЕ ВПЕЧАТЛЕНИЯ', image: 'https://oq-prod.storage.yandexcloud.kz/media-test/c4f38784d2782b6af6e4822fb4e626bc.jpg' },
]
function BookingModal({ onClose }) {
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState('2')

  function submit(e) {
    e.preventDefault()
    setSent(true)
  }

  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="booking-modal" role="dialog" aria-modal="true" aria-label="Планирование поездки">
      <button className="modal-close" onClick={onClose} aria-label="Закрыть"><X size={20} /></button>
      {!sent ? <>
        <span className="eyebrow">ВАШ ДЕНЬ В ГОРАХ</span>
        <h2>Спланируем поездку?</h2>
        <p className="modal-intro">Заполните форму — это демонстрация интерфейса. Данные никуда не отправляются.</p>
        <form onSubmit={submit} className="booking-form">
          <label>Как вас зовут<input required value={name} onChange={e => setName(e.target.value)} placeholder="Ваше имя" /></label>
          <div className="form-row">
            <label>Дата поездки<input required type="date" min={new Date().toISOString().slice(0, 10)} value={date} onChange={e => setDate(e.target.value)} /></label>
            <label>Гостей<select value={guests} onChange={e => setGuests(e.target.value)}><option value="1">1 человек</option><option value="2">2 человека</option><option value="3">3 человека</option><option value="4">4 человека</option><option value="5">5 и больше</option></select></label>
          </div>
          <button className="button button-dark full" type="submit">Посмотреть план поездки <ArrowRight size={17} /></button>
        </form>
      </> : <div className="success-state"><div className="success-icon"><Check size={27} /></div><span className="eyebrow">ГОТОВО</span><h2>Отличный план, {name}!</h2><p>Вы выбрали поездку на {new Date(`${date}T12:00:00`).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' })} для {guests} гостей. Это учебное подтверждение — бронирование не создано.</p><button className="button button-dark full" onClick={onClose}>Вернуться на сайт</button></div>}
    </section>
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)

  const openBooking = () => { setBookingOpen(true); setMenuOpen(false) }
  const closeMenu = () => setMenuOpen(false)

  return <>
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark"><Mountain size={19} /></span><span><b>ОЙ-КАРАГАЙ</b><small>MOUNTAIN RESORT</small></span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#experiences" onClick={closeMenu}>Впечатления</a><a href="#stay" onClick={closeMenu}>Проживание</a><a href="#about" onClick={closeMenu}>О курорте</a><a href="#contacts" onClick={closeMenu}>Как добраться</a>
        <button className="button button-dark nav-mobile-cta" onClick={openBooking}>Планировать поездку <ArrowUpRight size={16} /></button>
      </nav>
      <button className="button button-dark header-cta" onClick={openBooking}>Планировать поездку <ArrowUpRight size={16} /></button>
      <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}>{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main id="home">
      <section className="hero">
        <img className="hero-photo" src="https://oq-prod.storage.yandexcloud.kz/media-test/c4f38784d2782b6af6e4822fb4e626bc.jpg" alt="Семья встречает Новый год в горах" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="hero-kicker"><span className="kicker-dot" /> ГОРЫ РЯДОМ С АЛМАТЫ</div>
          <h1>Найдите своё<br />место <em>в горах.</em></h1>
          <p>Лесные тропы, горный воздух и время вместе. Перезагрузитесь всего в сорока минутах от города.</p>
          <div className="hero-actions"><button className="button button-light" onClick={openBooking}>Планировать поездку <ArrowRight size={17} /></button><a className="text-link light-link" href="#experiences">Исследовать курорт <ArrowDown size={15} /></a></div>
        </div>
        <div className="hero-note"><span className="note-icon"><MapPin size={16} /></span><span>Ущелье Ой-Карагай<br /><small>Алматинская область</small></span></div>
        <div className="hero-side-note">43°13' N &nbsp; 77°15' E</div>
        <span className="hero-caption">ПРИРОДА БЛИЖЕ, ЧЕМ КАЖЕТСЯ</span>
      </section>

      <section className="intro-strip"><div className="strip-label"><span className="tiny-line" /> ДЛЯ КАЖДОГО СВОЙ ОТДЫХ</div><p>Одно место — <strong>тысяча впечатлений.</strong><br className="desktop-break" />Выбирайте свой ритм в любое время года.</p><a href="#experiences" className="round-arrow" aria-label="К впечатлениям"><ArrowDown size={19} /></a></section>

      <section className="section experiences" id="experiences">
        <div className="section-heading"><div><span className="eyebrow">ОТКРОЙТЕ ДЛЯ СЕБЯ</span><h2>Время быть <em>на природе</em></h2></div><p>Курорт живёт в каждом сезоне.<br />Найдите занятие по душе.</p></div>
        <div className="activity-grid">{activities.map(({ tag, title, copy, image, icon: Icon }) => <article className="activity-card" key={title}><div className="activity-image"><img src={image} alt={title} loading="lazy"/><span className="activity-icon"><Icon size={19}/></span><span className="activity-tag">{tag}</span></div><div className="activity-copy"><div><h3>{title}</h3><p>{copy}</p></div><a href="#contacts" aria-label={`Подробнее: ${title}`}><ArrowUpRight size={19}/></a></div></article>)}</div>
      </section>

      <section className="about-band" id="about"><div className="about-photo-wrap"><img src="https://newtimes.kz/cache/imagine/1200/storage/news/2025/12/6945788fc74f7841057988.jpg" alt="Заснеженная дорога среди елей" loading="lazy"/><span className="photo-stamp"><Leaf size={18}/><span>Дышите<br/>свободнее</span></span></div><div className="about-copy"><span className="eyebrow">ГОРНОЕ УЩЕЛЬЕ ОЙ-КАРАГАЙ</span><h2>Вдохнуть глубже.<br /><em>Замедлиться.</em></h2><p>Ой-Карагай — всесезонный семейный горный курорт в живописном ущелье Заилийского Алатау. Здесь можно сменить городской ритм на прогулки, снежные склоны и уютные вечера среди леса.</p><div className="about-facts"><div><strong>≈ 40</strong><span>минут от Алматы</span></div><div><strong>4 сезона</strong><span>впечатлений круглый год</span></div><div><strong>Для семьи</strong><span>и отдыха с друзьями</span></div></div><a className="text-link dark-link" href="https://oiqaragai.com/" target="_blank" rel="noreferrer">Официальный сайт курорта <ArrowUpRight size={16}/></a></div></section>

      <section className="section stay-section" id="stay"><div className="section-heading"><div><span className="eyebrow">ОСТАНЬТЕСЬ ПОДОЛЬШЕ</span><h2>Не просто поездка.<br /><em>Ваше время.</em></h2></div><p>Выберите свой способ<br/>насладиться отдыхом в горах.</p></div><div className="stay-grid">{stays.map(s => <article className="stay-card" key={s.title}><img src={s.image} alt={s.title} loading="lazy"/><div className="stay-overlay"/><div className="stay-info"><span>{s.kind}</span><h3>{s.title}</h3><a href="https://oiqaragai.com/" target="_blank" rel="noreferrer" aria-label={`Узнать больше: ${s.title}`}><ArrowUpRight size={19}/></a></div></article>)}</div><div className="stay-footnote"><span><Sun size={17}/> В каждом сезоне своя история</span><a href="https://oiqaragai.com/" target="_blank" rel="noreferrer" className="text-link dark-link">Выбрать отдых на официальном сайте <ArrowUpRight size={15}/></a></div></section>

      <section className="visit-cta" id="contacts"><div className="cta-bg"></div><div className="cta-content"><span className="eyebrow">ВАШЕ СЛЕДУЮЩЕЕ ПУТЕШЕСТВИЕ</span><h2>Горы уже <em>ждут.</em></h2><p>Курорт находится в Талгарском районе, в ущелье Ой-Карагай. Постройте маршрут и уточните детали поездки на официальном сайте.</p><div className="cta-buttons"><a className="button button-light" href="https://oiqaragai.com/" target="_blank" rel="noreferrer">Сайт курорта <ArrowUpRight size={17}/></a><a className="button button-ghost" href="https://www.google.com/maps/search/?api=1&query=Oi-Qaragai+Mountain+Resort" target="_blank" rel="noreferrer"><MapPin size={16}/> Открыть карту</a></div><div className="cta-address"><MapPin size={16}/> Талгарский район, ущелье Ой-Карагай, Казахстан</div></div></section>
    </main>

    <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark"><Mountain size={19} /></span><span><b>ОЙ-КАРАГАЙ</b><small>MOUNTAIN RESORT</small></span></a><span className="demo-notice">Учебный макет сайта · не официальный ресурс курорта</span><a href="#home" className="back-top">Наверх <ChevronDown size={15} className="rotate-up"/></a><span className="copyright">© 2026</span></footer>
    {bookingOpen && <BookingModal onClose={() => setBookingOpen(false)} />}
  </>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)


