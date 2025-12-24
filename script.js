let ans="";
	function append(value){
	// document.getElementById("display").value+=value;
	display.value=display.value+value;
}
   function CleanAll(){
   display.value=" ";
   displayAns.value=" ";
   }
   function DelOne(){
	display.value=display.value.slice(0,-1);
	displayAns.value=display.value.slice(0,-1);

   }
    function SciNot(){
	display.value+="e";
	displayAns.value+="e";
   }
   function ANS(){
    displayAns.value+=ans;
   }
  
   function EqualSign(){
	ans=eval(display.value);


    displayAns.value=ans;
   }
   document.addEventListener("keydown",function(e){
    let k=e.key;
    //user inputs 1234567890/*
    if("1234567890/*-.+()".includes(k)){
      display.value+=k
    }
    if(k==="Enter"){
        displayAns.value=eval(display.value);
    }
    if(k==="Backspace"){
        display.value=display.value.slice(0,-1);
        displayAns.value=" ";
        //    displayAns.value=display.value.slice(0,-1);
    }
    if(k==="Escape"){
        display.value="";
        displayAns.value="";

    }
   });
//    function sin(){
//     let value=document.getElementById("display").value;
//     document.getElementById("display").value=Math.sin(value*Math.PI/180);
//    }
// function sin() {
//     display.value="sin(";
//         // let value = document.getElementById("display").value;
//         document.getElementById("display").value = Math.sin(value * Math.PI / 180);
//     }
