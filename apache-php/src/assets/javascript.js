//____________________________________________________________________________________________________________
//____________________________________________________________________________________________________________
//Charger la carte

var map = L.map('map').setView([48.85, 2.35], 6);
var OpenStreetMap_HOT = L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/" target="_blank">Humanitarian OpenStreetMap Team</a> hosted by <a href="https://openstreetmap.fr/" target="_blank">OpenStreetMap France</a>'
}).addTo(map);

var heatmap = L.tileLayer.wms('http://localhost:8080/geoserver/Escape/wms', {
                layers: 'Escape:points',
                styles: 'Escape:heatmap',
                format: 'image/png',
                transparent: true,
                env: 'radius:50'
                })


//les objets doivent avec d autrea ttribut à mettre dans data par exemple son nom etc ...
var marker_chat_noir = L.marker([48.887449969768255, 2.338990097188664],{icon: L.icon({iconUrl: 'assets/images/chat.png',iconSize: [60, 100],popupAnchor: [0, -90]})}).addTo(map).bindPopup('Enigme à rajouter');
var marker_laitiere = L.marker([52.36057417931601, 4.885218799816946],{icon: L.icon({iconUrl: 'assets/images/laitiere.png',iconSize: [60, 90],popupAnchor: [0, -90]})}).addTo(map).bindPopup('Enigme à rajouter');
var marker_objet_bar_chat = L.marker([48.85594365100632, 2.37180140864734],{icon: L.icon({iconUrl: 'assets/images/bar_chat.png',iconSize: [60, 70],popupAnchor: [0, -90]})}).addTo(map).bindPopup('Enigme à rajouter');
var marker_objet_pingouin = L.marker([51.535496530129286, -0.15251644806522746],{icon: L.icon({iconUrl: 'assets/images/pingouin.png',iconSize: [60, 70],popupAnchor: [0, -90]})}).addTo(map).bindPopup('Enigme à rajouter');
var marker_chat_anglais = L.marker([48.636260096802594, -1.511399216963666],{icon: L.icon({iconUrl: 'assets/images/chat_anglais.png',iconSize: [60, 70],popupAnchor: [0, -90]})}).addTo(map).bindPopup('Enigme à rajouter');




var polygon1 = L.polygon([
    [49.60285160319774, 2.4396040741859237],
    [49.069238850225894, 3.5106705263040254],
    [48.96783361062318, 4.244959853114529],

    [49.079774810844015, 5.480924401363136],

    [49.77792848009593, 4.245582817215483],

    [50.15234833425292, 2.6638091206601664],

    [49.88102097026148, 2.4930092799282417],
    [49.944860590833905, 1.9383968518179997],
    [49.88102097026148, 2.4930092799282417],
    [49.60285160319774, 2.4396040741859237],
    [49.47789283551137, 2.0000133210822413],
    [49.60285160319774, 2.4396040741859237],
]).addTo(map);




var polygon2 = L.polygon([
    [49.77792848009593, 4.245582817215483],
    [49.079774810844015, 5.480924401363136],
    [49.38049729530691, 6.065897412701755],
    [50.456319848345785, 2.75272577386003],
    [50.15234833425292, 2.6638091206601664],

    
]).addTo(map);


var polygone3 = L.polygon([
    [49.38049729530691, 6.065897412701755],
    [49.36428881417736, 6.831340829434453],
    [49.38049729530691, 6.065897412701755],
    [49.55843797334639, 6.0098893673356075],
    [49.663281038815036, 6.576193029776454],
    [49.55843797334639, 6.0098893673356075],

    [50.05271244932421, 5.752464918022192],
    [50.33286843405532, 5.491836515025039],
    [50.71704736357582, 5.1694055092073015],

    [50.34233321165224, 4.846597481434961],
    [50.39157231588163, 4.229051678199833],

    [50.41745276018529, 3.564758689737383],
    [50.818487708133034, 3.15649627156976],
    [50.456319848345785, 2.75272577386003],
    [49.38049729530691, 6.065897412701755],
    
    

    
     




]).addTo(map)


//____________________________________________________________________________________________________________
//____________________________________________________________________________________________________________
//










Vue.createApp({
    data() {
        return {
            pseudo: '',
            triche:false,
        };
    },

    computed: {

    },

    methods: {
        tricheactive(){
            if (this.triche===true) {
                heatmap.addTo(map);
            }else{
                map.removeLayer(heatmap);
            }
        }
    }
}).mount('#entete');

