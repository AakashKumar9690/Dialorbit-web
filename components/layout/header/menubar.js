import React, { useEffect, useState } from 'react';
import menuData from '@/data/menu.json';
import Link from 'next/link';
import { FiChevronDown } from "react-icons/fi";
import { Button } from 'react-bootstrap';
import CustomModal from '@/components/Modal/CustomModal';
import FreeTrialForm from '@/components/Forms/FreeTrialForm';
import LoginForm from '@/components/Forms/LoginForm';

const Menubar = () => {
  const [headerClass, setHeaderClass] = useState('header-main');
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formComponent, setFormComponent] = useState(null);
  const [modalTitle, setModalTitle] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setHeaderClass((prevClass) => prevClass.includes('menu-open') 
          ? 'header-main menu-open menu-sticky animated slideInDown' 
          : 'header-main menu-sticky animated slideInDown');
      } else {
        setHeaderClass((prevClass) => prevClass.includes('menu-open') 
          ? 'header-main menu-open' 
          : 'header-main');
      }
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    setHeaderClass((prevClass) =>
      !isMobileMenuOpen ? `${prevClass} menu-open` : prevClass.replace(' menu-open', '')
    );
  };

  const handleSubMainClick = (subItem) => {
    if (subItem.title === "Free Trial") {
      setFormComponent(<FreeTrialForm setModalTitle={setModalTitle} />);
      setModalTitle("Start Your Free Trial");
      setShowModal(true);
    } else if (subItem.title === "Login") { 
      setFormComponent(<LoginForm setModalTitle={setModalTitle} />);
      setModalTitle("Login");
      setShowModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setFormComponent(null);
    setModalTitle("");
  };

  return (
    <>
      <header id="main-header" className={headerClass}>
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <nav className="navbar navbar-expand-lg navbar-light">
                <Link className="navbar-brand" href="/">
                  <img className="img-fluid" src={menuData.logoSrc} alt="img" />
                </Link>
                <button
                  className="navbar-toggler ms-auto"
                  type="button"
                  onClick={toggleMobileMenu}
                  aria-controls="navbarSupportedContent"
                  aria-expanded={isMobileMenuOpen}
                  aria-label="Toggle navigation"
                >
                  <span className="menu-btn d-inline-block" id="menu-btn">
                    <span className="line"></span>
                    <span className="line"></span>
                    <span className="line"></span>
                  </span>
                  <span className="ion-navicon"></span>
                </button>
                <div className={`collapse navbar-collapse ${isMobileMenuOpen ? 'show' : ''}`} id="navbarSupportedContent">
                  <ul className="navbar-nav mr-auto w-100 justify-content-end">
                    {menuData.menuItems.map((item, index) => (
                      <li
                        key={index}
                        className={`nav-item ${item.dropdownItems ? 'dropdown' : ''} ${hoveredIndex === index ? 'menu-show' : ''}`}
                        onMouseEnter={() => item.dropdownItems && setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                      >
                        <Link
                          className={`nav-link ${item.dropdownItems ? 'dropdown-toggle' : ''} ${item.active ? 'active' : ''}`}
                          href={item.href}
                          id={`navbarDropdown-${index}`}
                          role="button"
                          data-toggle={item.dropdownItems ? 'dropdown' : undefined}
                          aria-haspopup={item.dropdownItems ? 'true' : undefined}
                          aria-expanded={item.dropdownItems ? 'false' : undefined}
                        >
                          {item.title} {item.dropdownItems && <FiChevronDown />}
                        </Link>
                        {item.dropdownItems && (
                          <div
                            className={`dropdown-menu ${hoveredIndex === index ? 'show' : ''}`}
                            aria-labelledby={`navbarDropdown-${index}`}
                          >
                            {item.dropdownItems.map((dropdownItem, idx) => (
                              <Link
                                key={idx}
                                className={`dropdown-item ${dropdownItem.active ? 'active' : ''}`}
                                href={dropdownItem.href}
                              >
                                {dropdownItem.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="sub-main">
                  <ul className="d-none d-lg-flex">
                    {menuData.subMainItems.map((subItem, idx) => (
                      <li key={idx} className="d-inline">
                        <Button
                          className={subItem.className}
                          onClick={() => handleSubMainClick(subItem)}
                        >
                          {subItem.title}
                        </Button>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>

      <CustomModal 
        show={showModal} 
        handleClose={handleCloseModal} 
        formComponent={formComponent} 
        title={modalTitle} 
      />
    </>
  );
};

export default Menubar;
