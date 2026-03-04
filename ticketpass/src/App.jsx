import './App.css'

function App() {
  const featuredEvents = [
    {
      title: 'Sunset Rooftop Sessions',
      date: 'Fri, Mar 14',
      location: 'Austin, TX',
      price: 'From $24',
      tag: 'Music',
    },
    {
      title: 'City Food Crawl',
      date: 'Sat, Mar 22',
      location: 'Chicago, IL',
      price: 'From $19',
      tag: 'Food & Drink',
    },
    {
      title: 'Indie Film Night',
      date: 'Sun, Mar 30',
      location: 'Seattle, WA',
      price: 'From $12',
      tag: 'Arts',
    },
    {
      title: 'Spring Startup Meetup',
      date: 'Thu, Apr 3',
      location: 'New York, NY',
      price: 'Free',
      tag: 'Networking',
    },
  ]

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">TicketPass</div>
        <nav className="topbar-nav">
          <a href="#events">Events</a>
          <a href="#how-it-works">How it works</a>
          <a href="#hosts">For hosts</a>
        </nav>
        <button className="outline-btn">Sign in</button>
      </header>

      <section className="hero">
        <p className="eyebrow">Find events near you</p>
        <h1>Discover, book, and share unforgettable experiences</h1>
        <p className="subtext">
          TicketPass helps you explore local events and secure your spot in seconds.
        </p>
        <div className="search-box">
          <input type="text" placeholder="Search events, artists, venues..." />
          <button className="primary-btn">Search</button>
        </div>
      </section>

      <section id="events" className="events-section">
        <div className="section-head">
          <h2>Featured this week</h2>
          <a href="#">View all</a>
        </div>
        <div className="events-grid">
          {featuredEvents.map((event) => (
            <article className="event-card" key={event.title}>
              <span className="tag">{event.tag}</span>
              <h3>{event.title}</h3>
              <p>{event.date}</p>
              <p>{event.location}</p>
              <div className="event-footer">
                <strong>{event.price}</strong>
                <button className="ghost-btn">Book</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="steps-section">
        <h2>How TicketPass works</h2>
        <div className="steps-grid">
          <div>
            <h3>1. Explore</h3>
            <p>Browse curated events by city, date, or category.</p>
          </div>
          <div>
            <h3>2. Book instantly</h3>
            <p>Reserve your ticket in one flow with fast checkout.</p>
          </div>
          <div>
            <h3>3. Show up</h3>
            <p>Access tickets on mobile and check in quickly at the venue.</p>
          </div>
        </div>
      </section>

      <section id="hosts" className="cta-section">
        <h2>Hosting an event?</h2>
        <p>Create your listing, manage attendees, and track sales in one dashboard.</p>
        <button className="primary-btn">Start hosting</button>
      </section>

      <footer className="footer">
        <p>© 2026 TicketPass. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
