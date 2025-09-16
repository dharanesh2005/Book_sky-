var ppo=document.querySelector(".popup-overlay")
var ppb=document.querySelector(".popup-box")
var addbtn=document.getElementById("add-pp")
addbtn.addEventListener("click",function(){
    ppo.style.display="block"
    ppb.style.display="block"
})
var clbtn=document.getElementById("cancel-ppup")
clbtn.addEventListener("click",function(event){
    event.preventDefault()
    ppo.style.display="none"
    ppb.style.display="none"
})
// "container","add-book","book-title-input","book-author-input","des-input"
var cnt=document.querySelector(".container")
var adbook=document.getElementById("add-book")
var boktitle=document.getElementById("book-title-input")
var bokathor=document.getElementById("book-author-input")
var des=document.getElementById("des-input")

adbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${boktitle.value}</h2>
    <h5>${bokathor.value}</h5>
    <p>${des.value}</p>
    <button onclick="dlt(event)">Delete</button>`
    cnt.append(div)
    ppo.style.display="none"
    ppb.style.display="none"
})
function dlt(event){
    event.target.parentElement.remove()
}