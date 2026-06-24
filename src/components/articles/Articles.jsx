import './articles.css';

const Articles = ({ image, date, title }) => (
  <div className="gpt5__articles">
    <div className="gpt5__articles-image">
      <img src={image} alt="article cover" />
    </div>
    <div className="gpt5__articles-content">
      <div className="gpt5__articles-content-header">
        <p>{date}</p>
        <h3>{title}</h3>
      </div>
      <button type="button">Read Full Article</button>
    </div>
  </div>
);

export { Articles };
