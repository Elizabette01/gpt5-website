import logo from '../../assets/GPT-5.svg';
import './footer.css';

const Footer = () => (
  <div className="gpt5__footer section__padding">
    <div className="gpt5__footer-heading">
      <h2 className="gradient__text">Do you want to step into the future before everyone else?</h2>
      <button className="gpt5__footer-btn" type="button">Request Early Access</button>
    </div>

    <div className="gpt5__footer-links">
      <div className="gpt5__footer-links_logo">
        <img src={logo} alt="GPT-5 logo" />
        <p>1 Market Street, San Francisco, CA 94105, USA. All Rights Reserved.</p>
      </div>

      <div className="gpt5__footer-links_div">
        <h4>Links</h4>
        <p>About Us</p>
        <p>Social Media</p>
        <p>Careers</p>
        <p>Contact</p>
      </div>

      <div className="gpt5__footer-links_div">
        <h4>Company</h4>
        <p>Terms &amp; Conditions</p>
        <p>Privacy Policy</p>
        <p>Security</p>
      </div>

      <div className="gpt5__footer-links_div">
        <h4>Get in touch</h4>
        <p>1 Market Street, SF, CA</p>
        <p>+1 (415) 000-0000</p>
        <p>hello@openai.com</p>
      </div>
    </div>

    <div className="gpt5__footer-copyright">
      <p>© 2025 GPT-5. All rights reserved.</p>
    </div>
  </div>
);

export { Footer };
