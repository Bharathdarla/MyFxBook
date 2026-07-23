# MyFxBook - Professional Trading Journal

A comprehensive trading journal and analytics platform for forex and crypto traders built with Next.js 16, React, and Tailwind CSS.

## Features

### 🎯 Trading Management
- **Add & Track Trades**: Log detailed trade information including entry price, exit price, quantity, direction, and strategy
- **Trade History**: View all historical trades with filtering by status (open/closed)
- **Edit & Delete**: Manage your trade records with full CRUD operations
- **Automatic P&L Calculation**: System automatically calculates profit/loss and percentages

### 📊 Analytics & Reporting
- **Performance Metrics**: Track key metrics like win rate, profit factor, drawdown, and risk/reward ratio
- **Advanced Charts**: Visualize your performance with:
  - Cumulative profit line chart
  - Win/loss pie charts
  - Monthly performance trends
  - Symbol-wise performance
  - Risk/reward scatter plot
- **Detailed Statistics**: Comprehensive breakdown of wins, losses, largest trades, and more

### 💡 Strategy Management
- **Strategy Tracking**: Create and manage multiple trading strategies
- **Per-Strategy Analytics**: View performance metrics for each strategy
- **Color Coding**: Color-code strategies for easy identification
- **Strategy Statistics**: Track number of trades, win rate, and total P&L per strategy

### 📝 Trading Journal
- **Daily Reflections**: Write journal entries about your trading day
- **Mood Tracking**: Log your emotional state (Great, Good, Neutral, Bad, Terrible)
- **Lesson Documentation**: Record key lessons learned from each trading session
- **Searchable History**: Access all past journal entries organized by date

### 📱 Responsive Design
- Mobile-first design that works seamlessly on all devices
- Dark theme optimized for extended trading sessions
- Touch-friendly interface for mobile traders

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **Icons**: Lucide React
- **State Management**: React Context API
- **Data**: Client-side state with local context

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/myfxbook.git
cd myfxbook
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build

```bash
npm run build
npm start
```

## Deployment

### Netlify Deployment

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `.next`
4. Netlify will automatically detect and use the `netlify.toml` configuration
5. Deploy!

### Environment Variables

No external environment variables are required for the basic setup. The app uses client-side state management.

For future enhancements (database, authentication), you can add environment variables in Netlify dashboard.

## Project Structure

```
myfxbook/
├── app/
│   ├── layout.tsx           # Root layout with AppProvider
│   ├── globals.css          # Global styles
│   ├── page.tsx             # Dashboard page
│   ├── trades/
│   │   └── page.tsx         # Trades management page
│   ├── strategies/
│   │   └── page.tsx         # Strategies management page
│   ├── journal/
│   │   └── page.tsx         # Trading journal page
│   └── analytics/
│       └── page.tsx         # Analytics page
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── MetricCard.tsx       # Metric display component
│   ├── RecentTrades.tsx     # Recent trades table
│   └── TradeForm.tsx        # Trade input form
├── lib/
│   ├── types.ts             # TypeScript interfaces
│   ├── utils.ts             # Utility functions
│   └── AppProvider.tsx      # React Context Provider
├── public/                  # Static assets
├── package.json             # Dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.ts       # Tailwind CSS config
├── next.config.ts           # Next.js config
└── netlify.toml             # Netlify deployment config
```

## Features Overview

### Dashboard
- Overview of key trading metrics
- Cumulative profit visualization
- Recent closed trades table
- Quick action buttons
- Win/loss ratio pie chart

### Trades Page
- Full trade management interface
- Filter by status (all/open/closed)
- Edit and delete trades
- Form validation
- Automatic calculations

### Strategies Page
- Create and manage trading strategies
- Color-coded strategy cards
- Per-strategy performance metrics
- Strategy statistics (trades, win rate, P&L)

### Journal Page
- Write and manage journal entries
- Mood tracking with emojis
- Key lessons documentation
- Date-based organization
- Full edit/delete capability

### Analytics Page
- Advanced performance metrics
- Monthly performance charts
- Symbol performance analysis
- Win/loss distribution
- Risk/reward analysis
- Comprehensive metrics summary

## Sample Data

The app comes with sample data to demonstrate functionality. You can:
- Edit or delete existing trades
- Add new trades to build on the sample data
- Create new strategies and journal entries
- All data persists during your session using React Context

## Future Enhancements

Potential features for future versions:
- Database integration (Supabase, Neon, or Firebase)
- User authentication
- Cloud data sync across devices
- Real-time market data integration
- MT5 terminal integration
- AI-powered trade analysis
- Custom alerts and notifications
- Export to PDF/Excel
- Advanced backtesting tools

## License

MIT License - feel free to use this project for personal or commercial purposes

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests

## Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the development team.

---

**Happy Trading! 📈**
