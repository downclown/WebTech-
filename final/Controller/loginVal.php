<?php
session_start();
$username = $_POST['username'];
$password = $_POST['password'];


$hasUsernameError = true;
$hasPasswordError = true;

if(!$username)
    {
        $_SESSION['usernameError'] = 'Username is requirerd';
    }
else
    {
        unset($_SESSION['usernameError']);
        $hasUsernameError = false;
    }

if(!$password)
    {
        $_SESSION['passwordError'] = 'Password is requirerd';
    }
else
    {
        unset($_SESSION['passwordError']);
        $hasPasswordError = false;
    }



    if($hasPasswordError || $hasUsernameError)
        {header("Location: ../View/index.php");}
?>
