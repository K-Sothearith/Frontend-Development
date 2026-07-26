export default function Log({ logs }) {
  return (
    <section id="log" className="container">
      <h2>Battle Log</h2>
      <ul>
        {logs.map((log, index) => {
          const characterClass = log.isPlayer ? "log--player" : "log--monster";
          const moveClass = log.isDamage ? "log--damage" : "log--heal";
          const character = log.isPlayer ? "Player" : "Monster";
          const move = log.isDamage ? "attacked for " : "heals for ";

          return (
            <li key={index}>
              <span className={characterClass}>{character}</span>
              <span>
                {" "}
                {move}
                <span className={moveClass}>{log.value}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
