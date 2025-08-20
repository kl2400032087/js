function greet() { 
    alert("Hello! Welcome to JavaScript!"); 
} 
 
function changeBgColor() { 
    document.body.style.backgroundColor = "lightblue"; 
} 
 
function changePara() { 
    let name = document.getElementById("nameInput").value; 
    document.getElementById("namePara").innerText = name || "NO NAME ENTERED"; 
}