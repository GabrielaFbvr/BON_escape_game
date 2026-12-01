//____________________________________________________________________________________________________________
//____________________________________________________________________________________________________________
//Charger la carte

var map = L.map('map').setView([51.505, -0.09], 13);
var OpenStreetMap_HOT = L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/" target="_blank">Humanitarian OpenStreetMap Team</a> hosted by <a href="https://openstreetmap.fr/" target="_blank">OpenStreetMap France</a>'
}).addTo(map);



//____________________________________________________________________________________________________________
//____________________________________________________________________________________________________________
//
Vue.createApp({
    data() {
        return {
        };
    },
    computed: {
    },
    methods: {
    }
}).mount('#entete');