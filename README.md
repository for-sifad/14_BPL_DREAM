# BPL Dream - Cricket Team Selector

BPL Dream is a responsive React application for building your ultimate Bangladesh Premier League cricket team. Browse players, check their skills and prices, manage your virtual coin balance, and create a dream XI.

## Live Demo

- **Live Website:** [https://our-bpl-dream-players.netlify.app/](https://our-bpl-dream-players.netlify.app/)
- **GitHub Repository:** [https://github.com/for-sifad/14_BPL_DREAM](https://github.com/for-sifad/14_BPL_DREAM)

## Features

- Browse available cricket players
- View player country, role, rating, batting style, bowling style, and price
- Select players and add them to a dream team
- Remove players and restore their coin cost
- Start with 10,000,000 virtual coins
- Switch between Available and Selected player views
- Responsive desktop, tablet, and mobile layouts
- Toast notifications for player selection actions
- Newsletter subscription card
- Complete responsive footer with logo, information, links, and subscription form

## Recent Updates

- Added a newsletter subscription section above the footer
- Added a dark footer matching the reference design
- Added the footer logo and three sections: About Us, Quick Link, and Subscribe
- Added extra mobile spacing above the subscription area
- Increased footer logo size and footer text size on small devices
- Stacked Available and Selected buttons into one column on mobile
- Removed unnecessary full-screen height from the page header

## Tech Stack

- React
- Vite
- Tailwind CSS
- DaisyUI
- Axios
- React Icons
- React Toastify

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
git clone https://github.com/for-sifad/14_BPL_DREAM.git
cd 14_BPL_DREAM
npm install
```

### Run the Development Server

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run lint     # Run ESLint
npm run preview  # Preview the production build
```

## How It Works

1. Player data is loaded from `public/data.json`.
2. The app starts with 10,000,000 virtual coins.
3. Select a player if enough coins are available.
4. The player price is deducted from the coin balance.
5. Open the Selected tab to view or remove selected players.
6. Removing a player restores the player's coin cost.

## Project Structure

```text
14_BPL_DREAM/
├── public/
│   ├── data.json
│   └── favicon.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Banner/
│   │   ├── Footer/
│   │   ├── Navbar/
│   │   └── Players/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Key Components

### Navbar

Displays the BPL Dream logo, desktop/mobile navigation links, and the current coin balance.

### Banner

Shows the cricket hero image, team-building title, subtitle, and free-credit button.

### Players

Displays player cards, manages the Available/Selected tabs, and tracks selected player state.

### Footer

Contains the newsletter card, footer logo, About Us details, quick links, subscription form, and copyright text.

## Customization

- Add or update player details in `public/data.json`
- Change the starting coin balance in `src/App.jsx`
- Update player UI components inside `src/components/Players/`
- Update newsletter and footer content in `src/components/Footer/Footer.jsx`
- Replace images inside `src/assets/`

## Production Build

```bash
npm run build
```

The optimized production files are generated inside the `dist/` directory.

## License

This project is created for learning and portfolio purposes.
