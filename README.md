# Beyonders Gaming 🦸

A fan-made Marvel party game site with Google or email login and online play with friends.

**Play here:** https://ujjawaldubey1827.github.io/marvel/

## Features
- **Login:** Google, or email signup with password reset
- **Guess the superhero:** colour-coded clues, unlockable hints and points
- **Marvel Tic-tac-toe:** name a character matching both categories
- **Play with friend:** Tic-tac-toe online using a 5-digit code
- **Imposter:** 3 to 10 players, on one phone or online
- **Friend list and Leaderboard:** friend codes, hero DPs and rankings
- **Game Guide:** how to play and rules

## Tech stack
HTML, CSS, JavaScript, Firebase Authentication, Cloud Firestore, GitHub Pages

## Project structure
- `index.html`: login and signup
- `home.html`, `play.html`: menus
- `guess.html`, `ttt.html`, `friend.html`: games
- `imposter.html`, `imposter-online.html`: Imposter
- `friends.html`, `leaderboard.html`, `guide.html`: social and help
- `heroes/`, `boxes/`: character photos

## Run your own copy
1. Fork this repo and turn on GitHub Pages.
2. Create a Firebase project with Google and Email/Password sign-in.
3. Create a Firestore database and add security rules.
4. Replace `firebaseConfig` in every file that has it.
5. Add your domain under Authorized domains.

## Note
Non-commercial fan project, not affiliated with Marvel or Disney.
