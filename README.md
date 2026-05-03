# Serein & Lior - Premium Candle E-Commerce Platform

> **Godly Light. Deep Peace.** — Artisanal candles crafted to heal the soul and brighten your sacred space.

A beautiful, responsive e-commerce platform for premium handmade fragrance candles. Built with vanilla JavaScript, HTML5, and CSS3.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [Technologies](#technologies)
- [Browser Compatibility](#browser-compatibility)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## ✨ Features

### Product Management
- **Dynamic Product Catalog**: 8 premium candle collections with pricing and imagery
- **Fragrance Selection**: 12 curated fragrance options per candle
- **Responsive Grid Layout**: Auto-adapting product display for all screen sizes

### Shopping Cart
- **Add/Remove Items**: Manage your selection with ease
- **Real-time Updates**: Instant cart count and total price calculation
- **Persistent Display**: Smooth sidebar animation for cart viewing
- **Price Formatting**: Professional currency display (R format)

### Checkout
- **Customer Information**: Capture name, email, phone, and delivery address
- **Order Summary**: Clear breakdown of items and total cost
- **Form Validation**: Required fields ensure data integrity

### Design & UX
- **Luxury Aesthetic**: Premium color palette and typography
- **Smooth Animations**: Subtle transitions and hover effects
- **Mobile Responsive**: Perfect display on all devices (480px - 4K)
- **Accessibility**: Semantic HTML and clear navigation

### Safety & Information
- **Safety Guidelines**: Comprehensive candle usage and care instructions
- **Contact Information**: Direct phone and email options
- **WhatsApp Integration**: Quick customer support button

## 📁 Project Structure

```
serein-lior/
├── index.html              # Main HTML file
├── script.js               # Core JavaScript functionality
├── style.css               # Complete styling
├── package.json            # Project metadata and dependencies
├── .gitignore              # Git ignore rules
├── LICENSE                 # MIT License
├── README.md               # This file
└── images/
    ├── tpc1.jpg            # Product 1: Ribbed U-Arch Set
    ├── tpic2.jpeg          # Product 2: Floral Relief Pillar
    ├── tpic3.jpeg          # Product 3: Classic Fluted Tower
    ├── tpic4.jpeg          # Product 4: Petal-Soft Rose Bear
    ├── tpic5.jpeg          # Product 5: Sculpted Floral Bloom
    ├── tpic6.jpeg          # Product 6: Harmonious Pink Collection
    ├── tpic7.jpeg          # Product 7: Spiral Twist Duo
    └── tpic8.jpeg          # Product 8: Baroque Ornate Pillar
```

## 🚀 Installation

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/serein-lior/candles.git
   cd serein-lior
   ```

2. **Install dependencies** (optional for development server)
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```
   This launches Live Server at `http://localhost:8080`

4. **Manual alternative** - Simply open `index.html` in your web browser

### Production Deployment

1. **GitHub Pages**
   - Push to `main` branch
   - Enable GitHub Pages in repository settings
   - Site will be live at `https://username.github.io/candles`

2. **Netlify**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

3. **Other Hosts**
   - Upload all files to your web server
   - Ensure `index.html`, `script.js`, `style.css`, and `images/` are in the same directory
   - No backend setup required

## 💻 Usage

### For Customers

1. **Browse Products**: Scroll through the collection
2. **Select Fragrance**: Choose your preferred scent from the dropdown
3. **Add to Cart**: Click "Add to Selection" button
4. **Review Cart**: Click cart icon to view your selections
5. **Checkout**: Fill in shipping and contact information
6. **Contact**: Use WhatsApp or provided contact methods for order confirmation

### For Developers

#### Key JavaScript Functions

```javascript
displayProducts()          // Render all products to grid
addToCart(productId)       // Add item with selected fragrance
updateCartUI()             // Refresh cart display and totals
removeFromCart(index)      // Delete item from cart
toggleCart(open)           // Show/hide cart sidebar
openCheckout()             // Display checkout modal
closeCheckout()            // Close checkout modal
```

#### Customization

**Change Product Catalog**: Edit the `products` array in `script.js`
```javascript
const products = [
    { id: 1, name: "Product Name", price: 450, image: "images/filename.jpg" },
    // ... more products
];
```

**Add Fragrances**: Modify the `fragrances` array
```javascript
const fragrances = ["Fragrance 1", "Fragrance 2", ...];
```

**Styling**: All CSS variables available at `:root` in `style.css`
```css
--primary-color: #8b6f6f;
--secondary-color: #d4a5a5;
--accent-color: #f5e6d3;
```

## 🛠 Technologies

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Fonts**: [Google Fonts](https://fonts.google.com/) - Playfair Display, Montserrat
- **Icons**: [Font Awesome 6](https://fontawesome.com/)
- **Responsive**: Mobile-first CSS with media queries
- **Version Control**: Git & GitHub
- **Package Management**: npm

### No External Dependencies Required
The application runs entirely in the browser without requiring:
- Backend servers
- Databases
- API calls
- Build processes

## 🌐 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome | ✅ Latest 2 versions |
| Firefox | ✅ Latest 2 versions |
| Safari | ✅ Latest 2 versions |
| Edge | ✅ Latest 2 versions |
| Mobile browsers | ✅ Full support |

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 480px
- **Tablet**: 481px - 768px
- **Desktop**: 769px - 1200px
- **Large Desktop**: 1201px+

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'Add AmazingFeature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Open a Pull Request

### Code Style
- Use camelCase for JavaScript variables
- Add JSDoc comments for functions
- Keep CSS organized by sections
- Maintain semantic HTML structure

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 📞 Contact & Support

**Serein & Lior**
- 📱 WhatsApp: +27 82 504 5884
- 📞 Phone: +27 61 506 1098
- 📧 Email: info@sereinlior.co.za
- 🌐 Website: [serein-lior.co.za](https://serein-lior.co.za)
- 📍 Location: South Africa

## 🎯 Roadmap

- [ ] Payment gateway integration (PayFast, Stripe)
- [ ] Admin dashboard for product management
- [ ] Customer review system
- [ ] Subscription box feature
- [ ] Loyalty rewards program
- [ ] Multi-language support
- [ ] Backend API with Node.js/Express
- [ ] Database integration (MongoDB/PostgreSQL)

## 🙏 Acknowledgments

- Premium design inspiration from luxury e-commerce platforms
- Community feedback for UX improvements
- Font Awesome for beautiful iconography
- Google Fonts for elegant typography

---

**Made with ❤️ by Serein & Lior**

*"Every candle tells a story. Every flame brings peace. Every moment becomes sacred."*
