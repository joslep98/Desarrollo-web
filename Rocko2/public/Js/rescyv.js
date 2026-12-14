$(document).ready(function()
{
var dataArray = JSON.parse(data);
var pro=firebase.initializeApp(dataArray[0]);
var db = firebase.database();
var referencia = db.ref("productos");
var z=window.location.pathname;
var w= window.location.search;
var ww= window.location.href;
var refexta= window.location;
var x;
var u;
var j;
var g;
var v=0;
var k;
var dirrec;
var dir;
var code;
var mode;
var continueUrl;
var lang;
var m;
var l;

for (var i = 0; i < z.length; i++) {
  if (z[i]=="/") {
    j=i;
  }
}

for (var h = 0; h < w.length; h++) {
  if (w[h]=="&"){

    if (v==1) {
      x=h;
    }

    else if (v==0){
      k=h;
    }

    else if (v==2) {
      l=h;
    }
    v++;
  }
}

for (var g = 0; g < ww.length; g++) {
  if (ww[g]=="/") {
    u=g;
  }
}
code=w.substr(k+9,x-k-9);
dirrec=z.substr(0,j);
dir=ww.substr(0,u);
mode=w.substr(6,k-6);
continueUrl=w.substr(x+8,l-x-8);
lang=w.substr(l+6,5);


if (window.location.pathname == dirrec+"/cambiar_contrasena.html" && mode=="resetPassword") {
  document.querySelector('#botoncontra').addEventListener('click', cambiar_contra);
  document.getElementById('verifemail').style.display = 'none';
  document.getElementById('verificado').style.display = 'none';
}

else {
  document.getElementById('contran').style.display = 'none';
  document.getElementById('ccontran').style.display = 'none';
  document.getElementById('botoncontra').style.display = 'none';
  document.getElementById('nuevc').style.display = 'none';
  document.getElementById('confc').style.display = 'none';
  document.getElementById('restabpass').style.display = 'none';
  verificacion();
}

function verificacion(){
  firebase.auth().applyActionCode(code).then(function(resp) {
  }).catch(function(error) {
    // Code is invalid or expired. Ask the user to verify their email address
    // again.
  });
}

function cambiar_contra(){
  var newPassword = document.getElementById('contran').value;
  var cnewPassword = document.getElementById('ccontran').value;

  var alfa=0;

  for (var n = 0; n < contrac.length; n++) {
    if (newPassword[n]=="0" || newPassword[n]=="1" || newPassword[n]=="2" || newPassword[n]=="3" || newPassword[n]=="4" || newPassword[n]=="5" || newPassword[n]=="6" || newPassword[n]=="7" || newPassword[n]=="8" || newPassword[n]=="9" || newPassword[n]=="." || newPassword[n]=="-" || newPassword[n]=="_") {
      alfa++;
    }
  }

  if (newPassword == cnewPassword && newPassword.length>7 && newPassword!=newPassword.toLowerCase() && alfa>0) {
    firebase.auth().verifyPasswordResetCode(code)
       .then(function(email) {
         referencia=db.ref("users");
         referencia.on('value',function(datos){
           productos=datos.val();
           $.each(productos, function(indice,valor)
           {

             var ubicacion= dir+"/"+indice;

             var nomb = valor.nombre;
            var emailc = valor.email;
             var passw = valor.contra;


             if(email==emailc)
             {
               var obj ={
                 nombre: nomb,
                 contra: newPassword,
                 email: emailc,
                 hab_m_b: "0",
                 hab_m_c: "0",
                 hab_r_b: "0",
                 hab_r_c: "0",
               };

               var updates={};
               updates['/users/' + indice] = obj;
               db.ref().update(updates);

               firebase.auth().confirmPasswordReset(code, newPassword)
                 .then(function() {
                   // Success
                   var cambio = "The password was changed";
                   alert(cambio);
                   setTimeout(function(){
                   //do what you need here
                    window.location.href = "index.html";
                   }, 2000);
                 })
                 .catch(function() {
                   // Invalid code
                 });
             }

             else
             {
             }

           });

           // Recorremos los productos y los mostramos
         },function(objetoError){
             console.log('Error de lectura:'+objetoError.code);
         });

       })
       .catch(function() {
         var rlink="This link has already been used or has expired, please use a new link";
         alert(rlink);
         // Invalid code
       })
     }

     else if (newPassword != cnewPassword) {
       var errorcc = "Passwords are not the same";
       alert(errorcc);
     }

     else {
       var erdeAsign="the password must be alphanumeric, it must be 8 characters or more and at least one uppercase";
       alert(erdeAsign);
     }

  }
});
