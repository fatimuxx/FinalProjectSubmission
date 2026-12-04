"use strict";

//making array for favorites list //
let favorites = [];

//fuction will run once page is loaded//

$(function() {
    startAccordion();
    SlideShowPause();
    loadMenu();
    loadFavorites();


//Menu items won't load until loadMenu() is called on page load//
//when .favorite button is clicked, item will be added to favorites list//

$("#menu-items").on("click", ".favorite-btn", toggleFavorite);
});


//starting the accordion widget//
function startAccordion() {


});
}