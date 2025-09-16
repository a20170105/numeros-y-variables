document.writeln("<h1>CLASE 2: BUCLES EN JS </h1>")
document.writeln("FUNCION FOR <br>")

for (let i=1;i<=5;i++){
    document.writeln("Hola #"+i+"<br>")
}
document.writeln("<br> Juan 23 veces")
for (let i=1;i<=23;i++){
    document.writeln("Juan23 #"+i+"<br>")
}
document.writeln("<br> Todos los numeros de 2 cifras")
for (let i=10;i<=99;i++){
    document.writeln(i)
}
document.writeln("<br> Numeros pares menores a 100 <br>")
for (let i=0;i<=100;i= i+2){
    document.writeln(i)
}
document.writeln("<br> Numeros inpares menores a 100 <br>")
for (let i=1;i<=100;i= i+2){
    document.writeln(i)
}
for (let i=0;i<=50;i++){
    if (i%2==0){
        document.writeln(i+"par<br>")
    }else{
         document.writeln(i+"inpar<br>")}
   
}
document.writeln("<br> ejercicio integrador<br>")
document.writeln("10 primeros múltiplos<br>")
let number = parseInt(prompt("ingresa el numero:"))
document.writeln("el numero elegido es"+number+"<br>")
 for (let i=0;i<=10;i=i+1){
    document.writeln(i*number)
 }
