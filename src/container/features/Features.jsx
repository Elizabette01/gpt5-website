import { Feature } from '../../components';
import './features.css';

const featuresData = [
  {
    title: 'Multimodal Reasoning',
    text: 'GPT-5 processes text, images, and structured data simultaneously — enabling richer understanding and more accurate outputs across complex, real-world tasks.',
  },
  {
    title: 'Long-Context Memory',
    text: 'With an expanded context window, GPT-5 can hold and reason over entire codebases, legal documents, or research papers in a single conversation.',
  },
  {
    title: 'Safety & Alignment',
    text: 'Built on reinforcement learning from human feedback and Constitutional AI principles, GPT-5 is the most aligned model OpenAI has ever released.',
  },
  {
    title: 'Real-Time Knowledge',
    text: 'GPT-5 connects to live data sources, enabling it to answer questions about current events, market data, and breaking research without hallucination.',
  },
];

const Features = () => (
  <div className="gpt5__features section__padding" id="features">
    <div className="gpt5__features-header">
      <h2 className="gradient__text">
        The Future is Now and You Just Need To Realize It. Step into the Future Today &amp; Make it Happen.
      </h2>
      <p>Request Early Access to Get Started</p>
    </div>

    <div className="gpt5__features-container">
      {featuresData.map((feature, index) => (
        <Feature title={feature.title} text={feature.text} key={feature.title + index} />
      ))}
    </div>
  </div>
);

export { Features };
