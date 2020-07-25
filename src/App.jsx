import React, { useState } from 'react';

const VALUES = ['🍎', '🍋', '🍇', '🍒', '🥝', '🍑', '🍍', '🥥'];

function shuffle() {
  const cards = [...VALUES, ...VALUES].map((value, id) => ({ value, id }));
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export default function App() {
  const [deck, setDeck] = useState(shuffle);
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const won = matched.length === VALUES.length;

  function flip(i) {
    if (open.length === 2 || open.includes(i) || matched.includes(deck[i].value)) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;

    setMoves(moves + 1);
    const [a, b] = next.map(index => deck[index].value);
    if (a === b) {
      setMatched([...matched, a]);
      setOpen([]);
    } else {
      setTimeout(() => setOpen([]), 700);
    }
  }

  function restart() {
    setDeck(shuffle());
    setOpen([]);
    setMatched([]);
    setMoves(0);
  }

  return (
    <div className="game">
      <h1>Memory Match</h1>
      <p className="moves">
        Moves: <span id="moves">{moves}</span>
      </p>
      <div className="board" id="board">
        {deck.map((card, i) => {
          const isMatched = matched.includes(card.value);
          const isOpen = isMatched || open.includes(i);
          const classes = ['card', isOpen && 'open', isMatched && 'matched']
            .filter(Boolean)
            .join(' ');
          return (
            <button
              key={card.id}
              className={classes}
              data-value={card.value}
              aria-label={isOpen ? card.value : 'Hidden card ' + (i + 1)}
              onClick={() => flip(i)}
            >
              {isOpen ? card.value : '?'}
            </button>
          );
        })}
      </div>
      {won && <p id="won">All pairs found in {moves} moves.</p>}
      <button className="again" onClick={restart}>
        New game
      </button>
    </div>
  );
}
