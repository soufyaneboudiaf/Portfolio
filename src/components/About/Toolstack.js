import React from "react";
import { Col, Row } from "react-bootstrap";
import windows from "../../Assets/TechIcons/windows.svg";
import archLinux from "../../Assets/TechIcons/Arch Linux Arch Hurd PNG.svg";
import ubuntu from "../../Assets/TechIcons/ubuntu Logo PNG Vector (SVG) Free Download.svg";
import proxmox from "../../Assets/TechIcons/proxmox.svg";
import chrome from "../../Assets/TechIcons/Google Chrome.svg";
import vsCode from "../../Assets/TechIcons/vscode.svg";

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={chrome} alt="Chrome" className="tech-icon-images" />
        <div className="tech-icons-text">Google Chrome</div>
      </Col>
      <Col xs={4} md={2} className="tech-icons ">
        <img src={vsCode} alt="vsCode" className="tech-icon-images" />
        <div className="tech-icons-text">Vs Code</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <img src={windows} alt="Windows" className="tech-icon-images" />
        <div className="tech-icons-text">Windows</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <img src={archLinux} alt="Arch Linux" className="tech-icon-images" />
        <div className="tech-icons-text">Arch Linux</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <img src={ubuntu} alt="Ubuntu" className="tech-icon-images" />
        <div className="tech-icons-text">Ubuntu</div>
      </Col>

      <Col xs={4} md={2} className="tech-icons ">
        <img src={proxmox} alt="Proxmox" className="tech-icon-images" />
        <div className="tech-icons-text">Proxmox</div>
      </Col>
    </Row>
  );
}

export default Toolstack;
