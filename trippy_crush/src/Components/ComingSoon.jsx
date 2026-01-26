
import { useState } from "react";
import emailjs from "@emailjs/browser";


const ComingSoon = () => {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("");
  
    const handleSubmit = async () => {
      if (!email) return;
  
      setStatus("loading");
  
      try {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          { user_email: email },
          import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        );
  
        setStatus("success");
        setEmail("");
      } catch (error) {
        console.error(error);
        setStatus("error");
      }
    };
    const scrollToTop = () => {
      window.scrollTo({ top: 10, behavior: "smooth" });
    };
    
  return (
    <div className="tc-wrapper">
      {/* HERO */}
      <section className="tc-hero">
        <div className="overlay"></div>

        <header className="tc-header">
          <div className="logo-placeholder">
        <img className="logo" src="/images/Logo.jpeg" alt="logo" />

          </div>
        </header>

        <div className="hero-content">
          <h1>
            Trips Are Better <br />
            <span>Together.</span>
          </h1>

          <p>
            TrippyCrush brings strangers together and turns them into
            travel buddies through unforgettable group trips.
          </p>

          <div className="hero-cta">
            <input type="email" placeholder="Enter your email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            
            <button onClick={handleSubmit}>Get Early Access</button>
          </div>
            {status === "loading" && <p>Sending...</p>}
  {status === "success" && <p style={{ color: "#00d4ff" }}>🎉 You're on the waitlist!</p>}
  {status === "error" && <p style={{ color: "#ff6b35" }}>😅 Something went wrong.</p>}
        </div>

        <div className="scroll-indicator">↓ Scroll</div>
      </section>

      {/* ABOUT */}
      <section className="tc-about">
        <h2>What is TrippyCrush?</h2>
        <p>
          We curate high-energy group trips for explorers who want more than
          just sightseeing. From mountains to beaches, party towns to hidden
          gems — we plan, you vibe.
        </p>
      </section>

      {/* FEATURES */}
      <section className="tc-features">
        <div className="feature-card">
          <h3>🌍 Curated Destinations</h3>
          <p>No boring itineraries. Only experiences worth remembering.</p>
        </div>

        <div className="feature-card">
          <h3>🤝 Travel With Like-Minded People</h3>
          <p>Solo traveler? Perfect. You’ll never feel alone.</p>
        </div>

        <div className="feature-card">
          <h3>🔥 Zero Planning Stress</h3>
          <p>We handle stays, transport, activities & vibes.</p>
        </div>
      </section>

      {/* UPCOMING */}
      <section className="tc-upcoming">
        <h2>Upcoming Experiences</h2>

        <div className="trip-cards">
          <div className="trip-card">Goa Escape</div>
          <div className="trip-card ">Himalayan Backpacking</div>
          <div className="trip-card ">Desert Festival Trip</div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="tc-footer">
        <h2 className="launch">We’re Launching Soon</h2>
        <p>Join the waitlist & travel first.</p>
        <button onClick={scrollToTop}>Notify Me</button>
      </section>
    </div>
  );
};

export default ComingSoon;
