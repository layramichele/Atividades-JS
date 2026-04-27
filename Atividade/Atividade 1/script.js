function tabuada(){
 let n = Number(document.getElementById("num").value)
 let txt=""

 for(let i=0;i<=10;i++){
   txt += n+" x "+i+" = "+(n*i)+"<br>"
 }

 document.getElementById("res").innerHTML = txt
}