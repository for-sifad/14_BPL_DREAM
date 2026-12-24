# BPL Dream - Cricket Team Selector

**BPL Dream** is a web application for selecting your dream cricket team from Bangladesh Premier League players. Built with React, Vite, and TailwindCSS, this app lets you browse available players, manage your selection using virtual coins, and build the ultimate cricket squad.

## Live Demo

Check out the live demo: [https://our-bpl-dream-players.netlify.app/](https://our-bpl-dream-players.netlify.app/)

## Project Overview

BPL Dream allows cricket fans to assemble their ultimate dream team by selecting players from various nations. Users start with a generous amount of virtual coins and can purchase players, each with different prices and statistics. The app features a responsive design, interactive UI, and real-time coin balance updates.

## Features

- **Browse Available Players**: View a list of cricket players with details including name, country, type, rating, batting/bowling style, and price
- **Player Selection**: Select players for your dream team using available coins
- **Coin Management**: Start with 10,000,000 coins; coin balance updates in real-time as players are selected/deselected
- **Remove Players**: Delete players from your selected team to recover their coin value
- **Responsive Design**: Works on both mobile and desktop devices
- **Interactive UI**: Smooth transitions, hover effects, and toast notifications for user feedback
- **Player Statistics**: Display of rating, batting style, and bowling style for each player

## Tech Stack

- **React** - JavaScript library for building user interfaces
- **Vite** - Next generation frontend tooling
- **TailwindCSS** - Utility-first CSS framework
- **DaisyUI** - Pre-built UI components for TailwindCSS
- **React Icons** - Popular icons library for React
- **Axios** - API client for fetching player data
- **React Toastify** - Toast notifications

## Getting Started

### Prerequisites

- Node.js (version 18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/for-sifad/14_BPL_DREAM.git
   cd 14_BPL_DREAM
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run lint` - Run ESLint for code quality
- `npm run preview` - Preview the production build

## Project Structure

```
14_BPL_DREAM/
├── public/           # Static assets and data.json
├── src/
│   ├── assets/       # Images (banner-main.png, bg-shadow.png, logo.png, etc.)
│   ├── components/
│   │   ├── Banner/       # Hero section component
│   │   ├── Navbar/       # Navigation bar with coin display
│   │   └── Players/      # Player selection management
│   │       ├── PlayerCard.jsx    # Individual player card
│   │       ├── Players.jsx       # Main players management component
│   │       └── SelectedPlayerCard.jsx # Selected players display
│   ├── App.jsx           # Main application component
│   ├── main.jsx          # Entry point
│   └── index.html        # HTML template
├── index.html            # Root HTML file
├── vite.config.js        # Vite configuration
├── package.json          # Project dependencies and scripts
└── README.md           # This file
```

## How It Works

1. **Data Loading**: The app fetches player data from `public/data.json` using Axios
2. **Coin System**: Users start with 10,000,000 coins
3. **Selection Process**:
   - Browse available players in the grid view
   - Click "Choose Player" on any PlayerCard
   - If you have enough coins, the player is added to your selected team
   - Coin balance deducts the player's price
4. **Management**:
   - View selected players in the "Selected" tab
   - Remove players using the delete (trash) button
   - Returned coins are added back to your balance
5. **Reset**: You can always start over by deselecting players

## UI Components

### Navbar
- Displays logo and coin balance
- Desktop: Horizontal navigation links (Home, Fixture, Teams, Schedules)
- Mobile: Hamburger menu with same navigation links
- Right side: Coin balance button

### Banner
- Hero section with tagline "Assemble Your Ultimate Dream 11 Cricket Team"
- "Claim Free Credit" call-to-action button
- Background imagery with cricket theme

### PlayerCard
- Displays player image, name, country, type
- Shows rating with star icons
- Displays batting and bowling style
- Price display and "Choose Player" / "Selected" button
- Hover effects and shadow transitions

### SelectedPlayerCard
- Shows player image and name
- Delete button to remove player and recover coins
- Compact layout for displaying multiple selected players

## Live Demo Features

The live demo at [https://our-bpl-dream-players.netlify.app/](https://our-bpl-dream-players.netlify.app/) showcases:
- Player selection and deselection
- Real-time coin balance updates
- Responsive design across device sizes
- Interactive player cards with smooth animations
- Toast notifications for successful operations

## Build & Deployment

### Production Build

```bash
npm run build
```

This creates a `dist` folder with optimized production files.

### Deployment

The project can be deployed to any static hosting service. The live demo is hosted on Netlify. To deploy:

1. Build the project: `npm run build`
2. Upload the `dist` folder contents to your hosting provider
3. Or connect your GitHub repository to Netlify/Vercel for automatic deployments

## Customization

- **Add More Players**: Add more player objects to `public/data.json`
- **Change Coin Start Amount**: Modify the `useState(10000000)` in `src/App.jsx`
- **Customize UI**: Modify TailwindCSS classes in the respective component files
- **Add New Features**: The clean component structure makes it easy to extend functionality

## License

This project is private and intended for educational/demo purposes.
