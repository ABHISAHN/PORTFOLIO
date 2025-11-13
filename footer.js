class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: linear-gradient(to right, var(--dark), #0f172a);
          color: white;
          padding: 3rem 1rem;
          text-align: center;
        }
.container {
          max-width: 1200px;
          margin: 0 auto;
        }
        .contact-info {
          margin-bottom: 2rem;
        }
        .contact-info p {
          margin: 0.5rem 0;
        }
        .social-links {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-top: 1rem;
        }
        .social-links a {
          color: white;
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255,255,255,0.1);
          transition: background 0.3s;
        }
        .social-links a:hover {
          background: rgba(255,255,255,0.2);
        }
        .copyright {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 0.875rem;
          color: #94a3b8;
        }
      </style>
      <footer id="contact">
        <div class="container">
          <div class="contact-info">
            <h3 class="text-xl font-bold mb-4">Get In Touch</h3>
            <p><i data-feather="mail" class="mr-2"></i> abhaysahni2000@gmail.com</p>
            <p><i data-feather="phone" class="mr-2"></i> (236) 867-6776</p>
            <p><i data-feather="linkedin" class="mr-2"></i> linkedin.com/in/abhay-sahni</p>
          </div>
          <div class="social-links">
            <a href="#"><i data-feather="github"></i></a>
            <a href="#"><i data-feather="twitter"></i></a>
            <a href="#"><i data-feather="linkedin"></i></a>
          </div>
          <div class="copyright">
            &copy; ${new Date().getFullYear()} Abhay Sahni - All rights reserved
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);