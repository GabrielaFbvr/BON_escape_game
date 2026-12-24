<?php
session_start();
require 'flight/autoload.php';


Flight::set('flight.handle_errors', false);

Flight::route('/', function() {

    
    Flight::render('page');
});





Flight::route('POST /verif_code_zoo', function() {

    $d = Flight::request()->data;
    $saisie = $d['clef1'] . $d['clef2'] . $d['clef3'] . $d['clef4'];

    Flight::json([ 'valide' => $saisie === '5432']);
});


Flight::route('POST /code_zoo', function() {
    $mdpclef = '5432';
    Flight::json(['mdpclef' => $mdpclef]);
});





// s'apparente a LInk mais on ne peut pas l'utiliser ici 
$pdo = new PDO(
    'pgsql:host=db;port=5432;dbname=mydb',
    'postgres',             
    'postgres'    
);

Flight::set('db', $pdo);

// deamnder par le prof
Flight::route('GET /api/objets', function () {
    $db = Flight::get('db');
    // avant : $results = mysqli_query($link, "SELECT ...");
    $objets = $db->query("SELECT id, name, geom, minzoomvisible, icone, latitude, longitude, taille_objet, position_objet, depart FROM points")->fetchAll(PDO::FETCH_ASSOC);
    
    // doit renvoyer du JSON pour etre lisible en javascrpit

     #correction encodage des nombres
    foreach ($objets as &$objet) {
    $objet['id']        = (int)$objet['id'];
    $objet['latitude']  = (float)$objet['latitude'];
    $objet['longitude'] = (float)$objet['longitude'];
    $objet['minzoomvisible'] = (int)$objet['minzoomvisible'];
    $objet['taille_objet'] = array_map('floatval',explode(',', trim($objet['taille_objet'], '{}')));
    $objet['position_objet'] = array_map('floatval',explode(',', trim($objet['position_objet'], '{}')));
    };
    Flight::json(['objets' => $objets]);

});


Flight::route('GET /api/objets/@id', function ($id) {
    // $id vaut N i le récupère en paramètre de la focntion
    $db = Flight::get('db');
    
    /* correspond à cette synthaxe vu en cour
     $results2 = mysqli_prepare($link, "SELECT nom,insee FROM departements WHERE region_insee= ?");
    mysqli_stmt_bind_param($results2, "i", $search);
    mysqli_stmt_execute($results2);
    $results3 = mysqli_stmt_get_result($results2);
    */

    $pre_objet = $db->prepare("SELECT id, name, minzoomvisible, icone, latitude, longitude, taille_objet, position_objet, depart FROM points WHERE id = :id");
    $pre_objet->execute([':id' => (int)$id]); // pour bien avoir un chiffre et pas "chiffre"
    $objetid = $pre_objet->fetch(PDO::FETCH_ASSOC);

    #correction encodage des nombres
    $objetid['id']        = (int)$objetid['id'];
    $objetid['latitude']  = (float)$objetid['latitude'];
    $objetid['longitude'] = (float)$objetid['longitude'];
    $objetid['minzoomvisible'] = (int)$objetid['minzoomvisible'];
    $objetid['taille_objet'] = array_map('floatval',explode(',', trim($objetid['taille_objet'], '{}')));
    $objetid['position_objet'] = array_map('floatval',explode(',', trim($objetid['position_objet'], '{}')));



    Flight::json(['objetid' => $objetid]);

    //le choix réaliser pour la géométrie est juste de réutiliser les variables longitudes et latitudes
    //rajouter un gestion si id donné pas compris dans la bdd ?

});




Flight::start();

?>