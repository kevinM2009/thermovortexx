class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }
        
        .navbar {
          background-color: rgba(17, 24, 39, 0.95);
          backdrop-filter: blur(10px);
          padding: 1rem 0;
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid #374151;
          transition: all 0.3s ease;
        }
        
        .navbar.scrolled {
          padding: 0.5rem 0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        
        .nav-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 1rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo {
          display: flex;
          align-items: center;
          font-weight: 700;
          font-size: 1.5rem;
          color: #10b981;
          text-decoration: none;
        }
        
        .logo-icon {
          margin-right: 0.5rem;
          color: #0ea5e9;
        }
        
        .nav-links {
          display: flex;
          list-style: none;
        }
        
        .nav-links li {
          margin-left: 2rem;
        }
        
        .nav-links a {
          color: #d1d5db;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.3s ease;
          display: flex;
          align-items: center;
        }
        
        .nav-links a:hover {
          color: #10b981;
        }
        
        .nav-links a.active {
          color: #10b981;
        }
        
        .nav-links i {
          margin-right: 0.5rem;
          width: 18px;
          text-align: center;
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #d1d5db;
          font-size: 1.5rem;
          cursor: pointer;
        }
        
        @media (max-width: 768px) {
          .nav-links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background-color: rgba(17, 24, 39, 0.95);
            flex-direction: column;
            padding: 1rem;
            border-bottom: 1px solid #374151;
          }
          
          .nav-links.active {
            display: flex;
          }
          
          .nav-links li {
            margin: 0.5rem 0;
          }
          
          .mobile-menu-btn {
            display: block;
          }
        }
      </style>
      
      <nav class="navbar">
        <div class="nav-container">
          <a href="index.html" class="logo">
            <i data-feather="activity" class="logo-icon"></i>
            <span>Magnetic Mix Master</span>
          </a>
          
          <button class="mobile-menu-btn" id="mobileMenuBtn">
            <i data-feather="menu"></i>
          </button>
          
          <ul class="nav-links" id="navLinks">
            <li><a href="index.html"><i data-feather="home"></i> Home</a></li>
            <li><a href="about.html"><i data-feather="users"></i> About Us</a></li>
            <li><a href="project.html"><i data-feather="cpu"></i> Project</a></li>
            <li><a href="contact.html"><i data-feather="mail"></i> Contact</a></li>
          </ul>
        </div>
      </nav>
    `;
    
    // Add interactivity after rendering
    setTimeout(() => {
      const mobileMenuBtn = this.shadowRoot.getElementById('mobileMenuBtn');
      const navLinks = this.shadowRoot.getElementById('navLinks');
      
      if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
          navLinks.classList.toggle('active');
          const menuIcon = mobileMenuBtn.querySelector('[data-feather]');
          if (navLinks.classList.contains('active')) {
            menuIcon.setAttribute('data-feather', 'x');
          } else {
            menuIcon.setAttribute('data-feather', 'menu');
          }
          feather.replace();
        });
      }
      
      // Set active link based on current page
      const currentPage = window.location.pathname.split('/').pop();
      const links = this.shadowRoot.querySelectorAll('.nav-links a');
      links.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
          link.classList.add('active');
        }
      });
      
      // Initialize Feather icons
      feather.replace();
    }, 0);
  }
}

customElements.define('custom-navbar', CustomNavbar);