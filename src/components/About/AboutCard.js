import React from "react";
import Card from "react-bootstrap/Card";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hi, I’m <span className="purple">Soufyane Boudiaf</span>, a
            Computer Science student specializing in Cybersecurity.
            <br />
            <br />
            I enjoy building practical software and understanding how systems
            work — from development to security. I work with Python, and
            JavaScript, and I like creating tools, automating tasks,practicing on CTFs , and
            exploring real-world problems.
            <br />
            <br />
            Interested in Cybersecurity, Web Development, and System
            Programming.
          </p>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Build. Break. Secure."
          </p>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
