import React from 'react';
import { FiArrowUp, FiArrowUpRight, FiGithub, FiLinkedin } from 'react-icons/fi';

function Footer() {
  return (
    <footer className="site-footer page-width">
      <a className="wordmark" href="#home" aria-label="Back to top">
        VP<span>.</span>
      </a>
      <p>Designed with purpose. Built with care.</p>
      <div className="footer-end">
        <div className="footer-links">
          <a
            href="https://www.linkedin.com/in/vikash-prasad-706973250"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
          >
            <FiLinkedin />
          </a>
          <a
            href="https://github.com/vikashlp"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
          >
            <FiGithub />
          </a>
          <a className="back-to-top" href="#home">
            Back to top <FiArrowUp aria-hidden="true" />
          </a>
        </div>
        <span>© {new Date().getFullYear()} Vikash Prasad</span>
      </div>
      <a className="footer-mobile-top" href="#home">
        Back to top <FiArrowUpRight aria-hidden="true" />
      </a>
    </footer>
  );
}

export default Footer;
