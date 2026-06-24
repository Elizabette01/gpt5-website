import Group from '../../assets/Group.png';
import ai    from '../../assets/ai.png';
import './header.css';

const Header = () => (
  <div className="gpt5__header section__padding" id="home">
    <div className="gpt5__header-content">
      <h1 className="gradient__text">
        Let&apos;s build something amazing with GPT-5 OpenAI
      </h1>
      <p>
        GPT-5 represents a quantum leap in artificial intelligence — more capable, more nuanced, and more aligned than anything before it. Whether you&apos;re building products, solving hard problems, or exploring the frontiers of human creativity, GPT-5 is your most powerful collaborator yet.
      </p>

      <div className="gpt5__header-content__input">
        <input type="email" placeholder="Your Email Address" />
        <button type="button">Get Started</button>
      </div>

      <div className="gpt5__header-content__people">
        <img src={Group} alt="People using GPT-5" />
        <p>10,000+ people requested access in the last 24 hours</p>
      </div>
    </div>

    <div className="gpt5__header-image">
      <img src={ai} alt="GPT-5 AI illustration" />
    </div>
  </div>
);

export { Header };
