import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './style.css';

const app = document.querySelector('#app');
app.innerHTML = `<main id="map" aria-label="Mappa satellitare navigabile"></main>
<div class="brand"><span class="star">✦</span><div><strong>SOVIET CENTURY</strong><small>ATLANTE · PROTOTIPO CARTOGRAFICO</small></div></div>
<div class="tools" aria-label="Controlli della mappa"><button id="zoom-in" title="Avvicina" aria-label="Avvicina">＋</button><button id="zoom-out" title="Allontana" aria-label="Allontana">−</button><button id="home" title="Vista generale" aria-label="Vista generale">⌂</button></div>
<div class="status"><span id="level">ZOOM 4</span><span id="coordinates">58.000° N · 92.000° E</span></div>
<div class="note">IMMAGINI SATELLITARI CONTEMPORANEE · NON RICOSTRUZIONE DEL 1900</div>`;
const initial=[58,92];
const map=L.map('map',{center:initial,zoom:4,minZoom:2,maxZoom:19,zoomControl:false,worldCopyJump:true,preferCanvas:true});
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{
  maxZoom:19,tileSize:256,attribution:'Tiles © Esri — Sources: Esri, Maxar, Earthstar Geographics, and the GIS User Community'
}).addTo(map);
function renderPosition(){const c=map.getCenter();document.querySelector('#level').textContent=`ZOOM ${map.getZoom()}`;document.querySelector('#coordinates').textContent=`${Math.abs(c.lat).toFixed(3)}° ${c.lat>=0?'N':'S'} · ${Math.abs(c.lng).toFixed(3)}° ${c.lng>=0?'E':'W'}`;}
map.on('moveend zoomend',renderPosition);
document.querySelector('#zoom-in').onclick=()=>map.zoomIn();
document.querySelector('#zoom-out').onclick=()=>map.zoomOut();
document.querySelector('#home').onclick=()=>map.flyTo(initial,4,{duration:1});
renderPosition();
