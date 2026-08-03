import React, { useState } from "react";

export interface Tab {
  id: string;
  title: string;
  description: string;
  inactiveImgSrc: string;
  activeImgSrc: string;
}

export interface ServiceData {
  tabs: Tab[];
}

interface ServiceProps {
  data: ServiceData;
}

const Service: React.FC<ServiceProps> = ({ data }) => {
  // Initialize state with the first tab's id and activeImgSrc
  const [activeTab, setActiveTab] = useState<string>(data.tabs[0]?.id || "");
  const [activeImage, setActiveImage] = useState<string>(
    data.tabs[0]?.activeImgSrc || ""
  );

  const handleTabClick = (tabId: string, activeImgSrc: string) => {
    setActiveTab(tabId);
    setActiveImage(activeImgSrc);
  };

  return (
    <section className="iq-sahpe">
      <img
        src="assets/images/others/shape1.png"
        className="img-fluid shape"
        alt="QLOUD"
      />
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="text-center iq-title-box iq-title-default iq-title-box-2">
              <h2 className="iq-title">Our <span>Services</span></h2>
              <span className="iq-subtitle">Powerful Control Panel &amp; APIs</span>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-12">
            <div className="iq-tabs iq-tab-vertical-1 iq-box-shadow">
              <div className="row align-items-stretch">
                <div className="col-lg-4">
                  <ul className="nav nav-pills" id="pills-tab" role="tablist">
                    {data.tabs.map((tab) => (
                      <li key={tab.id} className="nav-item">
                        <a
                          className={`nav-link ${
                            activeTab === tab.id ? "active" : ""
                          }`}
                          onClick={(e) => {
                            e.preventDefault();
                            handleTabClick(tab.id, tab.activeImgSrc);
                          }}
                          href={`#${tab.id}`}
                          role="tab"
                        >
                          <div className="media">
                            <img
                              src={tab.inactiveImgSrc} // Use inactiveImgSrc for the tab icon
                              className="img-fluid"
                              alt={`Icon for ${tab.title}`}
                            />
                            <div className="media-body">
                              <h6 className="tab-title">{tab.title}</h6>
                              <p className="mb-0 tab-title-desc">
                                {tab.description}
                              </p>
                            </div>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="col-lg-8">
                  <div className="tab-content">
                    {data.tabs.map((tab) => (
                      <div
                        key={tab.id}
                        className={`tab-pane ${
                          activeTab === tab.id ? "active show" : ""
                        }`}
                        id={tab.id}
                        role="tabpanel"
                      >
                        <div>
                          <img
                            className="img-fluid"
                            src={activeImage}
                            alt={tab.title}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
