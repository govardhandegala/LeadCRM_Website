import React, { useEffect, useState } from "react";
import ReactFlow, { Background } from "reactflow";
import "reactflow/dist/style.css";
import "./homepage.css";

import Logo from "../../Assets/images/Logo.png";
import linkedin_img from "../../Assets/images/linkedin-img.png";
import linkedin_contacts from "../../Assets/images/linkedin-contacts.png";
import linkedin_company from "../../Assets/images/linkedin_company.png";
import { IoLogoLinkedin } from "react-icons/io";

import support_logo_one from "../../Assets/images/support_logo_one.png";
import support_logo_two from "../../Assets/images/support_logo_two.png";
import support_logo_three from "../../Assets/images/support_logo_three.png";
import support_logo_four from "../../Assets/images/support_logo_four.png";

/* ---------------- STYLES ---------------- */

const circleNode = {
  width: 80,
  height: 80,
  borderRadius: "50%",
  background: "#EAF6FF",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
};

const engineStyle = {
  width: 110,
  height: 110,
  borderRadius: "50%",
  background: "#EAF2FF",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
};

const crmLogoNode = {
  width: 70,
  height: 70,
  borderRadius: "50%",
  background: "#ffffff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
};

const dashedEdge = {
  strokeDasharray: "6 6",
  stroke: "#B5C7DA",
  strokeWidth: 1.5,
};

/* ---------------- COMPONENT ---------------- */

const OurSupport = () => {
  const [width, setWidth] = useState(window.innerWidth);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const onResize = () => {
      setWidth(window.innerWidth);
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* ----------- POSITIONS (DESKTOP SAME FOR MOBILE) ----------- */

  const leftX = width * 0.1;
  const centerX = width * 0.45;
  const rightX = width * 0.8;

  const nodes = [
    {
      id: "conv-icon",
      position: { x: leftX, y: 40 },
      data: {
        label: (
          <div style={{ textAlign: "center" }}>
            <div style={circleNode}>
              <img src={linkedin_img} alt="" width={32} />
            </div>
            <div style={{ marginTop: 8, fontSize: 12 }}>
              <IoLogoLinkedin style={{ color: "#0995C8" }} /> Conversation
            </div>
          </div>
        ),
      },
      style: { background: "transparent", border: "none" },
    },

    {
      id: "contact-icon",
      position: { x: leftX, y: 200 },
      data: {
        label: (
          <div style={{ textAlign: "center" }}>
            <div style={circleNode}>
              <img src={linkedin_contacts} alt="" width={32} />
            </div>
            <div style={{ marginTop: 8, fontSize: 12 }}>
              <IoLogoLinkedin style={{ color: "#0995C8" }} /> Contacts
            </div>
          </div>
        ),
      },
      style: { background: "transparent", border: "none" },
    },

    {
      id: "company-icon",
      position: { x: leftX, y: 360 },
      data: {
        label: (
          <div style={{ textAlign: "center" }}>
            <div style={circleNode}>
              <img src={linkedin_company} alt="" width={32} />
            </div>
            <div style={{ marginTop: 8, fontSize: 12 }}>
              <IoLogoLinkedin style={{ color: "#0995C8" }} /> Companies
            </div>
          </div>
        ),
      },
      style: { background: "transparent", border: "none" },
    },

    {
      id: "engine",
      position: { x: centerX, y: 200 },
      data: { label: <img src={Logo} alt="" width={60} /> },
      style: engineStyle,
    },

    {
      id: "hubspot",
      position: { x: rightX, y: 80 },
      data: { label: <img src={support_logo_one} alt="" width={36} /> },
      style: crmLogoNode,
    },
    {
      id: "pipedrive",
      position: { x: rightX, y: 170 },
      data: { label: <img src={support_logo_two} alt="" width={36} /> },
      style: crmLogoNode,
    },
    {
      id: "salesforce",
      position: { x: rightX, y: 260 },
      data: { label: <img src={support_logo_three} alt="" width={36} /> },
      style: crmLogoNode,
    },
    {
      id: "zoho",
      position: { x: rightX, y: 350 },
      data: { label: <img src={support_logo_four} alt="" width={36} /> },
      style: crmLogoNode,
    },
  ];

  const edges = [
    { id: "e1", source: "conv-icon", target: "engine", type: "smoothstep", style: dashedEdge },
    { id: "e2", source: "contact-icon", target: "engine", type: "smoothstep", style: dashedEdge },
    { id: "e3", source: "company-icon", target: "engine", type: "smoothstep", style: dashedEdge },
    { id: "e4", source: "engine", target: "hubspot", type: "smoothstep", style: dashedEdge },
    { id: "e5", source: "engine", target: "pipedrive", type: "smoothstep", style: dashedEdge },
    { id: "e6", source: "engine", target: "salesforce", type: "smoothstep", style: dashedEdge },
    { id: "e7", source: "engine", target: "zoho", type: "smoothstep", style: dashedEdge },
  ];

  return (
    <div className="our-sales">
      <div className="our-sales-section">
        <h1>Our Supported LeadCRM</h1>
        <p>
          LeadCRM provides Native Integrations with popular CRM tools to make
          the most out of your LinkedIn prospecting.
        </p>
      </div>

      <div
        className="sales-structure"
        style={{ width: "100%", height: isMobile ? "100vh" : 520 }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView 
          fitViewOptions={{ padding: 0.3 }}
          nodesDraggable={false}
          zoomOnScroll={false}
          zoomOnPinch={false}
          panOnScroll={false}
          panOnDrag={false}
          preventScrolling={false}
        >
          <Background gap={24} />
        </ReactFlow>
      </div>
    </div>
  );
};

export default OurSupport;

