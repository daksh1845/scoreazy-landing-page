import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, observerOptions);

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in, .bounce-in');
    animatedElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsNavbarVisible(scrollTop < 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      {/* Navbar */}
      <div class="top-line"></div>
      <nav className={`navbar ${isNavbarVisible ? 'visible' : 'hidden'}`}>
        <div className="navbar-container">
          <div className="navbar-logo">
            <span className="logo-score">scor</span>
            <span className="logo-eazy">eazy</span>
          </div>
          <div className="navbar-nav">
            <a href="#" className="nav-link">Home</a>
            <a href="#" className="nav-link">Contact</a>
            <button className="nav-button">Follow Us</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1>Confidence Building for Grades 3-5</h1>
              <p className="hero-subtitle">
                Help your child develop unshakeable confidence and self-esteem through our proven curriculum designed specifically for elementary students.
              </p>
              <div className="hero-buttons">
                <button className="btn-primary">Start Free Trial</button>
                <button className="btn-secondary">Learn More</button>
              </div>
              <div className="hero-stats">
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Students Helped</span>
                </div>
                <div className="stat">
                  <span className="stat-number">95%</span>
                  <span className="stat-label">Success Rate</span>
                </div>
                <div className="stat">
                  <span className="stat-number">4.9/5</span>
                  <span className="stat-label">Parent Rating</span>
                </div>
              </div>
            </div>
            <div className="hero-image">
              <img 
                src="/mirror-illustration.png" 
                alt="Person looking into mirror with crown reflection - confidence building illustration"
                className="mirror-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits">
        <div className="container">
          <h2 className="fade-in">Why Choose Our Confidence Building Program?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🎯</div>
              <h3>Age-Appropriate Learning</h3>
              <p>Curriculum specifically designed for grades 3-5, ensuring content is relevant and engaging for your child's developmental stage.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">👥</div>
              <h3>Small Group Sessions</h3>
              <p>Personalized attention in small groups of 6-8 students, allowing for individual growth while building social skills.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">📈</div>
              <h3>Proven Results</h3>
              <p>95% of students show measurable improvement in confidence, communication skills, and academic performance.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🏆</div>
              <h3>Expert Instructors</h3>
              <p>Certified child psychologists and experienced educators guide your child through their confidence journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <h2 className="fade-in">What Parents Are Saying</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card bounce-in">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p>"My daughter went from being shy in class to confidently raising her hand and participating. This program changed everything!"</p>
              <div className="testimonial-author">
                <strong>Sarah M.</strong>
                <span>Parent of 4th grader</span>
              </div>
            </div>
            <div className="testimonial-card bounce-in">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p>"The small group setting was perfect for my son. He made friends and gained confidence simultaneously. Highly recommend!"</p>
              <div className="testimonial-author">
                <strong>Michael T.</strong>
                <span>Parent of 3rd grader</span>
              </div>
            </div>
            <div className="testimonial-card bounce-in">
              <div className="testimonial-stars">⭐⭐⭐⭐⭐</div>
              <p>"We've seen such a positive change in our child's attitude towards school and social situations. Worth every penny!"</p>
              <div className="testimonial-author">
                <strong>Jennifer L.</strong>
                <span>Parent of 5th grader</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2 className="fade-in">Ready to Build Your Child's Confidence?</h2>
          <p className="fade-in">Join hundreds of families who have transformed their child's self-esteem and academic performance.</p>
          <div className="cta-buttons scale-in">
            <button className="btn-primary">Start Free Trial</button>
            <button className="btn-secondary">Schedule a Consultation</button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq">
        <div className="container">
          <h2 className="fade-in">Frequently Asked Questions</h2>
          <div className="faq-list">
            <div className="faq-item slide-in-left">
              <button 
                className="faq-question" 
                onClick={() => toggleFAQ(0)}
              >
                What age groups do you serve?
                <span className="faq-toggle">{activeFAQ === 0 ? '−' : '+'}</span>
              </button>
              {activeFAQ === 0 && (
                <div className="faq-answer">
                  <p>We specifically serve students in grades 3-5 (ages 8-11). Our curriculum is tailored to this developmental stage.</p>
                </div>
              )}
            </div>
            <div className="faq-item slide-in-right">
              <button 
                className="faq-question" 
                onClick={() => toggleFAQ(1)}
              >
                How long is the program?
                <span className="faq-toggle">{activeFAQ === 1 ? '−' : '+'}</span>
              </button>
              {activeFAQ === 1 && (
                <div className="faq-answer">
                  <p>Our program runs for 12 weeks with weekly 60-minute sessions. We also offer extended programs for continued growth.</p>
                </div>
              )}
            </div>
            <div className="faq-item slide-in-left">
              <button 
                className="faq-question" 
                onClick={() => toggleFAQ(2)}
              >
                What is the class size?
                <span className="faq-toggle">{activeFAQ === 2 ? '−' : '+'}</span>
              </button>
              {activeFAQ === 2 && (
                <div className="faq-answer">
                  <p>We maintain small groups of 6-8 students to ensure personalized attention and optimal learning environment.</p>
                </div>
              )}
            </div>
            <div className="faq-item slide-in-right">
              <button 
                className="faq-question" 
                onClick={() => toggleFAQ(3)}
              >
                Do you offer a money-back guarantee?
                <span className="faq-toggle">{activeFAQ === 3 ? '−' : '+'}</span>
              </button>
              {activeFAQ === 3 && (
                <div className="faq-answer">
                  <p>Yes! We offer a 30-day money-back guarantee if you're not completely satisfied with our program.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section fade-in">
              <h3>Confidence Building Program</h3>
              <p>Empowering children in grades 3-5 to build lasting confidence and self-esteem.</p>
            </div>
            <div className="footer-section fade-in">
              <h4>Contact</h4>
              <p>Email: info@confidenceprogram.com</p>
              <p>Phone: (555) 123-4567</p>
            </div>
            <div className="footer-section fade-in">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#" aria-label="Facebook">Facebook</a>
                <a href="#" aria-label="Instagram">Instagram</a>
                <a href="#" aria-label="Twitter">Twitter</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 Confidence Building Program. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
