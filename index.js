
var randomNumber1=Math.floor(Math.random()*6)+1;

var srcs="dice" + randomNumber1 + ".png";

var imgsrc="images/" + srcs;
var image1=document.querySelectorAll("img")[0];
image1.setAttribute("src", imgsrc);


var randomNumber2=Math.floor(Math.random()*6)+1;
//var imgnum1=randomNumber2;
var srcs1="dice"+randomNumber2+".png";
var imgsrc1="images/" + srcs1;
var image2=document.querySelectorAll("img")[1];
image2.setAttribute("src", imgsrc1);

if(randomNumber1>randomNumber2){
    document.querySelector("h1").innerHTML="🚩Player 1 win!...";
}
else if(randomNumber1<randomNumber2){
     document.querySelector("h1").innerHTML="🚩Player 2 win!...";
}
else{
    document.querySelector("h1").innerHTML="Draw!...";
}