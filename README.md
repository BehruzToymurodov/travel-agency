# UzbekTravel - Budget Explorer

A comprehensive travel platform that helps tourists explore Uzbekistan on a budget by listing affordable services (hotels, restaurants, transport, local experiences) across all 12 regions + Tashkent city, while giving small businesses visibility to increase their profits.

## 🌟 Features

### For Travelers

- **Regional Exploration**: Browse services across all 13 regions of Uzbekistan
- **Budget-Friendly Focus**: Find affordable accommodations, dining, transport, and experiences
- **Smart Search**: Filter by region, service type, and budget range
- **Budget Calculator**: Estimate trip costs with detailed breakdowns
- **Practical Information**: Currency, internet, cultural etiquette, safety tips
- **Dark/Light Theme**: Modern UI with theme switching
- **Mobile-First Design**: Responsive design optimized for mobile devices

### For Businesses

- **Free Listings**: Basic business registration at no cost
- **Premium Promotion**: Featured placement and enhanced visibility
- **Customer Reviews**: Build reputation through user feedback
- **Regional Coverage**: Reach tourists in specific regions
- **Multiple Service Types**: Hotels, restaurants, transport, tours

## 🏗️ Technical Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS with custom yellow color palette
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **State Management**: React Context (Theme)
- **Build Tool**: Vite
- **Package Manager**: npm

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd travel-agency
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Header, Footer, Layout components
│   ├── sections/        # Hero, RegionsGrid, ServicesOverview
│   └── ui/             # Reusable UI components (BudgetCalculator)
├── contexts/           # React contexts (ThemeContext)
├── data/              # Static data (regions, services, practical info)
├── pages/             # Page components
│   ├── regions/       # Regional pages
│   ├── categories/    # Service category pages
│   └── ...           # Other pages
├── App.jsx           # Main app component with routing
└── main.jsx         # App entry point
```

## 🎨 Design System

### Colors

- **Primary**: Yellow palette (#eab308 and variants)
- **Uzbek Theme**: Blue (#0066cc), Gold (#ffd700), Green (#009639)
- **Dark Mode**: Full dark theme support

### Components

- **Cards**: Consistent card design with hover effects
- **Buttons**: Primary and secondary button styles
- **Forms**: Styled input fields and selects
- **Navigation**: Responsive header with mobile menu

## 🌍 Regions Covered

1. **Tashkent City** - The vibrant capital
2. **Samarkand Region** - Home to the legendary Registan
3. **Bukhara Region** - Ancient trading center
4. **Khorezm Region (Khiva)** - Museum city
5. **Fergana Region** - Silk production center
6. **Andijan Region** - Birthplace of Babur
7. **Namangan Region** - Industrial center
8. **Kashkadarya Region** - Historic region
9. **Surkhandarya Region** - Buddhist heritage
10. **Jizzakh Region** - Gateway between valleys
11. **Sirdarya Region** - Agricultural heartland
12. **Navoi Region** - Desert region
13. **Karakalpakstan Republic** - Autonomous republic

## 🏨 Service Categories

- **🏨 Stay**: Budget hotels, hostels, guesthouses
- **🍲 Eat**: Affordable restaurants, street food, tea houses
- **🚖 Travel**: Buses, trains, shared taxis, car/bike rentals
- **🎭 Experiences**: Museums, historic sites, guided tours, cultural events

## 📱 Features

### Interactive Budget Calculator

- Estimate costs based on travel style
- Regional price variations
- Detailed cost breakdowns
- Money-saving tips

### Practical Information

- Currency exchange and ATMs
- Mobile internet and SIM cards
- Cultural etiquette and customs
- Safety tips and emergency contacts
- Common scams to avoid

### Business Platform

- Free business registration
- Premium promotion options
- Customer review system
- Regional targeting
- Success stories and testimonials

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Regions

1. Add region data to `src/data/regions.js`
2. Add sample services to `src/data/services.js`
3. The routing will automatically handle the new region

### Customizing Themes

Modify the Tailwind configuration in `tailwind.config.js` to adjust colors and styling.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Uzbekistan tourism data and cultural information
- Tailwind CSS for the design system
- React and Vite communities
- Lucide React for beautiful icons

---

**UzbekTravel - Discover Uzbekistan Affordably** 🇺🇿
# travel-agency
