//var  document.getElementById("marc2").value=1;
var puntuno=0;
var puntdos=0;

function juegouno(){
    var lanzaruno = document.getElementById('botonuno');
    lanzaruno.addEventListener("click", lanzar1p)
    barraunomov();           
    function lanzar1p(){
        cluno=cluno+1;
    }
}

function juegodos(){
    var lanzardos = document.getElementById('botonuno');
    lanzardos.addEventListener("click", lanzar2p)
    barradosmov();          
    function lanzar2p(){
        cldos=cldos+1;
    }
}

function balonunopunto() {
    var img2 = document.getElementById('img2');
    var xa=151;
    var ya=291;
        setInterval(() => {
            if (xa<=380 && xa>=151 && ya<=291 && ya>=-138){
                xa = xa+1;
                ya = ya-1;
                img2.style.left = xa +"px"
                img2.style.top = ya +"px"
            }
            if (xa<=450 && xa>=380 && ya<=291 && ya>=-138){
                xa = xa+1;
                ya = ya-0.5;
                img2.style.left = xa +"px"
                img2.style.top = ya +"px"
            }
            if (xa<=520 && xa>=450 && ya<=291 && ya>=-138){
                xa = xa+1;
                ya = ya-0;
                img2.style.left = xa +"px"
                img2.style.top = ya +"px"
            }
            if (xa<=585 && xa>=520 && ya<=291 && ya>=-138){
                xa = xa+1;
                ya = ya+0.5;
                img2.style.left = xa +"px"
                img2.style.top = ya +"px"
            }
                while(xa==585){
                    document.getElementById("audioa").play()
                    xa=150;
                    ya=291;
                    puntuno = puntuno+1;
                    img2.style.left= xa+"px"
                    img2.style.top= ya+"px"
                    document.getElementById("marc1").value=puntuno;
                }
                                }, 1);
    }

