<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="assets/style.css">
    <link href="https://fonts.bunny.net/css?family=acme:400" rel="stylesheet" />
    <title>Escape-game</title>
     <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
     integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
     crossorigin=""/>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
     integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
     crossorigin=""></script>
    <script src="https://cdn.jsdelivr.net/npm/vue"></script>
</head>




<p>Pseudo: <input type="text" name="user"> <button>ok</button></p>

<body>
    <div id="entete">
        <h1> Test page web</h1>
        <p>Pseudo: {{pseudo}}</p>
        <p>Triche : <input id="triche" type="checkbox" v-model="triche" @change="tricheactive"></p> 
        
        <p>chrono ici</p>


        <div id="stay" v-if="bouton_initialisation">
        <!-- ps on pourra rajouter d'autre fonction à lancé ici dans le submit!!!-->
        <form action=""  @submit.prevent="cache_bloc_depart() ; ajouter_objets() ; afficheobjetzoom()"> 
        <p> Explication et contexte du jeux : ici vous devrez blablabla</p>
        <button>J'ai compris on peut commencer</button>
        </form>
        </div>s

    </div>


    <div id="aaaaa">
        <div id="inventaire">
            <li>obj1 :
                <img src="assets/images/pingouin.png" width="<?=120?>" height="<?=120?>" ></img>
            </li>
            <li>obj2 :
                <img src="assets/images/plumes.png" width="<?=120?>" height="<?=120?>" ></img>
            </li>
            <li>obj3 :
                <img src="assets/images/pingouin.png" width="<?=120?>" height="<?=120?>" ></img>
            </li>
            <li>obj4 :
                <img src="assets/images/pingouin.png" width="<?=120?>" height="<?=120?>" ></img>
            </li>
        </div>
        <div id="map"></div>
    </div>

    <div id="top10">
        <tr>
            <td>Username :</td>
            <td>Score :</td>
        </tr>
    </div>














<script src="assets/javascript.js"></script>
</body>

</html>