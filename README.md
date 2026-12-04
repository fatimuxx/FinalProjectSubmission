## GEN AI Disclosure
I used generative AI as part of this project. I have listed the tool, the parts of the
project affected, how I used it, and how I tested and revised the work myself.

## 1. What generative AI tool or tools did you use?
The tools that I used for this project was GitHub Copilot.
## 2. What did you use AI for?
What I used GitHub Copilot for was to explain certain parts of my code that was failing and why it was failing so I could fix it.
## 3. Which specific parts of the project were affected?
A particular part that was affected was the "Add Favorites" button, initially it was just going to be one button without any particular styling until it was suggested.
## 4. How much of the final HTML, CSS, or JavaScript was influenced by AI?
I would say around 20% of the project was influence by AI especially since GitHub Copilot likes to butt in before I even start to code.
## 5. How did you test and verify the code?
I tested and verified my code first by validating it, I used the HTML,CSS JS Validator I found online to make sure the code was good. Little by little I also tested if my work was showing up in an external browser every time I saved the code and make a commit.
## 6. What did you change, revise, or write yourself after receiving AI help?
As previously stated, the copilot on my VScode likes to butt in and a lot of the time I had to change its suggestion because it was not aligned with what I saw on the codepens or textbook, so I had to make sure it was code I understood.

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


### December 3, 2026
* Corrected the jQuery version and the path to `script.js`.
* Fixed the slideshow function name, menu item template, missing JSON comma, and AJAX path to `menu.json`.
* Removed an extra dollar sign from menu prices.
* Corrected the favorites loading and display logic, including error handling and the empty-list message.
