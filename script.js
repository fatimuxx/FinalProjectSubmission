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
    $("#accordion").accordion({
        //to close
        collapsible: true,  
        //panels closed first
        active: false,
        //content height will adjust to fit content
        heightStyle: "content",
        //speed
        animation: 200  
    });

}

//slideshow pause on click//

function SlideShowPause() {
    let $slideshow = $(".cycle-slideshow");

    $slideshow.on("click", function() {
        if ($slideshow.is(".cycle-paused")){
            $slideshow.cycle("resume");

        }else{
            $slideshow.cycle("pause");
        }
    });
}


//loading menu items from json//

function loadMenu() {
    let $menu = $("#menu-items");

    $.ajax({
        url: "menu.json",
        dataType: "json",
    }).done(function(data) {
        let html = "";

        for(let item of data.items){
            html += buildMenuItem(item);
        }
        $menu.html(html);

        //adding button click event for favorites

        updateSavedButtons();
    }).fail(function(jqXHR) {
        //adding error msg
        $menu.html("<p>Sorry, failed to load menu items.</p>");
        console.error("Failed to load menu items:", jqXHR.statusText);
    });
}

//function to build menu item html//
function buildMenuItem(item) {
    return `
    <article class = "menu-item">
    <img src="${item.image}" alt="${item.alt}">
    <h3>${item.name}</h3>
    <p>${item.description}</p>
    <p><strong>${item.price}</strong></p>
    <button type="button" class="favorite-btn" data-name="${item.name}" aria-pressed="false">Add to Favorites</button>
    </article>`;
}


//favorites functionality//
function toggleFavorite(e){
    //name will be stored when button is clicked
    let name = $(e.currentTarget).data("name");
    let index = favorites.indexOf(name);

    if(index === -1){
        //not saved yet, add to favorites
        favorites.push(name);
    }else{
        //remove from favorites
        favorites.splice(index, 1);
    }
    
    //saves whole array
    localStorage.setItem("favorites", JSON.stringify(favorites));

    displayFavorites();
    updateSavedButtons();
}

//this will read from the web storage
function loadFavorites() {
    displayFavorites();
}

function displayFavorites() {
  let $list = $("#favoriteList");
  let $message = $("#favoriteMsg");
  let stored = localStorage.getItem("favorites");

  //when user visits for first time it is null//
  favorites = [];
  if (stored) {
    try {
      let parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        favorites = parsed;
      }
    } catch (error) {
      console.error("Failed to load favorites", error);
    }
  }

  //clearing list
  $list.empty();

  if(favorites.length === 0) {
      $message.text("Tap \"Add to Favorites\" to save items here.").show();
  }else{
      $message.hide();
      for(let name of favorites){
          $("<li>").text(name).appendTo($list);
      }
  }
}


//styling matching for favorite buttons and says if its saved //

function updateSavedButtons() {
    $(".favorite-btn").each(function(){
        let $btn = $(this);
        let isSaved = favorites.indexOf($btn.data("name")) !== -1;

        $btn.toggleClass("is-Saved", isSaved);
        $btn.attr("aria-pressed", isSaved);
        $btn.text(isSaved ? "Remove from Favorites" : "Add to Favorites");

    });
}