function balondospunto() {
    var img3 = document.getElementById('img3');
    var xb=580;
    var yb=290;
        setInterval(() => {
            if (xb<=580 && xb>=351 && yb<=291 && yb>=-138){
                xb = xb-1;
                yb = yb-1;
                img3.style.left = xb +"px"
                img3.style.top = yb +"px"
            }
            if (xb<=351 && xb>=281 && yb<=291 && yb>=-138){
                xb = xb-1;
                yb = yb-0.5;
                img3.style.left = xb +"px"
                img3.style.top = yb +"px"
            }
            if (xb<=281 && xb>=211 && yb<=291 && yb>=-138){
                xb = xb-1;
                yb = yb-0;
                img3.style.left = xb +"px"
                img3.style.top = yb +"px"
            }
            if (xb<=211 && xb>=145 && yb<=291 && yb>=-138){
                xb = xb-1;
                yb = yb+0.5;
                img3.style.left = xb +"px"
                img3.style.top = yb +"px"
            }
                while(xb==145){
                    document.getElementById("audioa").play()
                    xb=581;
                    yb=290;
                    puntdos = puntdos+1;
                    img3.style.left= xb+"px"
                    img3.style.top= yb+"px"
                    document.getElementById("marc2").value=puntdos;
                }
                                }, 1);
    }

    function balonunobajo() {
        var img2 = document.getElementById('img2');
        var xd=151;
        var yd=291;
            setInterval(() => {
                if (xd<=380 && xd>=151 && yd<=291 && yd>=-138){
                    xd = xd+0.8;
                    yd = yd-0.3;
                    img2.style.left = xd +"px"
                    img2.style.top = yd +"px"
                }
                if (xd<=450 && xd>=380 && yd<=291 && yd>=-138){
                    xd = xd+0.9;
                    yd = yd-0.2;
                    img2.style.left = xd +"px"
                    img2.style.top = yd +"px"
                }
                if (xd<=520 && xd>=450 && yd<=291 && yd>=-138){
                    xd = xd+0.7;
                    yd = yd-0;
                    img2.style.left = xd +"px"
                    img2.style.top = yd +"px"
                }
                if (xd<=700 && xd>=520 && yd<=291 && yd>=-138){
                    xd = xd+1;
                    yd = yd+0.3;
                    img2.style.left = xd +"px"
                    img2.style.top = yd +"px"
                }
                    while(xd>=698 && xd<=702){
                        document.getElementById("audiof").play()
                        xd=150;
                        yd=291;
                        img2.style.left= xd+"px"
                        img2.style.top= yd+"px"
                    }
                                    }, 1);
        }

    function balondosbajo() {
        var img3 = document.getElementById('img3');
        var xc=580;
        var yc=290;
            setInterval(() => {
                if (xc<=580 && xc>=351 && yc<=291 && yc>=-138){
                    xc = xc-0.8;
                    yc = yc-0.3;
                    img3.style.left = xc +"px"
                    img3.style.top = yc +"px"
                }
                if (xc<=351 && xc>=281 && yc<=291 && yc>=-138){
                    xc = xc-0.9;
                    yc = yc-0.2;
                    img3.style.left = xc +"px"
                    img3.style.top = yc +"px"
                }
                if (xc<=281 && xc>=211 && yc<=291 && yc>=-138){
                    xc = xc-0.7;
                    yc = yc-0;
                    img3.style.left = xc +"px"
                    img3.style.top = yc +"px"
                }
                if (xc<=211 && xc>=10 && yc<=291 && yc>=-138){
                    xc = xc-1;
                    yc = yc+0.3;
                    img3.style.left = xc +"px"
                    img3.style.top = yc +"px"
                }
                    while(xc>=5 && xc<=12){
                        document.getElementById("audiof").play()
                        xc=581;
                        yc=290;
                        img3.style.left= xc+"px"
                        img3.style.top= yc+"px"
                    }
                                    }, 1);
        }

        function balonunoalto() {
            var img2 = document.getElementById('img2');
            var xe=151;
            var ye=291;
                setInterval(() => {
                    if (xe<=380 && xe>=151 && ye<=291 && ye>=-138){
                        xe = xe+1;
                        ye = ye-1;
                        img2.style.left = xe +"px"
                        img2.style.top = ye +"px"
                    }
                    if (xe<=450 && xe>=380 && ye<=291 && ye>=-138){
                        xe = xe+1;
                        ye = ye-0.6;
                        img2.style.left = xe +"px"
                        img2.style.top = ye +"px"
                    }
                    if (xe<=520 && xe>=450 && ye<=291 && ye>=-138){
                        xe = xe+1;
                        ye = ye-0.2;
                        img2.style.left = xe +"px"
                        img2.style.top = ye +"px"
                    }
                    if (xe<=605 && xe>=520 && ye<=291 && ye>=-138){
                        xe = xe+1;
                        ye = ye-0.1;
                        img2.style.left = xe +"px"
                        img2.style.top = ye +"px"
                    }
                        while(xe>=604 && xe<=606){
                            document.getElementById("audiof").play()
                            xe=150;
                            ye=291;
                            img2.style.left= xe+"px"
                            img2.style.top= ye+"px"
                        }
                                        }, 1);
            }
        
        function balondosalto() {
            var img3 = document.getElementById('img3');
            var xf=580;
            var yf=290;
                setInterval(() => {
                    if (xf<=580 && xf>=351 && yf<=291 && yf>=-138){
                        xf = xf-1;
                        yf = yf-1;
                        img3.style.left = xf +"px"
                        img3.style.top = yf +"px"
                    }
                    if (xf<=351 && xf>=281 && yf<=291 && yf>=-138){
                        xf = xf-1;
                        yf = yf-0.6;
                        img3.style.left = xf +"px"
                        img3.style.top = yf +"px"
                    }
                    if (xf<=281 && xf>=211 && yf<=291 && yf>=-138){
                        xf = xf-1;
                        yf = yf-0.2;
                        img3.style.left = xf +"px"
                        img3.style.top = yf +"px"
                    }
                    if (xf<=211 && xf>=120 && yf<=291 && yf>=-138){
                        xf = xf-1;
                        yf = yf-0.1;
                        img3.style.left = xf +"px"
                        img3.style.top = yf +"px"
                    }
                        while(xf>=119 && xf<=121){
                            document.getElementById("audiof").play()
                            xf=581;
                            yf=290;
                            img3.style.left= xf+"px"
                            img3.style.top= yf+"px"
                        }
                                        }, 1);
            }

            function barraunomov() {
                var img4 = document.getElementById('img4');
                var botonuno = document.getElementById('botonuno');
                var xg=0;
                var yg=446;
                var xh=320;
                var yh=446;
                var clickuno=0;
                var bre=0;
                botonuno.addEventListener("click", contadoruno)
                
                function contadoruno(){
                    clickuno=clickuno+1;
                }

                var intuno =  setInterval(() => {
                        if (xg<=320 && xg>=0){
                            xg = xg+2;
                            yg= yg+0;
                            img4.style.left = xg +"px"
                            img4.style.top = yg +"px"
                            if(clickuno==1){
                                if((xg>=0 && xg<=105)||(xh>=0 && xh<=105)){
                                    clearInterval(intuno);
                                    balonunobajo();
                                    clickuno=0;
                                    }
                                if((xg>=106 && xg<=212)||(xh>=106 && xh<=212)){
                                    clearInterval(intuno);
                                    balonunopunto();
                                    clickuno=0;
                                    }
                                if((xg>=213 && xg<=320)||(xh>=213 && xh<=320)){
                                    clearInterval(intuno);
                                    balonunoalto();
                                    clickuno=0;
                                    }
                                }
                        }
                        if (xg>=315 && xg<=325 && xh>=0){
                            xh = xh-2;
                            yh = yh+0;
                            img4.style.left = xh +"px"
                            img4.style.top = yh +"px"
                            if(clickuno==1){
                                if((xg>=0 && xg<=105)||(xh>=0 && xh<=105)){
                                    clearInterval(intuno);
                                    balonunobajo();
                                    clickuno=0;
                                    }
                                if((xg>=106 && xg<=212)||(xh>=106 && xh<=212)){
                                    clearInterval(intuno);
                                    balonunopunto();
                                    clickuno=0;
                                    }
                                if((xg>=213 && xg<=320)||(xh>=213 && xh<=320)){
                                    clearInterval(intuno);
                                    balonunoalto();
                                    clickuno=0;
                                    }
                            }
                        }
                            while(xh>=-2 && xh<=2 && xg>=315 && xg<=325){
                                xh=320;
                                xg=1;
                                img4.style.left= xg+"px"
                            }
                    }, 1);
                }

                function barradosmov() {
                    var img5 = document.getElementById('img5');
                    var botondos = document.getElementById('botondos');
                    var xi=400;
                    var yi=446;
                    var xj=720;
                    var yj=446;
                    var clickdos=0;
                    botondos.addEventListener("click", contadordos)
                    
                    function contadordos(){
                        clickdos=clickdos+1;
                    }
    
                    var intdos =  setInterval(() => {
                            if (xi<=720 && xi>=400){
                                xi = xi+2;
                                yi= yi+0;
                                img5.style.left = xi +"px"
                                img5.style.top = yi +"px"
                                if(clickdos==1){
                                    if((xi>=400 && xi<=499)||(xj>=400 && xj<=499)){
                                        clearInterval(intdos);
                                        balondosbajo();
                                        clickdos=0;
                                        }
                                    if((xi>=500 && xi<=620)||(xj>=500 && xj<=620)){
                                        clearInterval(intdos);
                                        balondospunto();
                                        clickdos=0;
                                        }
                                    if((xi>=621 && xi<=720)||(xj>=621 && xj<=720)){
                                        clearInterval(intdos);
                                        balondosalto();
                                        clickdos=0;
                                        }
                                }
                            }
                            if (xi>=715 && xi<=725 && xj>=400){
                                xj = xj-2;
                                yj = yj+0;
                                img5.style.left = xj +"px"
                                img5.style.top = yj +"px"
                                if(clickdos==1){
                                    if((xi>=400 && xi<=499)||(xj>=400 && xj<=499)){
                                        clearInterval(intdos);
                                        balondosbajo();
                                        clickdos=0;
                                        }
                                    if((xi>=500 && xi<=620)||(xj>=500 && xj<=620)){
                                        clearInterval(intdos);
                                        balondospunto();
                                        clickdos=0;
                                        }
                                    if((xi>=621 && xi<=720)||(xj>=621 && xj<=720)){
                                        clearInterval(intdos);
                                        balondosalto();
                                        clickdos=0;
                                        }
                                }
                            }
                                while(xj>=399 && xj<=401 && xi>=715 && xi<=725){
                                    xj=720;
                                    xi=400;
                                    img5.style.left= xi+"px"
                                }
                        }, 1);
                    }



function iniciar_WEBCAM(){
    const video = document.getElementById('video');
    const canvas = document.getElementById('canvas');
    const errorMsgElement = document.querySelector('span#errorMsg');
                    
    const constraints = {
        Audio: true,
        video: {width: 170, height: 120}
    };
    async function init(){
        try{
            const stream= await navigator.mediaDevices.getUserMedia(constraints);
            handleSuccess(stream);
        } catch (e){
            errorMsgElement.innerHTML=`navigator.getUserMedia error:${e.toString()}`;
        }
    }

    function handleSuccess(stream){
        window.stream=stream;
        video.srcObject = stream;
    }

    init();
}