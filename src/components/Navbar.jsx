import { NavLink } from 'react-router-dom';
import logo from '../assets/tflogo.svg.png';

function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div className="brand brand-left">
          <img className="brand-logo" src={logo} alt="Tushar Foam & Leather logo" />
          <div className="brand-text">
            <span className="brand-name">Tushar Foam &amp; Leather</span>
            <span className="brand-tagline">Comfort That Completes Your Home</span>
          </div>
        </div>
        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

