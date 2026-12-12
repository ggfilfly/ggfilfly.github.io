# My website with engineering portfolio!
This website provides the admissions committee with a brief overview of my background and my Arduino/ESP32 engineering projects.
https://ggfilfly.github.io/
## Tech stack 

* **HTML5** — semantic page structure
* **CSS3** — custom CSS Grid, Flexbox alignment, and hover animations
* **Bootstrap 5.3** — responsive navigation bar and base UI components
* **GitHub Pages** — static hosting and continuous deployment
* **JavaScript (ES6)** — scripts (dark/light mode)

## Roadmap

- [x] Build initial responsive card grid and deploy to GitHub Pages
- [ ] Add Hero section and Methodology overview
- [ ] Upload real hardware photos in custom enclosures and link source repositories

## Daily Progress
### Day 1 (Dec 6, 2026) — Initial Layout, CSS Grid & Deployment
* **What I built:** I connected Bootstrap to my `index.html` file and completed navigation bar/cards on my website
*  **Mistakes & bugs I ran into:** I mixed up curly braces and parentheses in `minmax()` in css file. I also forgot about `';'` after `flex-direction: column`.
*  **What I learned:** I studied a small part of working with CSS Grid and refreshed my memory about FlexBox and semantic HTML.

### Day 2 (Dec 11, 2026) — Switch button (dark/light themes)
* **What I built:** To be honest, this JS script was written with AI guidance because I am a beginner in this language. My work was in compilation of conditions `(if, else)` and declaring of constants `(const saved, const themeBtn, const htmlEl)`. I also made a button to the navigation bar.
*  **Mistakes & bugs I ran into:** My main mistake was wrong compilation of conditions, I forgot about `';'` and about that all condition is compiling parentheses. For instance, `"if (current === 'light') {'condition'}"` instead of `"if current === ('light')"`.
*  **What I learned:** I tried to understand the logic of this script. I learned compiling of conditions in JS (conditions in JS are similar to conditions in C++)

### Day 3 (Dec 12, 2026) — Addition information of Scientific Calculator and 4WD Bluetooth Rover
* **What I built:** I added CSS rule for `.project-img` and added information about two completed devices (AI baseline, my code is coming soon)
*  **Mistakes & bugs I ran into:** I used spaces in image filenames (`finished calculator.jpg`), which worked in Live Server but broke on GitHub Pages until I URL-encoded them with `%20`; I also initially tried adding images via `Create new file` instead of `Upload files`, and got confused by browser caching before doing a hard refresh (`Ctrl + Shift + R`).
*  **What I learned:** Never use spaces in web asset filenames, use `object-fit: cover` to keep cards aligned regardless of photo aspect ratios, and always verify GitHub Pages deployments with a hard cache refresh.

