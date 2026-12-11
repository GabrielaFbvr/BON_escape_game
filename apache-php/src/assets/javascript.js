//____________________________________________________________________________________________________________
//____________________________________________________________________________________________________________

/*
ATTENTION TOUT CE QU'ON VEUX ETRE IMPACTÉ PAR VUE DOIT ETRE DANS #ENTETE
*/
var marqueurs = {};

Vue.createApp({
    data() {
        return {
            pseudo: '',
            triche:false,
            bouton_initialisation:true,  /* on met une valeur False à cette variable pour pouvoir afficher le bloc de texte qui explique l'escape game */
            bouton_initialisation2:true,
            chrono : '',
            partie_commencee: false,
            partie_finie: false,
            lait : false,
            plume : false,
        };
    },

    mounted() {

        this.carte = L.map('map').setView([48.85, 2.35], 6);
        this.OpenStreetMap_HOT = L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
            maxZoom: 18,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, Tiles style by <a href="https://www.hotosm.org/" target="_blank">Humanitarian OpenStreetMap Team</a> hosted by <a href="https://openstreetmap.fr/" target="_blank">OpenStreetMap France</a>'
        }).addTo(this.carte);

        this.heatmap = L.tileLayer.wms('http://localhost:8080/geoserver/Escape/wms', {
                        layers: 'Escape:points',
                        styles: 'Escape:heatmap',
                        format: 'image/png',
                        transparent: true,
                        env: 'radius:50'
                        });

    
        
        

        this.polygon1 = L.polygon([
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
        ]).addTo(this.carte);

        this.polygon2 = L.polygon([
            [49.77792848009593, 4.245582817215483],
            [49.079774810844015, 5.480924401363136],
            [49.38049729530691, 6.065897412701755],
            [50.456319848345785, 2.75272577386003],
            [50.15234833425292, 2.6638091206601664],
            ]).addTo(this.carte);

        this.polygone3 = L.polygon([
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
            ]).addTo(this.carte);


        // pour écouter le niveau de zoom à chaque changement et l'envoie à la focntion:
        this.carte.on('zoomend', this.afficheobjetzoom);
        
    },


    computed: {
    },


    methods: {
        tricheactive(){
            if (this.triche===true) {
                this.heatmap.addTo(this.carte);
            }else{
                this.carte.removeLayer(this.heatmap);
            }
        }
        ,

        cache_bloc_depart2(){
            this.bouton_initialisation2 = false;
            this.partie_commencee = true
        },
        cache_bloc_depart(){
            this.bouton_initialisation = false
        },

        ajouter_objets() { 
              //points.clearLayers();
              //marqueurs = {}; //initialise la liste de marqueur
              fetch('http://localhost:1234/api/objets')
              .then(function (reponseHttp) {
                return reponseHttp.json();
              })

              .then(result => { //n'a pas de this à elle. Elle utilise celui de l'endroit où elle est écrite, ici ajouter_objet
                // result (le résultat au format JSON: un objet JS)
                //points.addData(result); 
                //les objets doivent avec d autrea ttribut à mettre dans data par exemple son nom etc ...
                result.objets.forEach((objet) => {
                    marqueur = L.marker([objet.latitude, objet.longitude],{icon: L.icon({iconUrl: objet.icone, iconSize: objet.taille_objet ,popupAnchor: [0, -90]})});
                    marqueurs[objet.name] = Vue.markRaw(marqueur); //range le marqueur dans l'objet marqueurs

                });
                 // appel ces méthodse juste après pour que les objets soit créer avant 
                this.afficheobjetzoom();
                this.etape_bar_chat();
                this.etape_laitiere();
               
              }) ;
          },



        afficheobjetzoom() {
            /*var zoom_carte=this.carte.getZoom()*/
            if (this.carte.getZoom() > 13){ 
                //A MODIFIER POUR PAS QUE RÉAPPARIASE SI DANS INVENTAIRE

                marqueurs.ChatNoir.addTo(this.carte);
                marqueurs.ChatAnglais.addTo(this.carte);
                marqueurs.Laitiere.addTo(this.carte);
                marqueurs.BarChat.addTo(this.carte);
                marqueurs.Pingouin.addTo(this.carte);
                
                
            }else {
                this.carte.removeLayer(marqueurs.ChatNoir);
                this.carte.removeLayer(marqueurs.ChatAnglais);
                this.carte.removeLayer(marqueurs.Laitiere);
                this.carte.removeLayer(marqueurs.BarChat);
                this.carte.removeLayer(marqueurs.Pingouin);
                
            }
        },

        /*
        ajouter_inventaire(){
            if(addEventListener(type, listener) AND addEventListener(type, listener)){
                this.lait = true
            }
            if(){
                this.plume = true
            }
        },*/
        
        /*
        addEventListener()
        supprimer_inventaire(){
        },*/

        etape_bar_chat() {
            interieur_popup_barchat  = document.createElement('div');
            interieur_popup_barchat.innerHTML = `
            <form id="popup-form">
                <p> Le bar a chat a besoin de lait ! aller le chercher esclaves mouahah <p>
                <button>ramener le lait</button>
            </form>
            `;

            marqueurs.BarChat.bindPopup(interieur_popup_barchat);
            

            // faire une fonction ici en mode mettre le bouton en grisé comme dans exo twitter si objet laitieère pas dans inventaire
        },

        
        etape_laitiere(){
            var interieur_popup_laitiere  = document.createElement('div');
            interieur_popup_laitiere.innerHTML = `
            <form> 
                <p> C'est moi la liatière hihi !  <p>
                <button type="submit">récupérer l'objet</button>
            </form>
            `;

            interieur_popup_laitiere
                .querySelector('form')
                .addEventListener('submit', (event) => {
                    event.preventDefault(); //evite de recharger la page mais poue le innerhtml
                    this.cache_objet('Laitiere');
                    //recuperer_inventaire(truc)
                });

            marqueurs.Laitiere.bindPopup(interieur_popup_laitiere);

        },
        cache_objet(truc_a_cacher){;
                this.carte.removeLayer(marqueurs[truc_a_cacher]);
            },
        

        /*
        recuperer_inventaire(truc){
   
        }
        */

        lancer_chrono() {
            var a = time()
            this.chrono = a
            /*
            this.chrono = time()
            if (this.partie_finie=true){
                consol.timeEnd()
                this.chrono = timeEnd()
            }*/
        }

    },

}).mount('#entete');


//<p>Pseudo: <input type="text" name="pseudo"> <button>ok</button></p>


