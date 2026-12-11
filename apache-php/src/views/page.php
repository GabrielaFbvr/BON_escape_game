<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link href="https://fonts.bunny.net/css?family=acme:400" rel="stylesheet" />
    <title>Escape-game</title>
     <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
     integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
     crossorigin=""/>
     <link rel="stylesheet" href="assets/style.css">
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
     integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
     crossorigin=""></script>
    <script src="https://cdn.jsdelivr.net/npm/vue"></script>
</head>


<body>
    <div id="entete">
        <h1> Test page web</h1>
        <p class="textentete">Pseudo: {{pseudo}}</p>
        <p class="textentete">Triche : <input id="triche" type="checkbox" v-model="triche" @change="tricheactive"></p> 
        
    
        <p id="chrono"> 
            <?php if ($user) {?> 
                <p class="textentete" v-if="partie_commencee"> {{chrono}}</p>
            <?php } else {?> 
                <p class="textentete"> 00:00 </p>
            <?php } ?> 
        </p>


        <div id="stay" v-if="bouton_initialisation2">
        <form action=""  @submit.prevent="cache_bloc_depart2() ; ajouter_objets()"> 
        <p> Votre mission: rendre les chats heureux, (indice debut?). L'avenir du monde dépend de vous!</p>
        <button id="buttonss">Allons sauver le monde!</button>
        </form>
        </div>

        <div id="stay" v-if="bouton_initialisation">
        <!-- ps on pourra rajouter d'autre fonction à lancé ici dans le submit!!!-->
        <form action=""  @submit.prevent="cache_bloc_depart()"> 
        <p> Agent, nos scientifques viennent de décrouvrir que notre planete est menacée.  </p>
        <button id="buttonss">Suivant</button>
        </form>
        </div>

    </div>


    <div id="aaaaa">
        <div id="inventaire">
            <p id="titre_inventaire">Inventaire</p>
            <li>objet inutile :
            </li>
            <li>obj1 :
                <div class="img_inv" v-if="lait">
                    <img src="assets/images/pingouin.png" width="<?=100?>" height="<?=100?>" ></img>
                </div>
            </li>
            <li>obj2:
                <div class="img_inv" v-if="plume">
                <img src="assets/images/plumes.png" width="<?=100?>" height="<?=100?>" ></img>
                </div>
            </li>
            <li>obj3 :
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