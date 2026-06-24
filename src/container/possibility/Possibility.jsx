import VRLady from '../../assets/Feature-Image.png';
import './possibility.css';

const Possibility = () => (
  <div className="gpt5__possibility section__padding" id="possibility">
    <div className="gpt5__possibility-image">
      <img src={VRLady} alt="Person experiencing immersive AI technology" />
    </div>

    <div className="gpt5__possibility-content">
      <span>Request Early Access to Get Started</span>
      <h2 className="gradient__text">The possibilities are beyond your imagination</h2>
      <p>
        From accelerating scientific discovery to generating cinematic-quality creative work, GPT-5 is redefining what&apos;s possible. The question is no longer what AI can do — it&apos;s what you will build with it.
      </p>
      <span>Request Early Access to Get Started</span>
    </div>
  </div>
);

export { Possibility };
