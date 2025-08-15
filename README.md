# 🧁 Estienne Bakery - Luxury Pastry Shop Website

A fully animated, elegant, and responsive website for a luxury bakery and pastry shop, built with modern web technologies and smooth animations.

## ✨ Features

### 🎨 Design & User Experience
- **High-end aesthetic** inspired by luxury bakery websites
- **Smooth transitions** and subtle motion throughout
- **Boutique layout** with elegant typography
- **Responsive design** optimized for all devices
- **Dark/light theme toggle** for user preference

### 🚀 Animations & Interactions
- **Hero slideshow** with autoplay and manual controls
- **Scroll-triggered animations** using Framer Motion
- **Product card hover effects** with smooth transitions
- **Testimonials slider** with auto-scroll functionality
- **Gallery lightbox** with keyboard navigation
- **Floating WhatsApp button** with pulse animation

### 📱 Sections & Components
1. **Animated Hero Section** - Full-screen slideshow with bakery images
2. **Menu/Products Section** - Filterable grid with WhatsApp order integration
3. **About Section** - Story, location, and hours with image gallery
4. **Testimonials Section** - Customer reviews with animated slider
5. **Gallery Section** - Instagram-style photo grid with lightbox
6. **Contact Section** - Contact info with embedded Google Maps
7. **Sticky Header** - Animated navigation with scroll behavior
8. **Footer** - Elegant design with social links and newsletter signup

### 🛒 E-commerce Integration
- **WhatsApp ordering** for each product with pre-filled messages
- **Dynamic product messages** with item names and prices
- **Floating WhatsApp button** for quick customer contact
- **Custom order requests** through WhatsApp integration

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom color palette
- **Animations**: Framer Motion for all transitions and effects
- **Typography**: Google Fonts (Playfair Display, Pacifico, Inter)
- **Icons**: React Icons (Feather Icons + Font Awesome)
- **Images**: Unsplash API for high-quality placeholder images
- **TypeScript**: Full type safety throughout the application

## 🎨 Color Palette

```css
/* Cream Tones */
cream-50: #fffef7
cream-100: #fefceb
cream-200: #fcf6d1

/* Brown Tones */
brown-600: #a56b59
brown-700: #89574c
brown-800: #704943

/* Sage Accents */
sage-500: #7a8d5f
sage-600: #5f714a
```

## 📁 Project Structure

```
pastry_website/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles and animations
│   │   ├── layout.tsx       # Root layout component
│   │   └── page.tsx         # Main home page
│   ├── components/
│   │   ├── Header.tsx       # Sticky navigation header
│   │   ├── HeroSection.tsx  # Animated hero slideshow
│   │   ├── MenuSection.tsx  # Products grid with filtering
│   │   ├── ProductCard.tsx  # Individual product component
│   │   ├── AboutSection.tsx # About section with story
│   │   ├── TestimonialsSection.tsx # Customer reviews slider
│   │   ├── GallerySection.tsx # Photo gallery with lightbox
│   │   ├── ContactSection.tsx # Contact info and map
│   │   ├── Footer.tsx       # Site footer
│   │   └── WhatsAppFloat.tsx # Floating WhatsApp button
│   └── data/
│       ├── products.json    # Menu items and product data
│       ├── testimonials.json # Customer reviews
│       └── bakery.json      # Business information
├── public/                  # Static assets
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── next.config.js         # Next.js configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone or download the project**
```bash
# If using git
git clone <repository-url>
cd pastry_website

# Or extract the zip file and navigate to the directory
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000) to see the website.

### Build for Production

```bash
npm run build
npm start
```

## 📱 WhatsApp Integration

The website includes comprehensive WhatsApp integration for customer orders:

### Features:
- **Product-specific messages** with item names and prices
- **Floating WhatsApp button** for general inquiries  
- **Custom order requests** for special occasions
- **Contact form integration** for various inquiry types

### Setup:
1. Replace the phone number in `src/data/bakery.json`:
```json
{
  "contact": {
    "whatsapp": "YOUR_WHATSAPP_NUMBER"
  }
}
```

2. Customize message templates in components as needed.

## 🎯 Customization

### Business Information
Update your bakery's details in `src/data/bakery.json`:
- Business name and tagline
- Contact information
- Opening hours
- Social media links
- Hero slideshow images

### Products & Menu
Modify `src/data/products.json` to add your items:
- Product names and descriptions
- Pricing information  
- Product categories
- High-quality product images

### Styling & Branding
Customize the look in `tailwind.config.js`:
- Color palette
- Typography choices
- Animation timings
- Spacing and layout

### Images
Replace placeholder images with your own:
- Use high-quality photos (1920x1080 for hero, 500x500 for products)
- Optimize images for web performance
- Update image URLs in data files

## 🎨 Animation Details

### Framer Motion Animations:
- **Page load animations** with staggered reveals
- **Scroll-triggered animations** using `whileInView`
- **Hover effects** on interactive elements
- **Loading states** and transitions between sections
- **Mobile-optimized gestures** for touch devices

### Custom CSS Animations:
- **Floating animations** for call-to-action elements
- **Smooth scrolling** between sections
- **Custom scrollbar** styling
- **Hover transformations** for product cards

## 📱 Responsive Design

The website is fully responsive with:
- **Mobile-first approach** using Tailwind breakpoints
- **Touch-friendly interactions** for mobile devices
- **Optimized layouts** for tablet and desktop
- **Flexible grid systems** that adapt to screen size
- **Readable typography** at all viewport sizes

## 🔧 Performance Optimizations

- **Next.js Image optimization** with lazy loading
- **Code splitting** for optimal bundle sizes
- **Framer Motion lazy loading** for animation components
- **Optimized fonts** with Google Fonts display swap
- **Compressed images** and proper sizing

## 📞 Support & Contact

For customization help or technical support:
- Review the component documentation in each file
- Check Tailwind CSS and Framer Motion official docs
- Modify the contact information to match your business

## 📝 License

This project is created for educational and commercial use. Feel free to customize it for your bakery or pastry shop business.

---

**Built with ❤️ for artisan bakers and pastry enthusiasts**