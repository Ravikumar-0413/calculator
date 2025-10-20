let btn= document.getElementsByClassName("btn");
let display = document.getElementsByClassName("display");
let str ="";
let btns=["1","2","3","4","5","6","7","8","9","0","%","*","-","+","/"]
for(let i of btn){
    i.onclick = function(){
        let text = i.value;
         if(btns.includes(text)){
            str += text; 
         }else if(text=="AC"){
            str ="";
         }else if(text == "="){
            str = eval(str)
         }else{
           str = str.slice(0,-1)
         }
         display.value = str
        
    }
}