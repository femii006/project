import React from "react";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>Student Complaint Management System</h1>
        <p className="subtitle">
          Welcome to the platform where your voice matters. Submit and track your complaints easily.
        </p>
      </header>

      <main>
        <div className="button-group">
          <button className="btn submit-btn" onClick={() => alert("Go to Submit Complaint Page")}>
            Submit a Complaint
          </button>
          <button className="btn view-btn" onClick={() => alert("Go to View Complaints Page")}>
            View Complaints
          </button>
        </div>

        <section className="info-section">
          <h2>How It Works</h2>
          <p>
            You can submit complaints regarding any issues on campus, track the status of your
            complaints, and communicate with the administration until your issue is resolved.
          </p>
        </section>
      </main>

      <footer>
        <p>© 2025 Student Complaint Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}
