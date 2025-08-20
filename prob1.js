function validation(){
    m=parseInt(prompt("Enter Marks:"));
    if(m<0 || m>100)
       alert("YOU ENTERED UNVALID MARKS!!!"); 
    else
        pof();

}

function pof(){
    if(m<50){
        document.writeln(======= You are FAILED in this examination =======);
        
    }
    else
        {
        grade();
        document.writeln(======= You PASSED this examination ========);
        }
    
}
function grade(){
if(m>=91 && m<=100)
    grade="A+" ;
else if (m>=81 && m<=90)
    grade="A";
else if(m>=71 && m<=80)
    grade="B+";
else if(m>=61 && m<=70)
    grade="B";
else if(m>=51 && m<=60)
    grade="C";
else
    grade="F";


switch(grade)
  {  
    case "A+":
        document.writeln("Outstanding!");
    case "A":
        document.writeln("Excellent!");
    case "B+":
        document.writeln("Very Good!");
    case "B":
        document.writeln("Very Good!");
    case "C":
        document.writeln(" Keep Improving!");
    case "F":
        document.writeln("Bounce Back Stronger!");
  }
}