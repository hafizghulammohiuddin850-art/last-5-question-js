
let userName = "smit"
let pass = "smit1234" ;
let askName ;
let askPass ;

do{
    askName = prompt('enter your user name ')
   askPass = prompt('enter your correct password to login  ')
   if ( askName !== userName || askPass !== pass){
       alert("Login failed!")
       alert("Access Denied")
      
 } }while(askName !== userName || askPass!== pass);
  {
        message.textContent = "You have successfully logged in.";
        head.textContent = "Welcome to Dashboard! this is employ system";
}