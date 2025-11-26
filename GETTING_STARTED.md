# 🚀 Getting Started with PrithviSetu

## 🎉 Your Project is Ready!

Your beautiful, animated, multilingual PrithviSetu homepage has been successfully created!

## 📋 What's Included

### ✨ Features
- ✅ **Navbar** with logo and language selector (English, Hindi, Marathi)
- ✅ **Hero Section** with animated leaves and inspiring quote
- ✅ **Info Cards** showcasing sustainability impact
- ✅ **Footer** with social media links
- ✅ **Framer Motion** animations throughout
- ✅ **Multilingual support** using i18next
- ✅ **Responsive design** for all devices
- ✅ **Green earthy color palette**

### 🗂️ Project Structure

```
setu/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          ✅ Navigation with language selector
│   │   ├── Hero.jsx            ✅ Hero section with animations
│   │   ├── InfoCards.jsx       ✅ Sustainability cards
│   │   └── Footer.jsx          ✅ Footer with social icons
│   ├── i18n.js                 ✅ Translations (EN/HI/MR)
│   ├── App.jsx                 ✅ Main app component
│   ├── main.jsx                ✅ Entry point
│   └── index.css               ✅ Global styles
├── tailwind.config.js          ✅ Custom colors & animations
├── vite.config.js              ✅ Vite configuration
└── package.json                ✅ Dependencies installed
```

## 🎨 Color Palette

```
Earth Dark:  #1B5E20  (Primary dark green)
Earth Green: #2E7D32  (Primary green)
Earth Light: #A5D6A7  (Light accent)
```

## 🌐 Language Support

Switch between languages using the navbar dropdown:
- 🇬🇧 **English** (en)
- 🇮🇳 **Hindi** (hi) - हिंदी
- 🇮🇳 **Marathi** (mr) - मराठी

## 🎬 Animations

All animations are powered by **Framer Motion**:
- Logo fade-in and slide animations
- Text fade-up effects
- Button hover scale effects
- Card entrance animations
- Floating leaves background
- Smooth scroll indicators

## 🚀 How to Run

The development server should already be running! Open your browser to:

**http://localhost:5173**

If not running, use:
```bash
npm run dev
```

## 📱 Responsive Design

The site is fully responsive and works beautifully on:
- 📱 Mobile phones
- 📱 Tablets
- 💻 Laptops
- 🖥️ Desktop screens

## 🎯 Next Steps

1. **Add Your Logo**: Replace the placeholder logo in the navbar
2. **Customize Content**: Edit translations in `src/i18n.js`
3. **Add More Sections**: Create additional components
4. **Connect Social Links**: Update URLs in `Footer.jsx`
5. **Deploy**: Build and deploy to your hosting platform

## 🔨 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 📦 Build for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## 🎨 Customization Tips

### Change Colors
Edit `tailwind.config.js` to modify the color palette:
```js
colors: {
  'earth-dark': '#1B5E20',
  'earth-green': '#2E7D32',
  'earth-light': '#A5D6A7',
}
```

### Add Translations
Edit `src/i18n.js` to add or modify translations:
```js
en: {
  translation: {
    "hero.title": "Your Custom Title",
    // ...
  }
}
```

### Modify Animations
Adjust Framer Motion props in components:
```jsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
>
```

## 🐛 Troubleshooting

### Port Already in Use?
```bash
# Kill the process on port 5173
lsof -ti:5173 | xargs kill -9
npm run dev
```

### Dependencies Issue?
```bash
rm -rf node_modules package-lock.json
npm install
```

## 💡 Tips

- The navbar is sticky and follows scroll
- Click "Get Started" button for smooth scroll
- Hover effects on all interactive elements
- Mobile menu toggles automatically
- All animations respect `prefers-reduced-motion`

## 🤝 Need Help?

Check out the documentation:
- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [i18next](https://www.i18next.com/)

---

## 🌍 About PrithviSetu

**PrithviSetu** = Bridge to Sustainable Earth 🌱

*"Together, we sustain. Together, we thrive."*

Made with 💚 for a greener tomorrow!


