# AI Secret Scanner - Showcase Website

Beautiful, modern landing page showcasing the AI-Powered API Secret Scanner Burp Suite extension.

## 🚀 Features

- **Modern Design**: Beautiful dark theme with gradient accents
- **Responsive**: Fully responsive design works on all devices
- **Animations**: Smooth animations and floating elements
- **Interactive**: Hover effects and transitions
- **Comprehensive**: Showcases all features, metrics, and use cases

## 🛠️ Tech Stack

- **Vite** - Lightning-fast build tool
- **React** - UI library
- **Lucide React** - Beautiful icons
- **CSS3** - Modern styling with animations

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Development

The development server will run on `http://localhost:5173`

```bash
npm run dev
```

## 📁 Project Structure

```
secret-scanner-showcase/
├── src/
│   ├── App.jsx          # Main component with all sections
│   ├── App.css          # All styling
│   ├── index.css        # Global styles
│   └── main.jsx         # Entry point
├── public/              # Static assets
└── package.json         # Dependencies
```

## 🎨 Sections Included

1. **Hero Section** - Eye-catching header with animated floating cards
2. **Metrics** - Key statistics with colored cards
3. **Features** - 6 main features in a grid layout
4. **Secret Types** - All 8+ secret types supported
5. **How It Works** - 4-step pipeline visualization
6. **Code Example** - Syntax-highlighted code snippet
7. **Tech Stack** - Technologies used in the project
8. **Use Cases** - 3 main use cases for the tool
9. **Stats** - Impressive battle-tested results
10. **CTA** - Call-to-action with download buttons
11. **Footer** - Links and branding

## 🎯 Customization

### Colors
Edit CSS variables in `App.css`:

```css
:root {
  --primary: #00d4ff;
  --secondary: #ff6b9d;
  --accent: #ffd93d;
  --success: #00ff88;
}
```

### Content
All content is in `App.jsx` - easily modify:
- Features list
- Secret types
- Metrics
- Tech stack
- Use cases

### Links
Update download/GitHub links in the CTA buttons:

```jsx
<button onClick={() => window.location.href = 'YOUR_LINK'}>
  Download Extension
</button>
```

## 📱 Responsive Breakpoints

- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

### GitHub Pages

```bash
npm run build
# Deploy dist/ folder to gh-pages branch
```

## 📄 License

This showcase website is part of the AI Secret Scanner project.

## 🎉 Credits

Built with ❤️ for Security Professionals

Icons by [Lucide](https://lucide.dev/)
