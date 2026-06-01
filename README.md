# Frontend Mentor - Intro component with sign-up form

A sleek, modern, and fully responsive landing page featuring a dynamic sign-up form with real-time client-side validation. Built using clean, semantic HTML5, modern CSS3 (Flexbox, CSS Custom Properties, and responsive scaling), and vanilla JavaScript.

## 📌 About The Project

This project is a recreation of the **Intro component with sign-up form** challenge from [Frontend Mentor](https://www.frontendmentor.io). It was built strictly for educational and learning purposes to practice and master form validation algorithms, complex CSS selector workflows, and fluid responsive layouts.

### 🌟 Key Features:

- **Fully Responsive Design:** Seamlessly transitions between a two-column desktop layout and a stacked mobile view using modern CSS Media Queries.
- **Fluid Typography:** Utilizes CSS `clamp()` functions to dynamically scale headers depending on the user's viewport width.
- **Live Form Validation:** Custom-built vanilla JavaScript engine that checks for empty fields and live format-checks email addresses using Regular Expressions (Regex).
- **Dynamic Error States:** Errors instantly trigger semantic UI changes (red borders, absolute-positioned warning icons, and assistive error messages) powered by smart adjacent sibling selectors (`+` and `~`) in CSS.
- **Successful Submission State:** Handles edge cases to trigger and inject a stylized success notification only when all fields strictly satisfy validation criteria.

## 🛠️ Built With

- **HTML5** – Semantic element structures.
- **CSS3** – Custom properties/variables (`:root`), Flexbox architecture, fluid layouts via `clamp()`, and clean input group positioning.
- **JavaScript (ES6+)** – Event handling (`addEventListener`), form lifecycle control (`e.preventDefault()`), iterative DOM token arrays (`forEach`), and Regex pattern evaluation.
- **Google Fonts** – Integrated the "Poppins" typeface family for premium typography styling.

## 🎓 Credit & Acknowledgements

This project was developed as a hands-on coding exercise based on design requirements from Frontend Mentor. Recreating this layout helped deepen my understanding of:

1. Constructing wrapper layouts (`.input-group`) to isolate absolute elements inside flexible layouts.
2. Form lifecycle control to bypass native browser reloads.
3. Leveraging pure CSS relational selectors to keep JavaScript lightweight and decoupled from direct styling properties.

---

🔗 **Repository Link:** [https://github.com/veon321/Intro-component-with-sign-up-form](https://github.com/veon321/Intro-component-with-sign-up-form)  
🚀 **Live Site URL:** [https://veon321.github.io/Intro-component-with-sign-up-form/](https://veon321.github.io/Intro-component-with-sign-up-form/)
