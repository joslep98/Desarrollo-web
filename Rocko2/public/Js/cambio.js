$(document).ready(function()
{
  // Initialize Firebase

  //var emailAddress = "user@example.com";

  //auth.sendPasswordResetEmail(emailAddress).then(function() {
    // Email sent.
  //}).catch(function(error) {
    // An error happened.
  //});


  var dataArray = JSON.parse(data);
  var pro=firebase.initializeApp(dataArray[0]);
  var db = firebase.database();
  var referencia = db.ref("productos");
  var storage = firebase.storage();
  var productos={};
  var auth = firebase.auth();
  var x=0;
  var y=0;
  var j;
  var dirrec;
  var emailc;
  var emaild;
  var email2;
  var z=window.location.pathname;
  var navegado= window.navigator.userAgent;


  for (var i = 0; i < z.length; i++) {
    if (z[i]=="/") {
      j=i;
    }
  }
  dirrec=z.substr(0,j);
//ID's para saber en que momento las páginas saben que el usuario está logueado
  document.querySelector('#mantenerlic').addEventListener('click', mantenerlic);
  document.querySelector('#mantenerlic2').addEventListener('click', mantenerlic);

  firebase.auth().onAuthStateChanged(function(user) {
    if (user) {
       //User is signed in.
      var displayName = user.displayName;
      var email = user.email;
      var emailVerified = user.emailVerified;
      var photoURL = user.photoURL;
      var isAnonymous = user.isAnonymous;
      var uid = user.uid;
      var providerData = user.providerData;

      if (emailVerified==true) {
        var loglic ="License";
        document.getElementById("mantenerlic").innerHTML = loglic.toString();
        var loglic2 ="License";
        document.getElementById("mantenerlic2").innerHTML = loglic2.toString();
      }
      else {
        var loglic ="Login";
        document.getElementById("mantenerlic").innerHTML = loglic.toString();
        var loglic2 ="Login";
        document.getElementById("mantenerlic2").innerHTML = loglic2.toString();
      }
    }

    else {
      var loglic ="Login";
      document.getElementById("mantenerlic").innerHTML = loglic.toString();
      var loglic2 ="Login";
      document.getElementById("mantenerlic2").innerHTML = loglic2.toString();
    }
  });

  if(window.location.pathname == dirrec+"/estado.html"){
    x=1;
    ciniciada();
  }

  else if (window.location.pathname == dirrec+"/license.html") {
    document.querySelector('#salir').addEventListener('click', logout);
    document.querySelector('#salir2').addEventListener('click', logout);

    (function(){
              emailjs.init("user_osWgmT30oqhL9zKWkiSxK");
           })();
    const vue = new Vue({
        el: '#b1',
        data(){
            return {
                from_name: '',
                from_email: '',
                message: '',
                subject: '',
            }
        },

        methods: {
          enviar(){
            firebase.auth().onAuthStateChanged(function(user) {
              if (user) {
                 //User is signed in.
                var email = user.email;

                Swal.mixin({
                  confirmButtonText: 'Ok',
                  showCancelButton: true,
                  progressSteps: ['1'],
                  html: '<p> Enter your country, city and cell phone number for faster attention</p>'+
                  '<input id="country" placeholder="Country" type="text"/>'+
                  '<input id="city" placeholder="City" type="text"/>'
                  +'<input id="cell" placeholder="Cell" type="text"/>',

                  preConfirm: () => ({
                      country: document.getElementById("country").value,
                      city: document.getElementById("city").value,
                      cell: document.getElementById("cell").value
                  })
                }).queue([
                  {
                    title: 'Right Hand Waiter',
                  },
                ]).then((result) => {
                  const answers = JSON.stringify(result.value)
                  let data = {
                      from_name: 'Right Hand Waiter license one month',
                      from_email: '',
                      message: email+' escogió la licencia Right Hand Waiter por un mes y sus datos son: '+answers+'.',
                      subject: 'License',
                  };

                  if (country.value != "" && city.value != "" && cell.value != "") {
                    emailjs.send("service_vh0lwhx","template_tt23lnb", data)
                    .then(function(response) {
                          Swal.fire(
                            'Good job!',
                            'In the next 24 hours you will be informed of how to obtain this Right Hand Waiter license for one month',
                            'success'
                          )
                       console.log("SUCCESS. status=%d, text=%s", response.status, response.text);
                    }, function(err) {
                      Swal.fire({
                      icon: 'error',
                      title: 'Oops...',
                      text: 'Something went wrong!',
                      })
                       console.log("FAILED. error=", err);
                    });
                  }

                  else if(result.value) {
                    Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Some data has not been filled!',
                    })
                  }
                })
              }
              });
            }
        }

    });

    (function(){
              emailjs.init("user_osWgmT30oqhL9zKWkiSxK");
           })();
    const vue2 = new Vue({
        el: '#b2',
        data(){
            return {
                from_name: '',
                from_email: '',
                message: '',
                subject: '',
            }
        },

        methods: {
          enviar2(){
            firebase.auth().onAuthStateChanged(function(user) {
              if (user) {

                var email = user.email;

                Swal.mixin({
                  confirmButtonText: 'Ok',
                  showCancelButton: true,
                  progressSteps: ['1'],
                  html: '<p> Enter your country, city and cell phone number for faster attention</p>'+
                  '<input id="country" placeholder="Country" type="text"/>'+
                  '<input id="city" placeholder="City" type="text"/>'
                  +'<input id="cell" placeholder="Cell" type="text"/>',

                  preConfirm: () => ({
                      country: document.getElementById("country").value,
                      city: document.getElementById("city").value,
                      cell: document.getElementById("cell").value
                  })
                }).queue([
                  {
                    title: 'Right Hand DJ',
                  },
                ]).then((result) => {
                  const answers = JSON.stringify(result.value)

                  let data = {
                      from_name: 'Right Hand DJ license one month',
                      from_email: '',
                      message: email+' escogió la licencia Right Hand DJ por un mes y sus datos son: '+answers+'.',
                      subject: 'License',
                  };

                  if (country.value != "" && city.value != "" && cell.value != "") {
                    emailjs.send("service_vh0lwhx","template_tt23lnb", data)
                    .then(function(response) {
                      Swal.fire(
                        'Good job!',
                        'In the next 24 hours you will be informed of how to obtain this Right Hand DJ license for one month',
                        'success'
                      )
                       console.log("SUCCESS. status=%d, text=%s", response.status, response.text);
                    }, function(err) {
                      Swal.fire({
                      icon: 'error',
                      title: 'Oops...',
                      text: 'Something went wrong!',
                      })
                       console.log("FAILED. error=", err);
                    });
                  }

                  else if(result.value) {
                    Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Some data has not been filled!',
                    })
                  }
                })
                 //User is signed in.
              }
              });
            }
        }

    });

    (function(){
              emailjs.init("user_osWgmT30oqhL9zKWkiSxK");
           })();
    const vue3 = new Vue({
        el: '#b3',
        data(){
            return {
                from_name: '',
                from_email: '',
                message: '',
                subject: '',
            }
        },

        methods: {
          enviar3(){
            firebase.auth().onAuthStateChanged(function(user) {
              if (user) {
                 //User is signed in.
                var email = user.email;

                Swal.mixin({
                  confirmButtonText: 'Ok',
                  showCancelButton: true,
                  progressSteps: ['1'],
                  html: '<p> Enter your country, city and cell phone number for faster attention</p>'+
                  '<input id="country" placeholder="Country" type="text"/>'+
                  '<input id="city" placeholder="City" type="text"/>'
                  +'<input id="cell" placeholder="Cell" type="text"/>',

                  preConfirm: () => ({
                      country: document.getElementById("country").value,
                      city: document.getElementById("city").value,
                      cell: document.getElementById("cell").value
                  })
                }).queue([
                  {
                    title: 'Both',
                  },
                ]).then((result) => {
                  const answers = JSON.stringify(result.value)

                  let data = {
                      from_name: 'Leave of both one month',
                      from_email: '',
                      message: email+' escogió ambas licencias de Right Hand por un mes y sus datos son: '+answers+'.',
                      subject: 'License',
                  };

                  if (country.value != "" && city.value != "" && cell.value != "") {
                    emailjs.send("service_vh0lwhx","template_tt23lnb", data)
                    .then(function(response) {
                        Swal.fire(
                          'Good job!',
                          'In the next 24 hours you will be informed of how to obtain this license from both for one month',
                          'success'
                        )
                       console.log("SUCCESS. status=%d, text=%s", response.status, response.text);
                    }, function(err) {
                      Swal.fire({
                      icon: 'error',
                      title: 'Oops...',
                      text: 'Something went wrong!',
                      })
                       console.log("FAILED. error=", err);
                    });
                  }

                  else if(result.value) {
                    Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Some data has not been filled!',
                    })
                  }
                })
              }
              });
            }
        }

    });

    (function(){
              emailjs.init("user_osWgmT30oqhL9zKWkiSxK");
           })();
    const vue4 = new Vue({
        el: '#b4',
        data(){
            return {
                from_name: '',
                from_email: '',
                message: '',
                subject: '',
            }
        },

        methods: {
          enviar4(){
            firebase.auth().onAuthStateChanged(function(user) {
              if (user) {
                 //User is signed in.
                var email = user.email;

                Swal.mixin({
                  confirmButtonText: 'Ok',
                  showCancelButton: true,
                  progressSteps: ['1'],
                  html: '<p> Enter your country, city and cell phone number for faster attention</p>'+
                  '<input id="country" placeholder="Country" type="text"/>'+
                  '<input id="city" placeholder="City" type="text"/>'
                  +'<input id="cell" placeholder="Cell" type="text"/>',

                  preConfirm: () => ({
                      country: document.getElementById("country").value,
                      city: document.getElementById("city").value,
                      cell: document.getElementById("cell").value
                  })
                }).queue([
                  {
                    title: 'Right Hand Waiter',
                  },
                ]).then((result) => {
                  const answers = JSON.stringify(result.value)

                  let data = {
                      from_name: 'Right Hand Waiter license one year',
                      from_email: '',
                      message: email+' escogió la licencia Right Hand Waiter por un año y sus datos son: '+answers+'.',
                      subject: 'License',
                  };

                  if(country.value != "" && city.value != "" && cell.value != ""){
                    emailjs.send("service_vh0lwhx","template_tt23lnb", data)
                    .then(function(response) {
                      Swal.fire(
                        'Good job!',
                        'In the next 24 hours you will be informed of how to obtain this Right Hand Waiter license for one year',
                        'success'
                      )
                       console.log("SUCCESS. status=%d, text=%s", response.status, response.text);
                    }, function(err) {
                      Swal.fire({
                      icon: 'error',
                      title: 'Oops...',
                      text: 'Something went wrong!',
                      })
                       console.log("FAILED. error=", err);
                    });
                  }

                  else if(result.value) {
                    Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Some data has not been filled!',
                    })
                  }
                })
              }
              });
            }
        }

    });

    (function(){
              emailjs.init("user_osWgmT30oqhL9zKWkiSxK");
           })();
    const vue5 = new Vue({
        el: '#b5',
        data(){
            return {
                from_name: '',
                from_email: '',
                message: '',
                subject: '',
            }
        },

        methods: {
          enviar5(){
            firebase.auth().onAuthStateChanged(function(user) {
              if (user) {
                 //User is signed in.
                var email = user.email;

                Swal.mixin({
                  confirmButtonText: 'Ok',
                  showCancelButton: true,
                  progressSteps: ['1'],
                  html: '<p> Enter your country, city and cell phone number for faster attention</p>'+
                  '<input id="country" placeholder="Country" type="text"/>'+
                  '<input id="city" placeholder="City" type="text"/>'
                  +'<input id="cell" placeholder="Cell" type="text"/>',

                  preConfirm: () => ({
                      country: document.getElementById("country").value,
                      city: document.getElementById("city").value,
                      cell: document.getElementById("cell").value
                  })
                }).queue([
                  {
                    title: 'Right Hand DJ',
                  },
                ]).then((result) => {
                  const answers = JSON.stringify(result.value)

                  let data = {
                      from_name: 'Right Hand DJ license one year',
                      from_email: '',
                      message: email+' escogió la licencia Right Hand DJ por un año y sus datos son: '+answers+'.',
                      subject: 'License',
                  };

                  if(country.value != "" && city.value != "" && cell.value != ""){
                    emailjs.send("service_vh0lwhx","template_tt23lnb", data)
                    .then(function(response) {
                          Swal.fire(
                            'Good job!',
                            'In the next 24 hours you will be informed of how to obtain this Right Hand DJ license for one month',
                            'success'
                          )
                       console.log("SUCCESS. status=%d, text=%s", response.status, response.text);
                    }, function(err) {
                      Swal.fire({
                      icon: 'error',
                      title: 'Oops...',
                      text: 'Something went wrong!',
                      })
                       console.log("FAILED. error=", err);
                    });
                  }

                  else if(result.value) {
                    Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Some data has not been filled!',
                    })
                  }
                })
              }
              });
            }
        }

    });

    (function(){
              emailjs.init("user_osWgmT30oqhL9zKWkiSxK");
           })();
    const vue6 = new Vue({
        el: '#b6',
        data(){
            return {
                from_name: '',
                from_email: '',
                message: '',
                subject: '',
            }
        },

        methods: {
          enviar6(){
            firebase.auth().onAuthStateChanged(function(user) {
              if (user) {
                 //User is signed in.
                var email = user.email;

                Swal.mixin({
                  confirmButtonText: 'Ok',
                  showCancelButton: true,
                  progressSteps: ['1'],
                  html: '<p> Enter your country, city and cell phone number for faster attention</p>'+
                  '<input id="country" placeholder="Country" type="text"/>'+
                  '<input id="city" placeholder="City" type="text"/>'
                  +'<input id="cell" placeholder="Cell" type="text"/>',

                  preConfirm: () => ({
                      country: document.getElementById("country").value,
                      city: document.getElementById("city").value,
                      cell: document.getElementById("cell").value
                  })
                }
              ).queue([
                  {
                    title: 'Both',
                  },
                ]).then((result) => {
                  const answers = JSON.stringify(result.value)

                  let data = {
                      from_name: 'One year license for both',
                      from_email: '',
                      message: email+' escogió ambas licencias de Right Hand por un año y sus datos son: '+answers+'.',
                      subject: 'License',
                  };

                  if(country.value != "" && city.value != "" && cell.value != ""){
                    emailjs.send("service_vh0lwhx","template_tt23lnb", data)
                    .then(function(response) {
                      Swal.fire(
                        'Good job!',
                        'In the next 24 hours you will be informed of how to obtain this license from both for one year',
                        'success'
                      )
                       console.log("SUCCESS. status=%d, text=%s", response.status, response.text);
                    }, function(err) {
                      Swal.fire({
                      icon: 'error',
                      title: 'Oops...',
                      text: 'Something went wrong!',
                      })
                       console.log("FAILED. error=", err);
                    });
                  }

                  else if(result.value) {
                    Swal.fire({
                    icon: 'error',
                    title: 'Oops...',
                    text: 'Some data has not been filled!',
                    })
                  }
                })
              }
              });
            }
        }

    });

    ciniciada();
  }


  else if (window.location.pathname == dirrec+"/loginlic.html") {

    firebase.auth().onAuthStateChanged(function(user) {
      if (user) {
         //User is signed in.
        var displayName = user.displayName;
        var email = user.email;
        var emailVerified = user.emailVerified;
        var photoURL = user.photoURL;
        var isAnonymous = user.isAnonymous;
        var uid = user.uid;
        var providerData = user.providerData;
        window.location.href = "index.html";
      }

      else {
      }
    });

    document.querySelector('#bloginlic').addEventListener('click', iniciarlic);
    document.getElementById('salog').style.display = 'none';
    document.getElementById('salog2').style.display = 'none';
    $('#pass').keyup(function(e){
      if(e.which == 13){
        iniciarlic();
      }
    });
    //firebase.auth().signOut();
  }

  else if (window.location.pathname == dirrec+"/cc.html"){

    firebase.auth().onAuthStateChanged(function(user) {
      if (user) {
         //User is signed in.
         var emailVerified = user.emailVerified;
         if (emailVerified==true) {
             window.location.href = "index.html";
         }
      }

      else {
      }
    });
    document.querySelector('#blogincc').addEventListener('click', iniciarcc);
    $('#passcc').keyup(function(e){
      if(e.which == 13){
        iniciarcc();
      }
    });
  }

  else if (window.location.pathname == dirrec+"/restablecer.html"){
    firebase.auth().onAuthStateChanged(function(user) {
      if (user) {
         //User is signed in.
         var emailVerified = user.emailVerified;
         if (emailVerified==true) {
             window.location.href = "index.html";
         }
      }

      else {
      }
    });
    document.querySelector('#restablecer').addEventListener('click', reset_contra);
    document.getElementById('salog').style.display = 'none';
    document.getElementById('salog2').style.display = 'none';

    $('#contras').keyup(function(e){
      if(e.which == 13){
        reset_contra();
      }
    });
  }

      // Your web app's Firebase configuration
      // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  else if (window.location.pathname == dirrec+"/index.html") {
    firebase.auth().onAuthStateChanged(function(user) {
      if (user) {
         //User is signed in.
        var displayName = user.displayName;
        var email = user.email;
        var emailVerified = user.emailVerified;
        var photoURL = user.photoURL;
        var isAnonymous = user.isAnonymous;
        var uid = user.uid;
        var providerData = user.providerData;

        if (emailVerified==true) {
          document.querySelector('#salog').addEventListener('click', logout);
          document.querySelector('#salog2').addEventListener('click', logout);
        }
        else {
          document.getElementById('salog').style.display = 'none';
          document.getElementById('salog2').style.display = 'none';
        }
      }

      else {
        document.getElementById('salog').style.display = 'none';
        document.getElementById('salog2').style.display = 'none';
      }
    });
  }

  else if (window.location.pathname == dirrec+"/download.html"){
    firebase.auth().onAuthStateChanged(function(user) {
      if (user) {
         //User is signed in.
        var displayName = user.displayName;
        var email = user.email;
        var emailVerified = user.emailVerified;
        var photoURL = user.photoURL;
        var isAnonymous = user.isAnonymous;
        var uid = user.uid;
        var providerData = user.providerData;

        if (emailVerified==true) {
          document.querySelector('#salog').addEventListener('click', logout);
          document.querySelector('#salog2').addEventListener('click', logout);
        }
        else {
          document.getElementById('salog').style.display = 'none';
          document.getElementById('salog2').style.display = 'none';
        }
      }

      else {
        //console.log("Desloguead0");
        document.getElementById('salog').style.display = 'none';
        document.getElementById('salog2').style.display = 'none';
      }
    });
  }

  else {
    firebase.auth().onAuthStateChanged(function(user) {
      if (user) {
         //User is signed in.
        var displayName = user.displayName;
        var email = user.email;
        var emailVerified = user.emailVerified;
        var photoURL = user.photoURL;
        var isAnonymous = user.isAnonymous;
        var uid = user.uid;
        var providerData = user.providerData;

        if (emailVerified==true) {
          document.querySelector('#salog').addEventListener('click', logout);
          document.querySelector('#salog2').addEventListener('click', logout);
        }
        else {
          document.getElementById('salog').style.display = 'none';
          document.getElementById('salog2').style.display = 'none';
        }
      }

      else {
        document.getElementById('salog').style.display = 'none';
        document.getElementById('salog2').style.display = 'none';
      }
    });
  }

  function iniciarlic()
  {
    //var ventana = window.open('http://127.0.0.1:3000/download.html', '_blank')

    var pass = "";
    var referencia=db.ref("Clientes");
    var nombre = document.getElementById('name').value;
    emaild = document.getElementById('usu').value;
    var contra = document.getElementById('pass').value;
    referencia.on('value',function(datos){
      productos=datos.val();
      $.each(productos, function(indice,valor)
      {
        var nomb = valor.nombre;
        emailc = valor.email;
        var passw = valor.contra;

        if(nombre==nomb && emaild.toLowerCase()==emailc && contra==passw)
        {
          y++;
          firebase.auth().signInWithEmailAndPassword(emaild, contra).catch(function(error) {
            // Handle Errors here.
            var errorCode = error.code;
            var errorMessage = error.message;
            // ...
          });

          firebase.auth().onAuthStateChanged(function(user) {
            if (user) {
              // User is signed in.
              var displayName = user.displayName;
              var emaild = user.email;
              var emailVerified = user.emailVerified;
              var photoURL = user.photoURL;
              var isAnonymous = user.isAnonymous;
              var uid = user.uid;
              var providerData = user.providerData;


              if(emailVerified==true){
                window.location.href = "license.html";
              }

              else {
                firebase.auth().signOut()
                .catch(function(error){
                  console.log(error);
                });
                var veri="The account has not been activated, please check your email";
                alert(veri);
              }
              // ...
            }

            else {
              // User is signed out.
              // ...
              console.log("Error de logueo");
            }
          });
          return emailc.toString();
        }

        else {
        }

      });

      if (y==0) {
        var errorcarac ="Incorrect name, username or password";
        document.getElementById("errorloglic").innerHTML = errorcarac.toString();
      }

      // Recorremos los productos y los mostramos
    },function(objetoError){
        console.log('Error de lectura:'+objetoError.code);
    });
    console.log(y);

    email2 = document.querySelector('#usu').value;

    return email2;

  }

  function ciniciada(emailc)
  {
    var pro = "welcome";
    firebase.auth().onAuthStateChanged(function(user) {
      if (user) {
        // User is signed in.
        var displayName = user.displayName;
        var email = user.email;
        var emailVerified = user.emailVerified;
        var photoURL = user.photoURL;
        var isAnonymous = user.isAnonymous;
        var uid = user.uid;
        var providerData = user.providerData;
        //document.getElementById("ema").innerHTML = user.email;
        document.querySelector('#salir').addEventListener('click', logout);
        document.querySelector('#salir2').addEventListener('click', logout);

        if(emailVerified==true){
        }

        else {
          firebase.auth().signOut()
          .catch(function(error){
            console.log(error);
          });
        }
        // ...
      } else {
        // User is signed out.
        // ...
        console.log("Error de logueo");
        window.location.href="loginlic.html";
      }
    });
    $(pro).appendTo('#gfd');
    $('#ema').val(pro);
  }

  function iniciarcc(){
    var nombrec = "";
    var emailc = "";
    var contrac = "";
    var contracc = "";
    nombrec = document.getElementById('namec').value;
    emailc = document.getElementById('emailc').value;
    contrac = document.getElementById('passc').value;
    contracc = document.getElementById('passcc').value;
    var mcontra = contrac.toLowerCase();

    var alfa=0;

    for (var n = 0; n < contrac.length; n++) {
      if (contrac[n]=="0" || contrac[n]=="1" || contrac[n]=="2" || contrac[n]=="3" || contrac[n]=="4" || contrac[n]=="5" || contrac[n]=="6" || contrac[n]=="7" || contrac[n]=="8" || contrac[n]=="9" || contrac[n]=="." || contrac[n]=="-" || contrac[n]=="_") {
        alfa++;
      }
    }

    if(contrac==contracc && contrac.length>7 && contrac!=mcontra && alfa>0)
    {

      auth.createUserWithEmailAndPassword(emailc, contrac).catch(function(){
        var error = "An account with this email has already been created";
        alert(error);
        window.location.href = "cc.html";
      })
      .then(function()
      {
        var postData = {
          nombre: nombrec,
          contra: contrac,
          email: emailc.toLowerCase(),
          hab_m_b: "0",
          hab_m_c: "0",
          hab_r_b: "0",
          hab_r_c: "0",
        };

        var newPostKey = firebase.database().ref().child('posts').push().key;
        var updates = {};
        updates['/Clientes/' + newPostKey] = postData;

        db.ref().update(updates);
        var user = firebase.auth().currentUser;
        user.sendEmailVerification().then(function() {
          var mensajev="To confirm the account, please check the email";
          alert(mensajev);
          // Email sent.
        }).catch(function(error) {
        // An error happened.
        });
      });

      setTimeout(function(){
      //do what you need here
        logout();
      }, 3000);
    }

    else if (contrac.length<=7 && contrac==contracc || contrac==mcontra || alfa==0) {
      var errorcarac ="the password must have at least one capital letter and 8 or more characters";
      document.getElementById("errorc").innerHTML = errorcarac.toString();
    }

    else {
      var errorcontra ="the password is not valid";
      document.getElementById("errorc").innerHTML = errorcontra.toString();
    }
  }

  function logout(){
    firebase.auth().signOut()
    .then(function(){
      window.location.href = "index.html";
    })
    .catch(function(error){
      console.log(error);
    });
  }

  function mantener(){
    firebase.auth().onAuthStateChanged(function(user) {
      if (user) {
         //User is signed in.
        var displayName = user.displayName;
        var email = user.email;
        var emailVerified = user.emailVerified;
        var photoURL = user.photoURL;
        var isAnonymous = user.isAnonymous;
        var uid = user.uid;
        var providerData = user.providerData;
        window.location.href = "estado.html";
      }

      else {
       window.location.href = "loginlic.html";
      }
    });
  }

  function mantenerlic(){
    firebase.auth().onAuthStateChanged(function(user) {
      if (user) {
         //User is signed in.
        var displayName = user.displayName;
        var email = user.email;
        var emailVerified = user.emailVerified;
        var photoURL = user.photoURL;
        var isAnonymous = user.isAnonymous;
        var uid = user.uid;
        var providerData = user.providerData;
        window.location.href = "license.html";
      }

      else {
       window.location.href = "loginlic.html";
      }
    });
  }

  function reset_contra(){
    var emailAddress = document.getElementById('contras').value;

    auth.sendPasswordResetEmail(emailAddress).then(function() {
      var mensaje="Please check the email you have entered";
      alert(mensaje);
      window.location.href = "index.html";
    }).catch(function(error) {
      // An error happened.
      var errorcor="The email entered is not assigned to the page";
      alert(errorcor);
    });
  }

  /* ésto se ejecuta cuando la web está cargada */

});
