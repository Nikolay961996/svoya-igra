import React from 'react';

const GameBoard = ({ themes, usedQuestions, onQuestionSelect }) => {
  return (
    <div className="game-board">
      {themes.map((theme, themeIndex) => (
        <div key={themeIndex} className="theme-row">
          <div className="theme-title">{theme.name}</div>
          {theme.questions.map((question, questionIndex) => {
            const key = `${themeIndex}-${questionIndex}`;
            const isUsed = usedQuestions.includes(key);

            return (
              <div
                key={key}
                className={`question-cell ${isUsed ? 'used' : ''}`}
                onClick={!isUsed ? () => onQuestionSelect(question, themeIndex, questionIndex) : undefined}
              >
                {isUsed ? '' : question.price}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default GameBoard;