export default function Card({ image, name, rating, description }) {
  return (
    <article className="card">
      <img src={image.src} alt={image.alt} />
      <h4>{name}</h4>
      <small>{rating}</small>
      <p>{description}</p>
    </article>
  );
}
