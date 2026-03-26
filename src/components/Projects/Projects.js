import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import chainsigner from "../../Assets/Projects/chainsigner.png";
import SignTranslator from "../../Assets/Projects/SignTranslator.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chainsigner}
              isBlog={false}
              title="ChainSigner"
              description="ChainSigner is a blockchain-based document signing platform that enables secure uploads, e-signatures, wallet integration, and tamper-proof on-chain verification."
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={SignTranslator}
              isBlog={false}
              title="Sign-Language_Translator"
              description="A machine-learning project built for the Djezzy Hackathon that focuses on sign language translation—developing and organizing models to recognize gestures and convert them into readable text for more accessible communication."
              ghLink="https://github.com/soufyaneboudiaf/djezzyhackathonv1modelsigntranslate"
            />
          </Col>


        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
