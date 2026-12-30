export default function Card({ title, children }) {
  return (
    <article className="card">
      {title && <h2>{title}</h2>}
      <div className="card-body">{children}</div>
    </article>
  );
}