# 🍰 Joe's Bakelicious

A beautiful, modern bakery website built with React and vanilla CSS, featuring an elegant pink theme.

## 🎨 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Vanilla CSS**: No CSS frameworks - 100% custom styling using CSS variables
- **Multiple Pages**:
  - Home page with hero section, best sellers, and testimonials
  - Menu page with filterable product categories
  - About page with bakery story and mission
  - Gallery page with filterable image showcase
- **Smooth Animations**: Hover effects, transitions, and micro-animations
- **Modern React**: Built with React Router for seamless navigation

## 🚀 Tech Stack

- **React** (v19) - UI framework
- **React Router** (v7) - Client-side routing
- **Vite** (v7) - Build tool and dev server
- **Lucide React** - Beautiful icon library
- **Framer Motion** - Animation library
- **Vanilla CSS** - Custom styling with CSS variables

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/joesbaking-site.git
cd joesbaking-site
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
joesbaking-site/
├── src/
│   ├── components/
│   │   └── layout/
│   │       └── Layout.jsx    # Navbar and Footer components
│   ├── pages/
│   │   ├── Home.jsx          # Homepage
│   │   ├── Menu.jsx          # Menu page with products
│   │   ├── About.jsx         # About page
│   │   └── Gallery.jsx       # Gallery page
│   ├── App.jsx               # Main app with routing
│   ├── index.css             # Global styles and design system
│   └── main.jsx              # App entry point
├── public/                   # Static assets
├── index.html
└── package.json
```

## 🎨 Design System

The project uses a custom design system with CSS variables:

- **Colors**: Pink bakery theme with accent colors
- **Typography**: Playfair Display for headings, Inter for body text
- **Spacing**: Consistent spacing scale (xs to 4xl)
- **Shadows**: Multiple shadow levels for depth
- **Border Radius**: Rounded corners for modern look

## 🌟 Features in Detail

### Home Page
- Eye-catching hero section with CTA buttons
- "What We Offer" section showcasing product categories
- Best sellers grid with product cards
- "Why Choose Us" feature highlights
- Gallery preview
- Customer testimonials
- WhatsApp integration for orders

### Menu Page
- Category filtering (All, Cakes, Cookies, Pastries, Seasonal)
- Product cards with images, pricing, and ratings
- Favorite button on each product
- Custom order CTA section

### About Page
- Bakery story and mission
- "Meet Joe" section
- Values and quality promises
- "How We Work" process timeline
- WhatsApp CTA

### Gallery Page
- Filterable image grid (Wedding, Birthday, Custom, Cupcakes)
- Hover overlay effects showing titles
- Instagram follow CTA

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Built with ❤️ for Joe's Bakelicious

---

**Note**: This is a demo project. Update contact information, images, and content for your actual business needs.
