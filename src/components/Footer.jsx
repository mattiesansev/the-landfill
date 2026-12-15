import React from "react"
import { Link } from "react-router-dom"
import Logo from "../img/logo_transparent.png"

const Footer = () => (
  <footer>
    <Link to="/" className="footer-brand">
      <img src={Logo} alt="" className="footer-logo" />
      <span>Bay Area <strong>Data Dump</strong></span>
    </Link>
    <p>Independent reporting and data stories, made in San Francisco.</p>
    <div className="footer-links">
      <Link to="/post/about">About</Link>
      <Link to="/post/contact">Contact</Link>
      <a href="https://www.instagram.com/bayareadatadump/" target="_blank" rel="noopener noreferrer">Instagram</a>
    </div>
  </footer>
)

export default Footer
