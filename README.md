# ACM Student Chapter — Amrita Vishwa Vidyapeetham

A responsive, multi-page website for the ACM Student Chapter at Amrita Vishwa Vidyapeetham, Amritapuri. The website presents the chapter's Special Interest Groups (SIGs), events, achievements, core team, alumni, faculty, and contact information.

<p align="center">
  <img src="assets/team.jpg" alt="ACM Student Chapter team" width="850">
</p>

## Pages

- **Home** — Chapter introduction, featured program, activities, statistics, highlights, alumni organizations, and FAQs
- **SIGs** — Overview of the chapter's Special Interest Groups
- **Events** — Upcoming and recent chapter events
- **Achievements** — Student and team accomplishments
- **Core** — Current core committee
- **Alumni** — Alumni information and cohort details
- **Faculty** — Faculty coordinators and supporters
- **Contact** — Membership and chapter contact form

## Features

- Responsive desktop and mobile layouts
- Shared navigation, footer, mobile menu, and bottom tab bar
- Light and dark themes with theme preference saved in `localStorage`
- Page and intro transition animations
- Reduced-motion support through `prefers-reduced-motion`
- Interactive event card stack
- Alumni cohort tabs
- Animated statistics counters
- Drag/scroll highlights carousel
- Pointer-following cursor and glass spotlight effects
- Configurable content and links from a single JavaScript file
- Contact form that opens a prefilled Gmail compose window

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- SVG icons

No build tools or JavaScript frameworks are required.

## Project Structure

```text
acm-website_task/
├── assets/
│   ├── faculty/          # Faculty profile images
│   ├── people/           # Team, alumni, and member images
│   ├── acm-blue.png
│   ├── amrita.png
│   ├── cursor.png
│   ├── lockup.png
│   ├── logo.png
│   └── team.jpg
├── css/
│   └── style.css         # Shared styles, layout, themes, and animations
├── js/
│   ├── config.js         # Links, text, navigation, and shared site settings
│   └── main.js           # Shared navigation, interactions, and effects
├── achievements.html
├── admin.html
├── alumni.html
├── contact.html
├── core.html
├── events.html
├── faculty.html
├── index.html
└── sigs.html
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/varun-sai7/acm-website_task.git
cd acm-website_task
```

### 2. Run the website

Because this is a static website, you can open `index.html` directly in a browser.

For a local server, use one of these options:

```bash
# Python 3
python -m http.server 8000
```

```bash
# VS Code
# Install the Live Server extension, then choose "Open with Live Server"
```

Then visit:

```text
http://localhost:8000
```

## Configuration

Most chapter-wide details can be updated in `js/config.js`:

- Logos and images
- Email address and location
- LinkedIn, Instagram, GitHub, and Facebook links
- Featured program
- Footer status and quote
- ACM resource links
- Navigation page names and URLs

Example:

```javascript
const ACM = {
  email: 'support.acm@gmail.com',
  address: 'Amrita Vishwa Vidyapeetham, Amritapuri, Kerala',
  linkedin: '',
  instagram: '',
  github: '',
  facebook: ''
};
```

Leave social media values empty if there is no URL; the placeholders will remain in the interface until they are updated.

## Contact Form

The contact form in `contact.html` does not submit to a backend. It collects the user's name and message, then opens a prefilled Gmail compose window addressed to the email configured in `js/config.js`.

Before deploying publicly, replace the placeholder email and form content with the chapter's real contact details.

## Deployment

This project can be deployed as a static site on:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Any static web hosting service

If deploying with GitHub Pages, enable Pages from the repository settings and select the `main` branch and root directory.

## Browser Support

The website uses modern HTML, CSS, and JavaScript APIs and is intended for current versions of:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Safari

## Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/your-feature-name
```

3. Make and test your changes
4. Commit the changes

```bash
git commit -m "Add your feature"
```

5. Push the branch and open a Pull Request

```bash
git push origin feature/your-feature-name
```

## Project Maintainer

Maintained by [varun-sai7](https://github.com/varun-sai7).

## License

No license has been specified for this repository. All rights are reserved by the repository owner unless a license is added.
