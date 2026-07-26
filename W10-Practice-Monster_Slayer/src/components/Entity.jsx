export default function Entity({ name, life }) {
  return (
    <section className="container">
        <h2>{name}'s Health</h2>
        <div className="healthbar">
            <div style={{ width: `${life}%` }} className="healthbar__value"></div>
        </div>
    </section>
  );
}