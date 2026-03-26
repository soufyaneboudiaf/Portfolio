import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/Musashi.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I’m a Software Engineer who loves transforming ideas into reliable, scalable products. Over time, I’ve explored several technologies and found my passion in building high-performance systems and intuitive user experiences.
              <br />
              <br />
              I’m comfortable working with
              <i>
                <b className="purple">
                  {" "}
                  Python, C/C++, JavaScript, and Bash{" "}
                </b>
              </i>
              —and I enjoy developing both backend systems and practical tools that solve real-world problems.
              <br />
              <br />
              My main areas of interest include
              <i>
                <b className="purple">
                  {" "}
                  Web Development, Machine Learning, and System Programming.{" "}
                </b>
              </i>
              I’m particularly interested in building
              <i>
                <b className="purple">
                  {" "}
                  intelligent applications, automating tasks, and understanding how systems work at a deeper level.{" "}
                </b>
              </i>
              <br />
              <br />
              Beyond academics, I like working on hands-on projects — from scripting and system tools to experimenting with
              <b className="purple"> algorithms and data-driven applications </b> — always aiming to grow and push my limits as a developer.{" "}
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid rounded-circle" alt="musashi.svg" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
