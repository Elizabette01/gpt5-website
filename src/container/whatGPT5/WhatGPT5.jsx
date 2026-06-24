import { Feature } from '../../components';
import './whatgpt5.css';

const WhatGPT5 = () => (
  <div className="gpt5__whatgpt5 section__margin" id="wgpt5">
    <div className="gpt5__whatgpt5-feature">
      <Feature
        title="What is GPT-5?"
        text="GPT-5 is OpenAI's most advanced large language model — a multimodal, reasoning-first AI that understands text, images, and complex instructions with human-level nuance. Built on years of alignment research, it sets a new benchmark for what AI can do safely and reliably."
      />
    </div>

    <div className="gpt5__whatgpt5-header">
      <h2 className="gradient__text">The possibilities are beyond your imagination</h2>
      <p>Explore The Library</p>
    </div>

    <div className="gpt5__whatgpt5-container">
      <Feature
        title="Intelligent Chatbots"
        text="Build conversational agents that understand context, emotion, and intent — moving far beyond scripted responses to deliver genuinely helpful interactions."
      />
      <Feature
        title="Knowledge Systems"
        text="Power enterprise knowledge bases, documentation search, and internal Q&A tools that surface accurate answers from vast repositories of information."
      />
      <Feature
        title="Adaptive Education"
        text="Create personalised tutoring experiences that adapt to each learner's pace, style, and gaps — making high-quality education accessible to everyone."
      />
    </div>
  </div>
);

export { WhatGPT5 };
