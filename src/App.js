import React, { useState, useEffect } from 'react';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bookingData, setBookingData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    area: 'main-dining',
    specialRequests: ''
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [menu, setMenu] = useState(null);
  const [activeTab, setActiveTab] = useState('starters');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'areas', 'menu', 'booking', 'contact'];
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    fetch('http://localhost:5000/api/menu')
      .then(res => res.json())
      .then(data => setMenu(data))
      .catch(err => console.error('Error fetching menu:', err));
  }, []);

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      const data = await response.json();
      if (data.success) {
        setBookingSuccess(true);
        setTimeout(() => {
          setBookingSuccess(false);
          setBookingData({
            name: '',
            email: '',
            phone: '',
            date: '',
            time: '',
            guests: 2,
            area: 'main-dining',
            specialRequests: ''
          });
        }, 3000);
      }
    } catch (err) {
      console.error('Booking error:', err);
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="header-container">
          <div className="logo">
            <span className="logo-icon">👑</span>
            <div className="logo-text">
              <span className="logo-name">The Royal Élysium</span>
              <span className="logo-tagline">Fine Dining & Events</span>
            </div>
          </div>
          
          <nav className={`nav ${menuOpen ? 'open' : ''}`}>
            {['home', 'about', 'areas', 'menu', 'booking', 'contact'].map((section) => (
              <button
                key={section}
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
                onClick={() => scrollToSection(section)}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button className="book-now-btn" onClick={() => scrollToSection('booking')}>
              Reserve Table
            </button>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
              <i className={`fas ${menuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg">
          <div className="hero-particles">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="particle" style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}></div>
            ))}
          </div>
          <div className="hero-overlay"></div>
          <div className="hero-gradient"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-star">✦</span>
            <span>Welcome to The Royal Élysium</span>
            <span className="badge-star">✦</span>
          </div>
          
          <h1 className="hero-title">
            <span className="title-line">Experience</span>
            <span className="title-main">Ultra-Lavish</span>
            <span className="title-line">Dining</span>
          </h1>
          
          <p className="hero-description">
            Where every moment becomes a precious memory. Indulge in world-class cuisine, 
            exclusive candle-light dinners, live concerts, and unparalleled luxury.
          </p>
          
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => scrollToSection('booking')}>
              <span>Reserve Your Experience</span>
              <i className="fas fa-gem"></i>
            </button>
            <button className="btn-secondary" onClick={() => scrollToSection('menu')}>
              <span>Explore Our Menu</span>
              <i className="fas fa-utensils"></i>
            </button>
          </div>

          <div className="hero-features">
            <div className="feature-box">
              <i className="fas fa-music"></i>
              <span>Live Concerts</span>
            </div>
            <div className="feature-box">
              <i className="fas fa-fire"></i>
              <span>Candle Dining</span>
            </div>
            <div className="feature-box">
              <i className="fas fa-crown"></i>
              <span>VIP Lounge</span>
            </div>
            <div className="feature-box">
              <i className="fas fa-concierge-bell"></i>
              <span>Private Events</span>
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="mouse">
            <div className="wheel"></div>
          </div>
          <span>Scroll to Explore</span>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <div className="image-frame">
                <div className="image-placeholder">
                  <i className="fas fa-glass-cheers"></i>
                </div>
                <div className="image-glow"></div>
              </div>
              <div className="experience-badge">
                <span className="exp-number">25</span>
                <span className="exp-text">Years of Excellence</span>
              </div>
            </div>
            
            <div className="about-content">
              <div className="section-tag">About Us</div>
              <h2 className="section-title">
                A Legacy of
                <span className="highlight"> Luxury</span>
              </h2>
              <p className="about-text">
                Welcome to The Royal Élysium, where opulence meets culinary artistry. 
                Since our inception, we have been the destination of choice for discerning 
                guests seeking an extraordinary dining experience.
              </p>
              <p className="about-text">
                Our venue features meticulously designed spaces including an intimate 
                candle-light dining area, a state-of-the-art live concert hall, and 
                exclusive premium seating sections. Every detail has been crafted to 
                ensure your visit exceeds all expectations.
              </p>
              
              <div className="about-stats">
                <div className="stat-item">
                  <span className="stat-number">50K+</span>
                  <span className="stat-label">Happy Guests</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">150+</span>
                  <span className="stat-label">Premium Dishes</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">4.9</span>
                  <span className="stat-label">Star Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dining Areas Section */}
      <section id="areas" className="areas">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Our Venues</div>
            <h2 className="section-title">
              Exclusive <span className="highlight">Dining Areas</span>
            </h2>
            <p className="section-subtitle">
              Discover our meticulously crafted spaces designed for unforgettable moments
            </p>
          </div>

          <div className="areas-grid">
            <div className="area-card candle-dining">
              <div className="area-image">
                <img src="assets/inner.jpeg" alt="Candle Light Dining" />
                <div className="area-overlay"></div>
              </div>
              <div className="area-content">
                <div className="area-icon">
                  <i className="fas fa-fire"></i>
                </div>
                <h3>Candle Light Dining</h3>
                <p>Intimate atmosphere with thousands of flickering candles, 
                   private booths, and a curated wine selection for the perfect romantic evening.</p>
                <ul className="area-features">
                  <li><i className="fas fa-check"></i> Private Booths</li>
                  <li><i className="fas fa-check"></i> Wine Cellar Access</li>
                  <li><i className="fas fa-check"></i> Live Violin</li>
                </ul>
                <button className="area-btn" onClick={() => {
                  setBookingData({...bookingData, area: 'candle-dining'});
                  scrollToSection('booking');
                }}>
                  Reserve Now
                </button>
              </div>
            </div>

            <div className="area-card live-music">
              <div className="area-image">
                <img src="assets/food.jpeg" alt="Live Concert Hall" />
                <div className="area-overlay"></div>
              </div>
              <div className="area-content">
                <div className="area-icon">
                  <i className="fas fa-music"></i>
                </div>
                <h3>Live Concert Hall</h3>
                <p>Experience world-class performances from renowned artists in our 
                   acoustically perfect concert hall. Perfect for special events and gatherings.</p>
                <ul className="area-features">
                  <li><i className="fas fa-check"></i> State-of-Art Sound</li>
                  <li><i className="fas fa-check"></i> VIP Seating</li>
                  <li><i className="fas fa-check"></i> Private Tables</li>
                </ul>
                <button className="area-btn" onClick={() => {
                  setBookingData({...bookingData, area: 'live-music'});
                  scrollToSection('booking');
                }}>
                  Book for Event
                </button>
              </div>
            </div>

            <div className="area-card premium-lounge">
              <div className="area-image">
                <img src="assets/re.jpeg" alt="Premium VIP Lounge" />
                <div className="area-overlay"></div>
              </div>
              <div className="area-content">
                <div className="area-icon">
                  <i className="fas fa-crown"></i>
                </div>
                <h3>Premium VIP Lounge</h3>
                <p>The epitome of luxury. Exclusive leather seating, personal butler service, 
                   and a curated menu of premium spirits and cigars.</p>
                <ul className="area-features">
                  <li><i className="fas fa-check"></i> Personal Butler</li>
                  <li><i className="fas fa-check"></i> Premium Bar</li>
                  <li><i className="fas fa-check"></i> Private Cigar Room</li>
                </ul>
                <button className="area-btn" onClick={() => {
                  setBookingData({...bookingData, area: 'premium-lounge'});
                  scrollToSection('booking');
                }}>
                  Reserve VIP Access
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Culinary Excellence</div>
            <h2 className="section-title">
              Our <span className="highlight">Exquisite Menu</span>
            </h2>
            <p className="section-subtitle">
              Crafted by world-renowned chefs using the finest ingredients
            </p>
          </div>

          <div className="menu-tabs">
            {['starters', 'mains', 'desserts', 'drinks'].map((tab) => (
              <button
                key={tab}
                className={`menu-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                <i className={`fas ${
                  tab === 'starters' ? 'fa-utensil-spoon' :
                  tab === 'mains' ? 'fa-utensils' :
                  tab === 'desserts' ? 'fa-birthday-cake' : 'fa-glass-cheers'
                }`}></i>
                <span>{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
              </button>
            ))}
          </div>

          <div className="menu-grid">
            {menu && menu[activeTab]?.map((item) => (
              <div key={item.id} className="menu-item">
                <div className="menu-item-image">
                  <span className="item-emoji">{item.image}</span>
                </div>
                <div className="menu-item-content">
                  <div className="menu-item-header">
                    <h4>{item.name}</h4>
                    <span className="menu-price">${item.price}</span>
                  </div>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="menu-cta">
            <button className="btn-primary">
              <span>View Full Menu</span>
              <i className="fas fa-book-open"></i>
            </button>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="booking">
        <div className="booking-bg">
          <div className="booking-pattern"></div>
        </div>
        <div className="container">
          <div className="booking-grid">
            <div className="booking-info">
              <div className="section-tag">Reservations</div>
              <h2 className="section-title">
                Reserve Your
                <span className="highlight"> Experience</span>
              </h2>
              <p className="booking-description">
                Book your table at The Royal Élysium and prepare for an unforgettable 
                culinary journey. For parties of 8 or more, please contact us directly.
              </p>
              
              <div className="booking-contacts">
                <div className="contact-item">
                  <i className="fas fa-phone-alt"></i>
                  <div>
                    <span className="contact-label">Phone</span>
                    <span className="contact-value">+1 (555) 123-4567</span>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <span className="contact-label">Email</span>
                    <span className="contact-value">reservations@royalelysium.com</span>
                  </div>
                </div>
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <span className="contact-label">Location</span>
                    <span className="contact-value">123 Luxury Lane, Beverly Hills, CA</span>
                  </div>
                </div>
              </div>

              <div className="booking-hours">
                <h4><i className="fas fa-clock"></i> Opening Hours</h4>
                <div className="hours-grid">
                  <div>
                    <span>Mon - Thu</span>
                    <span>5:00 PM - 11:00 PM</span>
                  </div>
                  <div>
                    <span>Fri - Sat</span>
                    <span>5:00 PM - 1:00 AM</span>
                  </div>
                  <div>
                    <span>Sunday</span>
                    <span>4:00 PM - 10:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="booking-form-wrapper">
              {bookingSuccess ? (
                <div className="booking-success">
                  <div className="success-icon">
                    <i className="fas fa-check-circle"></i>
                  </div>
                  <h3>Reservation Confirmed!</h3>
                  <p>Thank you for choosing The Royal Élysium. A confirmation has been sent to your email.</p>
                </div>
              ) : (
                <form className="booking-form" onSubmit={handleBookingSubmit}>
                  <h3>Make a Reservation</h3>
                  
                  <div className="form-group">
                    <label>Full Name</label>
                    <input 
                      type="text" 
                      value={bookingData.name}
                      onChange={(e) => setBookingData({...bookingData, name: e.target.value})}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Email</label>
                      <input 
                        type="email" 
                        value={bookingData.email}
                        onChange={(e) => setBookingData({...bookingData, email: e.target.value})}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Phone</label>
                      <input 
                        type="tel" 
                        value={bookingData.phone}
                        onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                        placeholder="+1 (555) 000-0000"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Date</label>
                      <input 
                        type="date" 
                        value={bookingData.date}
                        onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Time</label>
                      <select 
                        value={bookingData.time}
                        onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                        required
                      >
                        <option value="">Select Time</option>
                        <option value="17:00">5:00 PM</option>
                        <option value="17:30">5:30 PM</option>
                        <option value="18:00">6:00 PM</option>
                        <option value="18:30">6:30 PM</option>
                        <option value="19:00">7:00 PM</option>
                        <option value="19:30">7:30 PM</option>
                        <option value="20:00">8:00 PM</option>
                        <option value="20:30">8:30 PM</option>
                        <option value="21:00">9:00 PM</option>
                        <option value="21:30">9:30 PM</option>
                        <option value="22:00">10:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Number of Guests</label>
                      <select 
                        value={bookingData.guests}
                        onChange={(e) => setBookingData({...bookingData, guests: parseInt(e.target.value)})}
                      >
                        {[1,2,3,4,5,6,7,8].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Preferred Area</label>
                      <select 
                        value={bookingData.area}
                        onChange={(e) => setBookingData({...bookingData, area: e.target.value})}
                      >
                        <option value="main-dining">Main Dining</option>
                        <option value="candle-dining">Candle Light Dining</option>
                        <option value="live-music">Live Concert Hall</option>
                        <option value="premium-lounge">VIP Premium Lounge</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Special Requests</label>
                    <textarea 
                      value={bookingData.specialRequests}
                      onChange={(e) => setBookingData({...bookingData, specialRequests: e.target.value})}
                      placeholder="Any special occasions, dietary requirements, or seating preferences..."
                      rows="3"
                    ></textarea>
                  </div>

                  <button type="submit" className="submit-btn">
                    <span>Confirm Reservation</span>
                    <i className="fas fa-gem"></i>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <div className="section-tag">Get In Touch</div>
            <h2 className="section-title">
              Contact <span className="highlight">Us</span>
            </h2>
          </div>

          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <h3>Address</h3>
              <p>123 Luxury Lane<br/>Beverly Hills, CA 90210</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-phone-alt"></i>
              </div>
              <h3>Phone</h3>
              <p>+1 (555) 123-4567<br/>+1 (555) 987-6543</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-envelope"></i>
              </div>
              <h3>Email</h3>
              <p>info@royalelysium.com<br/>events@royalelysium.com</p>
            </div>
            <div className="contact-card">
              <div className="contact-icon">
                <i className="fas fa-clock"></i>
              </div>
              <h3>Hours</h3>
              <p>Mon-Sun: 5:00 PM - Late<br/>Happy Hour: 5-7 PM</p>
            </div>
          </div>

          <div className="social-links">
            <a href="#" className="social-link"><i className="fab fa-instagram"></i></a>
            <a href="#" className="social-link"><i className="fab fa-facebook-f"></i></a>
            <a href="#" className="social-link"><i className="fab fa-twitter"></i></a>
            <a href="#" className="social-link"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-brand">
                <div className="logo">
                  <span className="logo-icon">👑</span>
                  <div className="logo-text">
                    <span className="logo-name">The Royal Élysium</span>
                  </div>
                </div>
                <p>Experience the pinnacle of luxury dining. Where every moment is a celebration of life's finest pleasures.</p>
                <div className="footer-social">
                  <a href="#"><i className="fab fa-instagram"></i></a>
                  <a href="#"><i className="fab fa-facebook-f"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                </div>
              </div>
              
              <div className="footer-links">
                <h4>Quick Links</h4>
                <ul>
                  <li><a href="#home">Home</a></li>
                  <li><a href="#about">About Us</a></li>
                  <li><a href="#areas">Dining Areas</a></li>
                  <li><a href="#menu">Menu</a></li>
                  <li><a href="#booking">Reservations</a></li>
                </ul>
              </div>

              <div className="footer-links">
                <h4>Dining Areas</h4>
                <ul>
                  <li><a href="#areas">Candle Light Dining</a></li>
                  <li><a href="#areas">Live Concert Hall</a></li>
                  <li><a href="#areas">VIP Premium Lounge</a></li>
                  <li><a href="#areas">Private Events</a></li>
                </ul>
              </div>

              <div className="footer-newsletter">
                <h4>Newsletter</h4>
                <p>Subscribe for exclusive offers and event invitations.</p>
                <form className="newsletter-form">
                  <input type="email" placeholder="Your email address" />
                  <button type="submit"><i className="fas fa-paper-plane"></i></button>
                </form>
              </div>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="container">
            <p>&copy; 2025 The Royal Élysium. All Rights Reserved.</p>
            <p className="footer-tagline">Crafted with <i className="fas fa-heart"></i> for the discerning guest</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
