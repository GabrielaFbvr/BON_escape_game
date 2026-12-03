<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="assets/style.css">
    <title>Escape-game</title>
     <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
     integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
     crossorigin=""/>
    <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
     integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="
     crossorigin=""></script>
    <script src="https://cdn.jsdelivr.net/npm/vue"></script>
</head>

<body>
    <div id="bandeau_haut">
        <h1> Test page web</h1>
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

<script src="assets/javascript.js"></script>
</body>
</html>