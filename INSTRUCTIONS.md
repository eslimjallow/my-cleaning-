# 🚀 Quick Instructions - Complete Information

## ⚠️ Information Pending Update

To make your website fully functional, you need to update the following information:

### 1. 📞 Phone Number

**Location**: `index.html`

Search and replace in **2 places**:

**Line ~58:**
```html
<a href="tel:+220XXXXXXXX" class="btn btn-primary">📞 Call Now</a>
```
**Change to:**
```html
<a href="tel:+220123456789" class="btn btn-primary">📞 Call Now</a>
```
*(Replace `+220123456789` with your real number)*

**Line ~240:**
```html
<a href="tel:+220XXXXXXXX">+220 XXX XXX XXX</a>
```
**Change to:**
```html
<a href="tel:+220123456789">+220 123 456 789</a>
```
*(Replace with your number formatted as you prefer to display it)*

Also remove or edit the note:
```html
<p class="contact-note">(Update with your phone number)</p>
```

### 2. 📩 Contact Email

**Location**: `index.html` (Line ~245)

Find:
```html
<a href="mailto:contacto@eslimcleaning.com">contacto@eslimcleaning.com</a>
```
**Change to:**
```html
<a href="mailto:yourname@example.com">yourname@example.com</a>
```
*(Replace `yourname@example.com` with your real email)*

Also remove or edit the note:
```html
<p class="contact-note">(Update with your real email)</p>
```

## ✅ Steps to Update

1. Open the `index.html` file in a text editor
2. Use the "Find and Replace" function (Ctrl+F or Cmd+F)
3. Search for the texts mentioned above
4. Replace them with your real information
5. Save the file
6. Open `index.html` in your browser to verify

## 🎨 Optional Customization

### Change Colors

If you want to change the site colors, edit `styles.css` and search for:

```css
:root {
    --primary-color: #2c5f8d;      /* Change this color */
    --secondary-color: #4a90a4;    /* Change this color */
    --accent-color: #7fb3d3;       /* Change this color */
}
```

Replace the color codes (#2c5f8d, etc.) with your preferred colors.

## 📧 Configure Contact Form

Currently the form shows an alert when submitted. To connect it to a real system:

1. **Simple Option**: Use a service like [Formspree](https://formspree.io/) or [EmailJS](https://www.emailjs.com/)
2. **Advanced Option**: Configure your own backend

See detailed instructions in `README.md` section "Contact Form".

---

Once you update this information, your website will be ready to use! 🎉

