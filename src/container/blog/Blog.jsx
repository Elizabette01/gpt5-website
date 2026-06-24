import { blog1, blog2, blog3, blog4, blog5 } from './imports';
import { Articles } from '../../components';
import './blog.css';

const blogData = [
  {
    src: blog1,
    date: 'Mar 15, 2025',
    title: 'GPT-5 and OpenAI are redefining the future. Here is how.',
  },
  {
    src: blog2,
    date: 'Apr 2, 2025',
    title: 'How GPT-5\'s multimodal capabilities are transforming industries.',
  },
  {
    src: blog3,
    date: 'Apr 18, 2025',
    title: 'Building enterprise AI solutions with GPT-5 — a practical guide.',
  },
  {
    src: blog4,
    date: 'May 5, 2025',
    title: 'GPT-5 safety research: what alignment means in practice.',
  },
  {
    src: blog5,
    date: 'May 22, 2025',
    title: 'From GPT-3 to GPT-5: the evolution of language models explained.',
  },
];

const Blog = () => (
  <div className="gpt5__blog section__padding" id="blog">
    <div className="gpt5__blog-header">
      <h2 className="gradient__text">
        A lot is happening,<br /> We are blogging about it.
      </h2>
    </div>
    <div className="gpt5__blog-content">
      {blogData.map((item, index) => (
        <Articles
          image={item.src}
          date={item.date}
          title={item.title}
          key={item.title + index}
        />
      ))}
    </div>
  </div>
);

export { Blog };
