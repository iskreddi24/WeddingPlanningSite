import "./AboutComp.css";

function AboutComp() {
  return (
    <div className="about-page">
      <h1>About Us</h1>
      <p>
        We are a passionate organization dedicated to creating beautiful
        memories for families and friends. Our mission is to provide valuable
        event services at a minimum cost, ensuring that everyone can celebrate
        their special moments without stress.
      </p>

      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          To bring joy and relief by organizing weddings, birthdays,
          anniversaries, and half saree functions with the highest quality
          services at affordable prices.
        </p>
      </section>

      <section className="about-services">
        <h2>What We Provide</h2>
        <ul>
          <li>🎉 Venue Decoration & Event Planning</li>
          <li>🍴 Delicious Catering Services</li>
          <li>📸 Photography & Videography</li>
          <li>🎶 Music, Dance & Entertainment</li>
          <li>🦋 Personalized Themes & Creative Touches</li>
        </ul>
      </section>

      <section className="about-values">
        <h2>Why Choose Us?</h2>
        <p>
          We believe that celebrations should be memorable, joyful, and
          budget-friendly. Our team combines creativity, tradition, and
          professionalism to make every event a success. With us, you don’t just
          get an event — you get memories for a lifetime at a minimum pay.
        </p>
      </section>
    </div>
  );
}

export default AboutComp;
