import { useState } from 'react';
import { RiMenu3Line, RiCloseLine } from 'react-icons/ri';
import logo from '../../assets/GPT-5.svg';
import './navbar.css';

const Menu = () => (
  <>
    <p><a href="#home">Home</a></p>
    <p><a href="#wgpt5">What is GPT-5?</a></p>
    <p><a href="#features">Case Studies</a></p>
    <p><a href="#possibility">Open AI</a></p>
    <p><a href="#blog">Library</a></p>
  </>
);

const NavBar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <nav className="gpt5__navbar">
      <div className="gpt5__navbar-links">
        <div className="gpt5__navbar-links_logo">
          <img src={logo} alt="GPT-5 logo" />
        </div>
        <div className="gpt5__navbar-links_container">
          <Menu />
        </div>
      </div>

      <div className="gpt5__navbar-sign">
        <p>Sign in</p>
        <button type="button">Sign up</button>
      </div>

      <div className="gpt5__navbar-menu">
        {toggleMenu
          ? <RiCloseLine className="icons" onClick={() => setToggleMenu(false)} />
          : <RiMenu3Line className="icons" onClick={() => setToggleMenu(true)} />
        }
        {toggleMenu && (
          <div className="gpt5__navbar-menu_container scale-up-center">
            <div className="gpt5__navbar-menu_container-links">
              <Menu />
            </div>
            <div className="gpt5__navbar-menu-sign">
              <p>Sign in</p>
              <button type="button">Sign up</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export { NavBar };
