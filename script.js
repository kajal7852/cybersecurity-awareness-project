function togglePassword(){
    let pass=document.getElementById("password");

    if(pass.type==="password"){
        pass.type="text";
    }
    else{
        pass.type="password";
    }
}

document
.getElementById("password")
.addEventListener("input",function(){

    let value=this.value;
    let strength=document.getElementById("strength");

    if(value.length<6){
        strength.innerHTML="Weak";
    }
    else if(value.length<10){
        strength.innerHTML="Medium";
    }
    else{
        strength.innerHTML="Strong";
    }
});

document
.getElementById("loginBtn")
.addEventListener("click",function(){

    alert(
    "Cybersecurity Awareness Simulation\n\nAlways verify websites before entering credentials."
    );

});
function closeModal(){

document
.getElementById("awarenessModal")
.style.display="none";

document
.getElementById("feedbackSection")
.style.display="block";

}