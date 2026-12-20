import { longDate, type Post } from '@/lib/posts';

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <ul className="posts">
      {posts.map((p) => (
        <li key={p.slug}>
          <a href={`/${p.section}/${p.slug}`}>
            <time dateTime={p.date}>{longDate(p.date)}</time>
            <div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  );
}
