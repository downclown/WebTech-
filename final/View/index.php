<?php
session_start();

$usernameError = $_SESSION['usernameError'] ?? "";
$passwordError = $_SESSION['passwordError'] ?? "";
$username = $_SESSION['username'] ?? "";

unset($_SESSION['usernameError']);
unset($_SESSION['passwordError']);
unset($_SESSION['username']);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
   <fieldset>
    <legend>Login</legend>
    <form action="..//Controller/loginVal.php" method="post">
        <table>
            <tr>
                <td>Username : </td>
                <td><input type="text" name="username"></td>
                <td><p style="color:red"> <?php echo $usernameError;?></p></td>
            </tr>
            <tr>
                <td>Password : </td>
                <td><input type="password" name="password"></td>
                <td><p style="color:red"> <?php echo $passwordError;?></p></td>
            </tr>

            <tr>
                <td></td>
                <td><Button>Submit</Button></td>
            </tr>
        </table>
    </form>
   </fieldset>
</body>
</html>