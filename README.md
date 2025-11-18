## Breaking Bad Neon dossier

- **Spring Boot static site** serving a single scrolling page inspired by Codédex UI  
- **Front-end stack**: vanilla HTML, CSS (glassmorphism + neon gradients), and JS for scroll progress, smooth navigation, and parallax hero effects  
- **Content focus**: Story overview, character grid, timeline highlights, dossier-style spotlights, plus lab stats

### Prerequisites
- `Java 17+`
- `Maven 3.9+` on your PATH

### Run locally
```bash
mvn spring-boot:run
```
Then open `http://localhost:8080` to browse the page.

### Build a jar
```bash
mvn -DskipTests package
java -jar target/breaking-bad-0.0.1-SNAPSHOT.jar
```

### Project layout
- `src/main/java/com/example/breakingbad/BreakingBadApplication.java` – minimal Spring Boot launcher forwarding `/` to the static bundle  
- `src/main/resources/static/index.html` – hero, sections, interactions hooks  
- `src/main/resources/static/styles.css` – theme variables, responsive layout, reveal animations  
- `src/main/resources/static/scripts.js` – IntersectionObserver reveals, scroll progress, nav highlighting, parallax hero

### Customizing
- Replace image URLs in `index.html` with hosted assets (all images load directly from the web).  
- Tweak theme colors via CSS variables at the top of `styles.css`.  
- Add more sections by duplicating `.panel` blocks; the reveal observer auto-applies animations.

### Notes
- No database or API calls—everything is static and can be hosted on any static-friendly platform.  
- To serve behind another backend, copy the `static` folder into that project’s public assets directory.

