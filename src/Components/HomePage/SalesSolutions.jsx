import React, { useState } from "react";
import email_img from "../../Assets/images/email_img.png";
import filter_img from "../../Assets/images/filter_img.png";
import { FiDatabase, FiRefreshCw, FiUpload, FiCpu } from "react-icons/fi";
import waterfall_img from '../../Assets/images/waterfall_img.webp'
const SalesSolutions = () => {
  const [activeTab, setActiveTab] = useState("enrichment");

  const tabs = [
    { id: "enrichment", label: "CRM Data Enrichment", icon: <FiDatabase /> },
    { id: "sync", label: "CRM Data Sync", icon: <FiRefreshCw /> },
    { id: "bulk", label: "Bulk Export & Enrichment", icon: <FiUpload /> },
    { id: "ai", label: "AI Productivity", icon: <FiCpu /> },
  ];
  return (
    <div className="container">
      {/* Header */}
      <div className="sales-solutions">
        <h1>Complete LinkedIn Sales Solutions</h1>
        <p>Everything you need for professional LinkedIn prospecting</p>
      </div>

      {/* Tabs Navigation */}
      <div className="tabs-navigation">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-item ${activeTab === tab.id ? "active" : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon" />
            {tab.icon}
            {tab.label}
          </button>
        ))}

        {/* Moving Underline */}
        <div
          className="underline"
          style={{
            transform: `translateX(${
              tabs.findIndex((t) => t.id === activeTab) * 100
            }%)`,
          }}
        />
      </div>

      {/* Tab Content */}
      <div className="tab-content-area">
        {activeTab === "enrichment" && (
          <div className="tab-panel">
            <h2>
              It’s hard to find the accurate contact data for every prospects by
            </h2>
            <div className="row g-4">
              <div className="col-lg-6">
                <div className="crm-data-section-left">
                  <h3>Here is how LeadCRM tackles that situation.</h3>
                  <h4>Try LeadCRM Data Enrichment</h4>

                  <div className="img-section">
                    <div className="img-section-left">
                      <h5>Verified Email & Phone</h5>
                      <img className="crm-data-img" src={email_img} alt="" />
                    </div>
                    <div className="img-section-right">
                      <h5>40+ Search Filters</h5>
                      <img className="crm-data-img" src={filter_img} alt="" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div className="crm-data-section-left">
                   
                  <h4>  <h3>If it does not works for you ! try our</h3> Advanced Waterfall  Enrichmentt</h4>

                  <div className="img-section">
                     <img className="crm-data-waterfall-img" src={waterfall_img} alt="" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "sync" && (
          <div className="tab-panel">
            <h2>CRM Data Sync Content</h2>
            <p>Your sync page content goes here...</p>
          </div>
        )}

        {activeTab === "bulk" && (
          <div className="tab-panel">
            <h2>Bulk Export & Enrichment</h2>
            <p>Your bulk page content goes here...</p>
          </div>
        )}

        {activeTab === "ai" && (
          <div className="tab-panel">
            <h2>AI Productivity</h2>
            <p>Your AI page content goes here...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesSolutions;
