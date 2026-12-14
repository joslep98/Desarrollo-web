var botonElement = document.getElementById("botoni");
var botonElement2;
var pElement = document.getElementById("areaContador");
var contador = 0;
let nombre;

var z=window.location.pathname;



console.log("z "+z)
for (var i = 0; i < z.length; i++) {
  if (z[i]=="/") {
    j=i;
  }
}
dirrec=z.substring(0,j);
console.log("direc "+dirrec)
if(window.location.pathname == dirrec+"/index.html" || window.location.pathname == "/"){
document.querySelector('#botoni').addEventListener('click', ingresar);

botonElement.onclick = function () {
    contador++;
    pElement.textContent = "intentos: "+contador;

    if(contador==5){
        alert("El numero de intentos se ha sobrepasado, espere 30 segundo")
        document.getElementById('botoni').disabled = true;
        setTimeout(() => {
            console.log("entró")
            document.getElementById('botoni').disabled = false;
            contador=0;

            pElement.textContent = "intentos: "+contador;
          }, "30000")
        
    }
}
}


function ingresar(){
    let count = 0;
    

    let listausu = ['Jose','Jos7654','Jesus','FGRT%&gjhd','Ivan','G_tr$3wer'];

    nombre = document.getElementById("name").value;
    let password = document.getElementById("contra").value;
    let vari = 0;
    let varj = 0;
    let x;

    for (let i=0;i<=2;i++){

        if(nombre== listausu[2*i] && password== listausu[2*i+1] && vari==0){
            vari=1
                console.log("logueo");
                localStorage.setItem('nombre',JSON.stringify(nombre));
                window.location.href = "public/logueo.html"
                i=3;
                return nombre;
        }

        else if((nombre!= listausu[2*i] || password!= listausu[2*i+1]) && i==2){
                count=count+1;
                console.log(count);

        }
    }
}


if(window.location.pathname == dirrec+"/logueo.html"){
    console.log("____")
    ciniciada();
  }

function ciniciada(){

    let nombre = JSON.parse(localStorage.getItem('nombre'));
    let listaacc = ["Oficina1","Oficina2","Oficina3","Auditorio","Azotea","Area_de_descanso","Cafeteria","Parqueadero1","Parqueadero2","Sala_de_reuniones"];
    let listajos = ["Oficina1","Auditorio","Azotea","Parqueadero1"];
    let listajes = ["Oficina2","Azotea","Parqueadero2","Sala_de_reuniones"];
    let listaiva = ["Oficina3","Cafeteria","Area_de_descanso"];


    var botonElement2;
    
    if(nombre=="Jose"){
        let dato=0;
        let dato1;

        document.getElementById('respuesta').innerHTML = "Bienvenido " + nombre;
        for (let j=0;j<listaacc.length;j++){

            botonElement2 = document.getElementById(listaacc[j]);

            botonElement2.onclick = function () {
            dato1=listaacc[j]
            dato=0;


            for (let i=0;i<listajos.length;i++){

                    if(listajos[i]==dato1){
                        alert("El usuario " +nombre +" tiene acceso a: "+dato1)
                        dato=1;
                    }

            }

            if (dato==0){
                alert("El usuario " +nombre +" no tiene acceso a este lugar") 
            }
        }
    }
    }

    else if(nombre=="Jesus"){
        let dato=0;
        let dato1;

        document.getElementById('respuesta').innerHTML = "Bienvenido " + nombre;
        for (let j=0;j<listaacc.length;j++){

            botonElement2 = document.getElementById(listaacc[j]);

            botonElement2.onclick = function () {
            dato1=listaacc[j]
            dato=0;


            for (let i=0;i<listajes.length;i++){

                    if(listajes[i]==dato1){
                        alert("El usuario " +nombre +" tiene acceso a: "+dato1)
                        dato=1;
                    }

            }

            if (dato==0){
                alert("El usuario " +nombre +" no tiene acceso a este lugar") 
            }
        }
    }
    }

    else if(nombre=="Ivan"){
        let dato=0;
        let dato1;
        console.log("Bienvenido")
        document.getElementById('respuesta').innerHTML = "Bienvenido " + nombre;
        for (let j=0;j<listaacc.length;j++){

            botonElement2 = document.getElementById(listaacc[j]);

            botonElement2.onclick = function () {
            dato1=listaacc[j]
            dato=0;


            for (let i=0;i<listaiva.length;i++){

                    if(listaiva[i]==dato1){
                        alert("El usuario " +nombre +" tiene acceso a: "+dato1)
                        dato=1;
                    }

            }

            if (dato==0){
                alert("El usuario " +nombre +" no tiene acceso a este lugar") 
            }
        }
    }
    }
}