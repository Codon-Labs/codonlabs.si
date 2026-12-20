import { longDate, topics, type Post } from '@/lib/posts';

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug}>
          <a href={`/research/${p.slug}`}>
            <div className="post-meta">
              <strong>{topics[p.topic].name}</strong>
              <time dateTime={p.date}>{longDate(p.date)}</time>
            </div>
            <div>
              <h2>{p.title}</h2>
              <p>{p.description}</p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
