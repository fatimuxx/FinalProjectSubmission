## GEN AI Disclosure



## Development Log

### December 4, 2026
* Added `updateSavedButtons()` to update the favorite buttons' state and label.
* Reviewed how the dynamically generated buttons connect to the menu container.

### December 3, 2026
* Created the coffeehouse page, including navigation, slideshow, menu, brewing guide, favorites, and contact information.
* Added images and CSS for the page, menu cards, buttons, and accordion.
* Added menu data in JSON and JavaScript to load it, along with favorites stored in local storage.
* Implemented slideshow pause and resume and a collapsible brewing guide.


## Debugging Log

### December 4, 2026
* Investigated the menu display. It appeared in the browser used for the check, but the console reported that `updateSavedButtons()` was missing; the function was subsequently added.
* Noted that some browsers block the menu JSON request when the HTML file is opened directly. Serving the folder with a local web server can avoid this.
* **Next steps:** Match `is-Saved` in JavaScript to `is-saved` in CSS, and test the menu and favorites in the intended browser. The favorites list CSS selector also uses `#favoritesList`, while the HTML uses `#favoriteList`.

### December 3, 2026
* Corrected the jQuery version and the path to `script.js`.
* Fixed the slideshow function name, menu item template, missing JSON comma, and AJAX path to `menu.json`.
* Removed an extra dollar sign from menu prices.
* Corrected the favorites loading and display logic, including error handling and the empty-list message.
