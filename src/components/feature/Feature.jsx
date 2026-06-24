import './feature.css';

const Feature = ({ title, text }) => (
  <div className="gpt5__features-container__feature">
    <div className="gpt5__features-container__feature-title">
      <div />
      <h3>{title}</h3>
    </div>
    <div className="gpt5__features-container__feature-text">
      {text}
    </div>
  </div>
);

export { Feature };
