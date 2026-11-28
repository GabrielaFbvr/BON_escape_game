<?php
session_start();
require 'flight/autoload.php';


Flight::set('flight.handle_errors', false);

Flight::route('/', function() {
    Flight::render('page');
});


Flight::start();

?>