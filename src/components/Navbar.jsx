import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1>ArteDiverso Group</h1>
      <ul className="nav-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/compras">Mis Compras</Link></li>
        <li><Link to="/contacto"><button className="contact-button">Contáctanos</button></Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
