import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './style.css';
const cities=[
['Mosca','Mosca','Mosca',55.7558,37.6173,13150000,4],
['San Pietroburgo','Leningrado','San Pietroburgo',59.9343,30.3351,5598000,4],
['Novo-Nikolaevsk','Novosibirsk','Novosibirsk',55.0084,82.9357,1634000,4],
['Ekaterinburg','Sverdlovsk','Ekaterinburg',56.8389,60.6057,1536000,4],
['Kazan','Kazan','Kazan',55.8304,49.0661,1319000,5],
['Nižnij Novgorod','Gor’kij','Nižnij Novgorod',56.3269,44.0059,1205000,5],
['Krasnojarsk','Krasnojarsk','Krasnojarsk',56.0153,92.8932,1205000,5],
['Samara','Kujbyšev','Samara',53.1959,50.1002,1159000,5],
['Omsk','Omsk','Omsk',54.9885,73.3242,1104000,4],
['Caricyn','Stalingrado','Volgograd',48.708,44.5133,1019000,6],
['Rostov sul Don','Rostov sul Don','Rostov sul Don',47.2357,39.7015,1140000,6],
['Perm','Molotov','Perm',58.0105,56.2502,1027000,6]
];
let era=0;
const labels=['1900 · Impero russo','1950 · Unione Sovietica','Oggi · Russia'];
const app=document.querySelector('#app');
app.innerHTML=`<main id="map" aria-label="Mappa satellitare navigabile"></main><header class="brand"><span class="star">✦</span><div><strong>SOVIET CENTURY</strong><small>ATLANTE STRATEGICO · v0.3</small></div></header><div class="period-control"><label for="period">PERIODO</label><select id="period" aria-label="Periodo storico"><option>1900 · Impero russo</option><option>1950 · Unione Sovietica</option><option>Oggi · Russia</option></select><small>Immagini odierne · nessun confine storico</small></div><div class="tools"><button id="zoom-in" aria-label="Avvicina">＋</button><button id="zoom-out" aria-label="Allontana">−</button><button id="home" aria-label="Vista generale">⌂</button></div><div class="status" id="status"></div><div class="note">PERIMETRO ATTUALE · IMMAGINI ODIERNE · NON STORICO</div><div class="modal-backdrop" id="backdrop" hidden><section class="city-panel" role="dialog" aria-modal="true" aria-labelledby="city-title"><button class="close" id="close" aria-label="Chiudi scheda città">×</button><span id="city-era"></span><h1 id="city-title"></h1><div class="rule"></div><div class="metric-label">POPOLAZIONE</div><div class="metric" id="city-pop"></div><p>Dato reale Rosstat al 1° gennaio 2024, arrotondato alle migliaia. <a href="https://eng.rosstat.gov.ru/storage/mediabank/Russia%202024.pdf#page=2" target="_blank" rel="noopener">Fonte ↗</a><br>Il valore NON rappresenta il periodo selezionato.</p></section></div>`;

const initial=[57,65];
const bounds=L.latLngBounds([41,19],[82,180]);
const map=L.map('map',{center:initial,zoom:4,minZoom:4,maxZoom:11,maxBounds:bounds,maxBoundsViscosity:1,zoomControl:false,preferCanvas:true,zoomSnap:1,zoomDelta:1,wheelPxPerZoomLevel:120});
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,noWrap:true,attribution:'Tiles © Esri — Sources: Esri, Maxar, Earthstar Geographics, and the GIS User Community'}).addTo(map);
const markers=cities.map(city=>{const marker=L.marker([city[3],city[4]],{icon:L.divIcon({className:'city-icon',html:'<span class="city-dot"></span><span class="city-name"></span>',iconSize:[1,1]})}).addTo(map);marker.on('click',()=>openCity(city));return {city,marker}});
function render(){const z=map.getZoom(),c=map.getCenter();document.querySelector('#status').textContent='LIVELLO '+(z-3)+' / 8   '+c.lat.toFixed(2)+'° N · '+c.lng.toFixed(2)+'° E';for(const {city,marker} of markers){const el=marker.getElement();if(!el)continue;el.hidden=z<city[6];el.style.pointerEvents=el.hidden?'none':'auto';el.querySelector('.city-name').textContent=city[era];el.setAttribute('aria-label',city[era]);}}
function openCity(city){document.querySelector('#city-era').textContent=labels[era];document.querySelector('#city-title').textContent=city[era];document.querySelector('#city-pop').textContent=new Intl.NumberFormat('it-IT').format(city[5]);document.querySelector('#backdrop').hidden=false;document.querySelector('#close').focus();}
function closeCity(){document.querySelector('#backdrop').hidden=true;}
map.on('zoomend moveend',render);
document.querySelector('#period').onchange=e=>{era=e.target.selectedIndex;document.body.className=['imperial','soviet','modern'][era];closeCity();render()};
document.querySelector('#zoom-in').onclick=()=>map.zoomIn();document.querySelector('#zoom-out').onclick=()=>map.zoomOut();document.querySelector('#home').onclick=()=>map.flyTo(initial,4,{duration:.8});document.querySelector('#close').onclick=closeCity;document.querySelector('#backdrop').onclick=e=>{if(e.target.id==='backdrop')closeCity()};document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCity()});document.body.className='imperial';render();

// Il perimetro è contemporaneo e orientativo; non rappresenta confini del 1900 o dell'URSS.
let russiaGeometry=null;
let lastRussianCenter=map.getCenter();
function insideRing(ring,lon,lat){let inside=false;for(let i=0,j=ring.length-1;i<ring.length;j=i++){const a=ring[i],b=ring[j];if((a[1]>lat)!==(b[1]>lat)&&lon<(b[0]-a[0])*(lat-a[1])/(b[1]-a[1])+a[0])inside=!inside;}return inside;}
function insideRussia(point){if(!russiaGeometry)return true;const polygons=russiaGeometry.type==='Polygon'?[russiaGeometry.coordinates]:russiaGeometry.coordinates;return polygons.some(poly=>insideRing(poly[0],point.lng,point.lat)&&!poly.slice(1).some(hole=>insideRing(hole,point.lng,point.lat)));}
fetch('https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson').then(response=>{if(!response.ok)throw Error('Perimetro non disponibile');return response.json()}).then(data=>{
 const russia=data.features.find(feature=>feature.properties.ADMIN==='Russia');if(!russia)throw Error('Russia non trovata');russiaGeometry=russia.geometry;
 L.geoJSON(data,{filter:feature=>feature.properties.ADMIN!=='Russia',style:{stroke:false,fillColor:'#111914',fillOpacity:.78},interactive:false}).addTo(map);
 L.geoJSON(russia,{style:{color:'#d7c48e',weight:1.5,opacity:.85,fill:false,interactive:false}}).addTo(map);
 map.attributionControl.addAttribution('Perimetro attuale: Natural Earth (pubblico dominio)');
 map.on('moveend',()=>{const center=map.getCenter();if(insideRussia(center))lastRussianCenter=center;else map.panTo(lastRussianCenter,{animate:false});});
}).catch(()=>{document.querySelector('.note').textContent='PERIMETRO NON DISPONIBILE · LIMITE RETTANGOLARE ATTIVO';});
