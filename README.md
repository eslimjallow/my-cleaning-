# 🧹 Eslim Cleaning Services - Website

Professional and modern website for Eslim Cleaning Services, a cleaning company based in Serekunda, Gambia.

## 📋 Description

This project is a static, responsive, high-quality website developed with HTML5, CSS3, and vanilla JavaScript. It's designed to showcase Eslim Cleaning Services' professional cleaning services in an attractive and professional manner.

## ✨ Features

- **Responsive Design**: Perfectly adapts to mobile devices, tablets, and desktop
- **Smooth Navigation**: Smooth scrolling between sections
- **Contact Form**: Functional form for requesting quotes
- **Animations**: Subtle visual effects on scroll
- **SEO Optimized**: Meta tags and semantic structure
- **Accessible**: Meets web accessibility standards
- **Performance**: Fast and optimized loading

## 📁 Project Structure

```
Eslim cleaning/
│
├── index.html          # Main page with all sections
├── styles.css          # CSS styles with modern and responsive design
├── script.js           # JavaScript for interactivity
├── README.md           # This file - project documentation
└── .tareas.md          # Task log
```

## 🚀 Usage

### Installation

No dependencies or installation required. This is a static website that can be run directly by opening `index.html` in any modern web browser.

### Customization

#### 1. Contact Information

**Update in `index.html`:**

- **Phone**: Search for `+220XXXXXXXX` and replace it with your real number
- **Email**: Search for `contacto@eslimcleaning.com` and replace it with your real email
- **Location**: Verify that "Serekunda" is correct

```html
<!-- Example update: -->
<a href="tel:+220XXXXXXXX">+220 XXX XXX XXX</a>
<!-- Change to: -->
<a href="tel:+220123456789">+220 123 456 789</a>
```

#### 2. Colors and Styles

**Edit in `styles.css`:**

Main colors are defined as CSS variables in `:root`:

```css
:root {
    --primary-color: #2c5f8d;      /* Main color (dark blue) */
    --secondary-color: #4a90a4;    /* Secondary color (medium blue) */
    --accent-color: #7fb3d3;       /* Accent color (light blue) */
}
```

#### 3. Contact Form

**Configure submission in `script.js`:**

Currently the form shows an alert. To connect it to a backend or email service:

1. **Option 1 - Own backend:**
   ```javascript
   fetch('/api/contact', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(formData)
   })
   ```

2. **Option 2 - Third-party service:**
   - EmailJS
   - Formspree
   - Netlify Forms

## 📱 Website Sections

1. **Hero/Home**: Main presentation with call-to-action buttons
2. **Featured Services**: Three main services with icons
3. **Full Services**: List of all services offered
4. **About Us**: Company information and values
5. **Testimonials**: Reviews from satisfied customers
6. **Pricing**: Quote information
7. **FAQ**: Frequently asked questions
8. **Service Area**: Geographic coverage area
9. **Contact**: Form and contact information

## 🛠 Technologies Used

- **HTML5**: Semantic and accessible structure
- **CSS3**: 
  - Flexbox and Grid for layouts
  - CSS variables for consistency
  - Media queries for responsiveness
  - Animations and transitions
- **JavaScript (Vanilla)**:
  - Mobile navigation
  - Smooth scroll
  - Form validation
  - Scroll animations
- **Google Fonts**: Poppins font for modern typography

## 🌐 Browser Compatibility

- Chrome (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Edge (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Suggested Next Steps

1. **Connect Form**: Implement backend or service to process forms
2. **Google Analytics**: Add visitor tracking
3. **Advanced SEO**: Schema.org markup for better indexing
4. **Image Gallery**: Add photos of completed work
5. **Blog/Tips**: Section with cleaning tips
6. **Interactive Map**: Display service area on a map

## 📞 Support

For questions or support regarding the code, consult online documentation or contact the developer.

## 📄 License

This project is property of Eslim Cleaning Services.

---

**Built with ❤️ for Eslim Cleaning Services in Serekunda**
