import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Header */}
      <header className="navbar">
        <h1>👋 გამარჯობა</h1>
        <p>React დეველოპერი — ჩემი პირველი პორტფოლიო გვერდი</p>
      </header>

      {/* Main content */}
      <main className="content">
        {/* Portfolio photo */}
        <img src="/person.jpg" alt="My Portfolio" className="profile-img" />

        {/* About section */}
        <section className="info">
          <h2>ჩემს შესახებ</h2>
          <p>
            მე ვარ დამწყები Frontend დეველოპერი, რომელიც სწავლობს React-სა და Node.js-ს.
            ეს გვერდი შეიქმნა როგორც პრაქტიკული დავალება, პორტფოლიოს საწყისი ვერსია.
          </p>
        </section>

        {/* Contact section */}
        <section className="contact">
          <h3>📧 კონტაქტი</h3>
          <p>Email: <a href="mailto:your.email@example.com">your.email@example.com</a></p>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;
