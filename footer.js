class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          margin-top: auto;
        }
        
        .footer {
          background-color: #1f2937;
          color: #d1d5db;
          padding: 4rem 0 2rem;
          border-top: 1px solid #374151;
        }
        
        .footer-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }
        
        .footer-column h3 {
          color: #10b981;
          margin-bottom: 1.5rem;
          font-size: 1.25rem;
        }
        
        .footer-column ul {
          list-style: none;
          padding: 0;
        }
        
        .footer-column ul li {
          margin-bottom: 0.75rem;
        }
        
        .footer-column ul li a {
          color: #9ca3af;
          text-decoration: none;
          transition: color 0.3s ease;
          display: flex;
          align-items: center;
        }
        
        .footer-column ul li a:hover {
          color: #10b981;
        }
        
        .footer-column ul li a i {
          margin-right: 0.5rem;
          width: 16px;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        
        .social-links a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          background-color: #374151;
          border-radius: 50%;
          color: #d1d5db;
          transition: all 0.3s ease;
        }
        
        .social-links a:hover {
          background-color: #10b981;
          transform: translateY(-3px);
        }
        
        .copyright {
          text-align: center;
          padding-top: 2rem;
          border-top: 1px solid #374151;
          color: #9ca3af;
          font-size: 0.875rem;
        }
        
        @media (max-width: 768px) {
          .footer {
            padding: 2rem 0 1rem;
          }
          
          .footer-content {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
      </style>
      
      <footer class="footer">
        <div class="footer-container">
          <div class="footer-content">
            <div class="footer-column">
              <h3>Magnetic Mix Master</h3>
              <p>Innovative magnetic stirrer and heater solution for laboratories, combining precision engineering with sustainable design.</p>
              <div class="social-links">
                <a href="#"><i data-feather="github"></i></a>
                <a href="#"><i data-feather="twitter"></i></a>
                <a href="#"><i data-feather="linkedin"></i></a>
              </div>
            </div>
            
            <div class="footer-column">
              <h3>Quick Links</h3>
              <ul>
                <li><a href="index.html"><i data-feather="home"></i> Home</a></li>
                <li><a href="about.html"><i data-feather="users"></i> About Us</a></li>
                <li><a href="project.html"><i data-feather="cpu"></i> Project Details</a></li>
                <li><a href="contact.html"><i data-feather="mail"></i> Contact</a></li>
              </ul>
            </div>
            
            <div class="footer-column">
              <h3>Resources</h3>
              <ul>
                <li><a href="#"><i data-feather="book"></i> Documentation</a></li>
                <li><a href="#"><i data-feather="download"></i> Downloads</a></li>
                <li><a href="#"><i data-feather="help-circle"></i> Support</a></li>
                <li><a href="#"><i data-feather="file-text"></i> Research Papers</a></li>
              </ul>
            </div>
            
            <div class="footer-column">
              <h3>Contact Info</h3>
              <ul>
                <li><a href="#"><i data-feather="map-pin"></i> University Campus</a></li>
                <li><a href="mailto:info@magneticmixmaster.com"><i data-feather="mail"></i> info@magneticmixmaster.com</a></li>
                <li><a href="tel:+15551234567"><i data-feather="phone"></i> +1 (555) 123-4567</a></li>
              </ul>
            </div>
          </div>
          
          <div class="copyright">
            <p>&copy; 2023 Magnetic Mix Master. All rights reserved. Designed with <i data-feather="heart" style="color:#10b981;"></i> for science.</p>
          </div>
        </div>
      </footer>
    `;
    
    // Initialize Feather icons after a short delay to ensure DOM is ready
    setTimeout(() => {
      feather.replace();
    }, 0);
  }
}

customElements.define('custom-footer', CustomFooter);