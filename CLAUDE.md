# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a React application called "Своя Игра" (Custom Game) - a personalized quiz game about a person named Vera. It's a Create React App project with React 18.2.0 that implements a Jeopardy-style quiz game with media support (images, audio, video).

## Development Commands

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests (no test files exist yet)
npm test

# Eject from Create React App (one-way operation)
npm run eject
```

## Architecture

### Core Data Structure

The game uses JSON files for content management:
- `src/data/questions.json`: Contains 4 themes with 5 questions each (100-500 points)
- `src/data/players.json`: Contains 7 predefined players with initial scores

Question structure:
```json
{
  "price": 100,
  "type": "image|text|audio|video",
  "media": "/media/image/whos-vera.jpg",  // Optional: shown with question
  "text": "Question text",
  "answer": "Correct answer",
  "answerMediaType": "video",  // Optional: shown with answer
  "answerMedia": "/media/video/answer.mp4",
  "special": "кот в мешке|аукцион"  // Optional: special question type
}
```

### Component Hierarchy

```
App (state manager)
├── GameBoard (4×5 question grid)
├── PlayerList (players with score controls)
├── QuestionModal (3-step question flow)
└── Scoreboard (player rankings)
```

### State Management

`App.js` manages all game state using React hooks:
- `themes`: Loaded from questions.json
- `players`: Loaded from players.json, scores updated during gameplay
- `usedQuestions`: Array of question keys (format: "themeIndex-questionIndex") tracking answered questions
- `currentQuestion`: Object containing { question, themeIndex, questionIndex } for the currently selected question
- `showScoreboard`: Boolean for scoreboard modal visibility

### Media System

Media files are stored in `public/media/` with subdirectories:
- `image/`: Question and answer images
- `video/`: Question and answer videos

The `QuestionModal.js` component automatically detects media type by file extension and renders appropriate HTML elements (img, audio, video).

### Game Flow

1. **Question Selection**: Users click on price cells in the GameBoard
2. **Question Display**: QuestionModal shows in 3 steps:
   - Step 1: Special notice (if `question.special` exists)
   - Step 2: Question text + media (if any)
   - Step 3: Answer + media (if any) + player selection
3. **Answer Processing**: Player selects correct/incorrect, points are awarded
4. **Score Tracking**: Used questions are marked, scores updated

### Styling

- Uses custom CSS in `src/styles/App.css` with responsive design
- Color scheme: Dark blue gradient background (#0a192f) with teal accents (#64ffda)
- Responsive breakpoints at 1400px, 1200px, and 768px
- CSS Grid for game board layout, Flexbox for player grids

## Content Management

To modify game content:
1. Edit `src/data/questions.json` to add/remove questions or themes
2. Edit `src/data/players.json` to change player names
3. Add media files to `public/media/image/` or `public/media/video/`
4. Reference media files in questions using `/media/[type]/filename.ext`

## Key Implementation Details

- **Special Questions**: "кот в мешке" (cat in the bag) and "аукцион" (auction) have special UI treatment
- **Score Adjustment**: Players can manually adjust scores via +/- buttons
- **Game Reset**: Confirmation dialog resets all scores and used questions
- **Media Detection**: File extension-based media type detection in `renderMedia()` function
- **Responsive Design**: Game board grid adapts column sizes at different breakpoints

## Development Notes

- No test files exist yet - use `npm test` to run Create React App's test runner
- No persistent storage - scores reset on page refresh
- All game logic is in React components, no backend required
- Easy to customize by editing JSON files and adding media