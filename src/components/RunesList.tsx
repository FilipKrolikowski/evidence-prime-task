import Rune from "./Rune";

const RunesList: React.FC = () => {
  return (
    <div className="runes-list">
      <h3>Runes legend</h3>
      <div className="runes-container">
        {Array.from({ length: 9 }, (_, i) => i + 1).map((runeNumber) => (
          <div key={runeNumber} className="runes-col">
            {[1, 10, 100, 1000].map((multiplayer) => {
              const transformedRuneNumber = runeNumber * multiplayer;
              return (
                <div key={multiplayer}>
                  <Rune runeNumber={runeNumber} multiplayer={multiplayer} />
                  <div className="rune-number">{transformedRuneNumber}</div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RunesList;
