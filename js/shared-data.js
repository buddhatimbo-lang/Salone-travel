// SALONE TRAVEL - destination data, saved trip and menu. Used by the Places and Plan pages.
// Photos are in the images folder.
const DESTINATIONS = [
  { id:'tokeh',   name:'Tokeh Beach',     category:'beach',   price:40, img:'images/tokeh-beach.jpg',   alt:'Sunset over Tokeh Beach with palm trees and beach loungers' },
  { id:'lumley',  name:'Lumley Beach',    category:'beach',   price:30, img:'images/lumley-beach.jpg',   alt:'Aerial view of Lumley Beach and the coastal road' },
  { id:'bureh',   name:'Bureh Beach',     category:'beach',   price:38, img:'images/bureh-beach.jpg',   alt:'Beach tables and a surfboard by the rocks and waves at Bureh Beach' },
  { id:'banana',  name:'Banana Islands',  category:'beach',   price:60, img:'images/banana-islands.jpg',   alt:'Rocky shoreline and golden sand on the Banana Islands' },
  { id:'river2',  name:'River No. 2',     category:'beach',   price:35, img:'images/river-no-2.jpg',   alt:'Visitors under colourful umbrellas on River No. 2 Beach' },
  { id:'sussex',  name:'Sussex Beach',    category:'beach',   price:32, img:'images/sussex-beach.jpg',   alt:'Aerial view of Sussex Beach and the coastline' },
  { id:'tiwai',   name:'Tiwai Island',    category:'nature',  price:55, img:'images/tiwai-island.jpg',  alt:'Rocks and a canoe on the river at Tiwai Island' },
  { id:'outamba', name:'Outamba-Kilimi',  category:'nature',  price:50, img:'images/outamba-kilimi.jpg',  alt:'Main entrance sign of Outamba-Kilimi National Park' },
  { id:'freetown',name:'Freetown Tour',   category:'culture', price:35, img:'images/freetown-tour.jpg', alt:'View of Freetown city and hills from the sea' },
  { id:'bunce',   name:'Bunce Island',    category:'culture', price:45, img:'images/bunce-island.jpg', alt:'Aerial view of Bunce Island and its ruins' }
];

const Trip = {
  key: 'saloneTrip',
  get() { try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch (e) { return []; } },
  save(list) { try { localStorage.setItem(this.key, JSON.stringify(list)); } catch (e) {} },
  has(id) { return this.get().includes(id); },
  toggle(id) { // returns true if added, false if removed
    const list = this.get(), i = list.indexOf(id);
    if (i > -1) list.splice(i, 1); else list.push(id);
    this.save(list);
    return i === -1;
  }
};

function showToast(message) {
  const old = document.querySelector('.toast');
  if (old) old.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.setAttribute('role', 'status');
  t.textContent = message;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.querySelector('.menu-toggle'), nav = document.getElementById('main-nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }
});
