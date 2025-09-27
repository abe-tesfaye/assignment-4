/*
  Name: Abraham Tesfaye
  Date: 09/12/2025
  CSC 372-01

  Assignemt-4, Event Handling - Campus Eats
*/

(function () {
    'use strict';
  
    document.addEventListener('DOMContentLoaded', init);
  
    function init() {
     
      const main = document.querySelector('main');
  
      const favSection = document.createElement('section');
      favSection.id = 'favorites';
  
      const favTitle = document.createElement('h2');
      favTitle.textContent = 'Favorites';
  
      const favList = document.createElement('ul');
      favList.id = 'favorites-list';
  
      const totalP = document.createElement('p');
      totalP.id = 'favorites-total';
      totalP.textContent = 'Total: $0.00';
  
      favSection.appendChild(favTitle);
      favSection.appendChild(favList);
      favSection.appendChild(totalP);
      main.appendChild(favSection);
  
      
      const dishes = document.querySelectorAll('.dish');
      for (let i = 0; i < dishes.length; i++) {
        const dish = dishes[i];
  
        
        const priceTag = document.createElement('span');
        priceTag.classList.add('price-tag');
        priceTag.textContent = '$' + Number(dish.dataset.price).toFixed(2);
  
       
        const btn = document.createElement('button');
        btn.classList.add('add-fav');
        btn.textContent = 'Add to Favorites';
  
       
        const actions = document.createElement('div');
        actions.classList.add('actions');
        actions.appendChild(btn);
        actions.appendChild(priceTag);
  
       
        dish.appendChild(actions);
  
        
        btn.addEventListener('click', onToggleFavorite);
      }
  
      function onToggleFavorite(event) {
        const btn = event.currentTarget;          
        const dish = btn.closest('.dish');        
        const name = dish.dataset.name;           
        const price = Number(dish.dataset.price); 
  
        if (!dish.classList.contains('favorite')) {
         
          dish.classList.add('favorite');
  
         
          const li = document.createElement('li');
          li.classList.add('fav-item');
          li.textContent = name + ' - $' + price.toFixed(2);
  
         
          dish._favNode = li;
  
          const list = document.getElementById('favorites-list');
          list.appendChild(li);
  
          btn.textContent = 'Remove Favorite';
        } else {
         
          dish.classList.remove('favorite');
          if (dish._favNode) {
            dish._favNode.remove();
            dish._favNode = null;
          }
          btn.textContent = 'Add to Favorites';
        }
  
        updateTotal();
      }
  
      function updateTotal() {
        const selected = document.querySelectorAll('.dish.favorite');
        let total = 0;
        for (let i = 0; i < selected.length; i++) {
          total += Number(selected[i].dataset.price);
        }
        const totalP = document.getElementById('favorites-total');
        totalP.textContent = 'Total: $' + total.toFixed(2);
      }
    }
  })();