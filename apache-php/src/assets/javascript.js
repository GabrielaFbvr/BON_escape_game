//____________________________________________________________________________________________________________
//____________________________________________________________________________________________________________

/*
ATTENTION TOUT CE QU'ON VEUX ETRE IMPACTÉ PAR VUE DOIT ETRE DANS #app
*/
var marqueurs = {};

Vue.createApp({
    data() {
        return {
            pseudo: '',
            triche:false,
            bouton_initialisation:true,  /* on met une valeur False à cette variable pour pouvoir afficher le bloc de texte qui explique l'escape game */
            bouton_initialisation2:true,
            secondes : '0',
            minutes : '0',
            chrono : '00:00',
            //lancer : page.getElementById('bouton_debut'),
            partie_commencee: false,
            partie_finie: false,
            lait : false,
            plume : false,
            laitiere_fait : false,
            zoo_fait : false,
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
        ]);

        this.polygon2 = L.polygon([
            [49.77792848009593, 4.245582817215483],
            [49.079774810844015, 5.480924401363136],
            [49.38049729530691, 6.065897412701755],
            [50.456319848345785, 2.75272577386003],
            [50.15234833425292, 2.6638091206601664],
            ]);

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
            ]);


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

        lancer_chrono() {
            ID_interval = setInterval (() => {
                secondes += 1
                if (secondes > 60){
                    minutes += 1
                    secondes = 0
                }
                //passer affichage chrono=2:4 en chrono=02:04 si on est à moins de 10 secondes ou 10 minutes
                minutes = minutes < 10 ? "0" + minutes : minutes;
                secondes = secondes < 10 ? "0" + secondes : secondes;
                this.chorno = minutes + ":" + secondes;
                console.log(this.chrono)
            },1000);
            // if () { clearInterval(ID_interval) }
        },
        //lancer.addEventListener('click', lancer_chrono),
        //page.getElementById('bouton_debut').addEventListener('click', lancer_chrono)

        cache_bloc_depart2(){
            this.bouton_initialisation2 = false;
            this.partie_commencee = true;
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
                marqueurs.BarChat.addTo(this.carte);
                marqueurs.Clef.addTo(this.carte);
                
                if (this.lait === false){ //mettre lait à true si dans inventaire
                    marqueurs.Laitiere.addTo(this.carte);
                };
                if (this.plume === false){
                    marqueurs.Pingouin.addTo(this.carte);
                } ;              
 
            }else {
                this.carte.removeLayer(marqueurs.ChatNoir);
                this.carte.removeLayer(marqueurs.ChatAnglais);
                this.carte.removeLayer(marqueurs.Laitiere);
                this.carte.removeLayer(marqueurs.BarChat);
                this.carte.removeLayer(marqueurs.Pingouin);
                this.carte.removeLayer(marqueurs.Clef);
                
            }
        },

        /*
        ajouter_inventaire(){
            if(this.laitiere_fait === true){
                this.lait = true
            }
            if(this.zoo_fait === true){
                this.plume = true
            }
        },
        */
        
        /*
        addEventListener()
        supprimer_inventaire(){
        },*/



        etape_bar_chat() {
            var interieur_popup_barchat  = document.createElement('div');
            interieur_popup_barchat.innerHTML = `
            <form id="popup-form">
                <p> Le bar a chat a besoin de lait ! aller en chercher pour celà vous devrez trouver une peinture reconnu susceptible de m'aider pensez a fouiller dans le pays de l'eau <p>
                <button ${!this.lait ? 'disabled' : ''} >ramener le lait</button>
            </form>
            `;

            var interieur_popup_barchat2  = document.createElement('div');
            interieur_popup_barchat2.innerHTML = `
            <p> Super vous avez réussit à nous rendre heureux pour la suite faite un autre ami à besoin d'aide trouver le en haut d'une fameuse colline de Paris !
            PS : vous venez de débloquer une zone on se demande bien ce que ça veut dire ...  <p>
            `;

            interieur_popup_barchat
                .querySelector('form')
                .addEventListener('submit', (event) => {
                    event.preventDefault(); //evite de recharger la page mais pour le innerhtml
                    this.polygon1.addTo(this.carte);
                    this.lait = false
                    //supprimer_inventaire(lait)
                    marqueurs.BarChat.bindPopup(interieur_popup_barchat2);
                    this.etape_chat_noir();
                    this.etape_zoo();
                    this.afficher_clef();
                });

            marqueurs.BarChat.bindPopup(interieur_popup_barchat);

            // regarde à chaque ouverture du pop up si this.lait change
            var bouton_ramener_lait = interieur_popup_barchat.querySelector('button');
            marqueurs.BarChat.on('popupopen', () => {
            bouton_ramener_lait.disabled = !this.lait;
            });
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
                    this.laitiere_fait=true ; 
                    this.lait = true; //montre l'image dans l'inventaire
                    
                });

            marqueurs.Laitiere.bindPopup(interieur_popup_laitiere);

        },
        cache_objet(truc_a_cacher){;
                this.carte.removeLayer(marqueurs[truc_a_cacher]);
            },
        

        etape_chat_noir() {
            var interieur_popup_chatnoir  = document.createElement('div');
            interieur_popup_chatnoir.innerHTML = `
            <form id="popup-form">
                <p> Bouhhh je suis tout triste et je m'ennuie j'aurai bien besoin d'un jouet , 
                quelle que chose de léger avec une odeur alléchante venant de la capitale du pays .... <p>
                <button ${!this.plume ? 'disabled' : ''} >ramener de quoi me divertir </button>
            </form>
            `;

            var interieur_popup_chatnoir2  = document.createElement('div');
            interieur_popup_chatnoir2.innerHTML = `
            <p> Super avec ce jouet je vais pouvoir bien m'amusez vous n'allez pas y croire mais j'ai un autre ami 
            qui a besoin d'aide il s'est égaré en voulant retourné à sa patrie natale, il fixe la mer depuis un lieu 
            soumis à moult dispute quant à son appartenance. cependant j'ai entendu dire qu'il se régalait de délicieux breuvage 
            à base de pommes ...  <p>
            `;

            interieur_popup_chatnoir
                .querySelector('form')
                .addEventListener('submit', (event) => {
                    event.preventDefault(); //evite de recharger la page mais pour le innerhtml
                    this.polygon2.addTo(this.carte);
                    //supprimer_inventaire(plume)
                    marqueurs.ChatNoir.bindPopup(interieur_popup_chatnoir2);
                    //this.etape_chat_anglais();
                });

            marqueurs.ChatNoir.bindPopup(interieur_popup_chatnoir);


            // regarde à chaque ouverture du pop up si this.plume change
            var bouton_ramener_plume = interieur_popup_chatnoir.querySelector('button');
            marqueurs.ChatNoir.on('popupopen', () => {
            bouton_ramener_plume.disabled = !this.plume;
            });


        },
  
        async afficher_clef(){

            var pre_code_clef = await fetch('/code_zoo', { // pour attendre la réponse du fetch 
                        method: 'POST',
                         });

            var resultat = await pre_code_clef.json(); 
            var code_clef = resultat.mdpclef ;

            var interieur_popup_clef  = document.createElement('div');
            interieur_popup_clef.innerHTML = `
                <p id= 'message' > Bravo vous avez trouvé la clef le code est ${code_clef}  <p>
            `;

            
            
            marqueurs.Clef.bindPopup(interieur_popup_clef);

        },

        etape_zoo(){
            var interieur_popup_zoo  = document.createElement('div');
            interieur_popup_zoo.innerHTML = `
            <form id="popup-form">
                <p> Vous vous apprétez à rentrer dans le zoo dommage il vous faut une clef pour rentrer, le truc c'est qu'elle a été oublié dans une école ... <p>
                <p> PS écrivez un seul chiffre par boite de réponse<p>
                <input type="text" name="clef1">
                <input type="text" name="clef2">
                <input type="text" name="clef3">
                <input type="text" name="clef4">
                <button > ouvrir le zoo </button>
            </form>
            `;


            var interieur_popup_zoo2  = document.createElement('div');
            interieur_popup_zoo2.innerHTML = `
            <form id="popup-form">
                <p> Les portes du zoo sont ouvertes  <p>
                <button > récupérer jouet </button>
            </form>
            `;


            var formulaire = interieur_popup_zoo.querySelector('#popup-form');
            interieur_popup_zoo
                .querySelector('form')
                .addEventListener('submit', async (event) => {
                    event.preventDefault(); //evite de recharger la page mais pour le innerhtml
                    var code = await fetch('/verif_code_zoo', { // pour attendre la réponse du fetch 
                        method: 'POST',
                        body: new FormData(formulaire)
                         });

                    var resultat = await code.json();       // lit le JSON renvoyé par PHP
                    if (resultat.valide == true){
                        marqueurs.Pingouin.bindPopup(interieur_popup_zoo2);
                    }else{
                        // efface le formulaire
                        formulaire.reset();
                        //rajoute une animation qui secoue le popup
                        const boite = formulaire.closest('.leaflet-popup-content-wrapper');
                        boite.classList.add('secoue');
                        boite.addEventListener('animationend', () => {
                            boite.classList.remove('secoue');   // pour pouvoir rejouer l'effet
                        }, { once: true });

                    };  
                });


            marqueurs.Pingouin.bindPopup(interieur_popup_zoo);


            interieur_popup_zoo2
                .querySelector('form')
                .addEventListener('submit', async (event) => {
                    event.preventDefault(); //evite de recharger la page mais pour le innerhtml
                    this.cache_objet('Pingouin');
                    this.plume = true;
                    
                });



        },

        etape_chat_anglais(){
            var interieur_popup_chatanglais  = document.createElement('div');
            interieur_popup_chatanglais.innerHTML = `
            <form id="popup-form">
                <p> Give me the password and I shall give you access to the last area that would allow you to win!
                I am a little deaf so you sould speak LOUD and in my mother tongue ! 
                What noise most of the being you met do ? <p>
                <input type="text" name="id1">
                <input type="text" name="id2">
                <input type="text" name="id3">
                <input type="text" name="id4">
                <button > OK </button>
            </form>
            `;
            marqueurs.ChatAnglais.bindPopup(interieur_popup_chatanglais);

        },

    },

}).mount('#app');


//<p>Pseudo: <input type="text" name="pseudo"> <button>ok</button></p>


