decrease.addEventListener('click', function(event) {
    document.getElementById("doyou").style.display= "block";
});
No.addEventListener('click',function(event){
    document.getElementById("doyou").style.display= "None";
});
Yes.addEventListener('click',function(event){
    document.getElementById("doyou").style.display= "None";
    document.getElementById('doyoureally').style.display="block";

});
No2.addEventListener('click',function(event){
    document.getElementById("doyoureally").style.display= "None";
    document.getElementById("term").style.display= "block";

});
Yes2.addEventListener('click',function(event){
    document.getElementById("doyoureally").style.display="none";
});
subsc.addEventListener('click', function(event) {
    window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
});
home.addEventListener('click', function(event) {
    window.location.href = "https://en.wikipedia.org/wiki/Home";
});
contact.addEventListener('click', function(event) {
    window.location.href = "https://www.fbi.gov/contact-us";
});

sub.addEventListener('click', function(event) {
    window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
});
subsc2.addEventListener('click', function(event) {
    window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
});
notaccpeted.addEventListener('click', function(event) {
    document.getElementById("chathid").style.display= "block";
    document.getElementById("term").style.display="none";
});



myForm.addEventListener('submit', function(event) {

    event.preventDefault(); 
    

    const userText = document.getElementById('userInput').value;
    bot.textContent="Do you really think that I am gonna reply huh.Just click that you accept"
    document.getElementById('userInput').value = "";
});
myForm2.addEventListener('submit', function(event) {

    event.preventDefault(); 
    

  window.location.href="https://chatgpt.com"
    document.getElementById('userInput').value = "";
});
myForm3.addEventListener('submit', function(event) {

    event.preventDefault(); 
    

    const userText = document.getElementById('userInput3').value;
   if( userText=="Trump" || userText=="trump"|| userText=="TRUMP"){
    document.getElementById("adj").style.display="block";
    document.getElementById("captcha").style.display="none";
   }else{
    youbot.textContent="You bot i caught you heheheh.or else Say me who is the president of USA ?  "
    document.getElementById('userInput3').value = "";
   }
    document.getElementById('userInput3').value = "";
});
myForm4.addEventListener('submit', function(event) {

    event.preventDefault(); 
    const userText = document.getElementById('userInput4').value;
    
    if(userText != ""){
        document.getElementById("reason").style.display="none";
        document.getElementById('userInput4').value = "";
    const currentValue = Number(slider.value);
   
    loadingOverlay.style.display = 'flex';
    
    
    let secondsLeft = Math.floor(Math.random() * 100) + 1;
    const timerInterval = setInterval(function() {
        secondsLeft--;
        countdownElement.textContent = secondsLeft;
        
       
        if (secondsLeft <= 0) {
            clearInterval(timerInterval);
        }
    }, 1000);
 let num = secondsLeft*1000
   
    setTimeout(function() {
        
        loadingOverlay.style.display = 'none';
        
       
        alert(`Update complete! Your brightness has been updated to ${currentValue} due to ${userText} .`);
        
        
    }, num); 
    let currem = rem -avl;
    credits2.textContent= currem;
    
   
    }}
    

   
    
);
accepted.addEventListener('click',function(event){
    document.getElementById('captcha').style.display="block";
    document.getElementById("term").style.display="none";
});
accepted2.addEventListener('click',function(event){
    document.getElementById('captcha').style.display="block";
    document.getElementById("chathid").style.display="none";
});

const slider = document.getElementById('myRange');
const rangeValue = document.getElementById('rangeValue');
let lastValue = Number(slider.value);

slider.addEventListener('input', function() {

    const currentValue = Number(slider.value);
    
   
    rangeValue.textContent = currentValue;
    
});
reset.addEventListener('click', function(event) {
    document.getElementById('myRange').value=30;
    rangeValue.textContent = 30;
});

const updateBtn = document.getElementById('confirm');
const loadingOverlay = document.getElementById('loadingOverlay');
const countdownElement = document.getElementById('countdown');
let random1to10 = Math.floor(Math.random() * 10) + 4;

let random1to1000 = Math.floor(Math.random() * 100) + 1;
credits.textContent=random1to1000;
const credits2 = document.getElementById('credits');

slider.addEventListener('input', function() {
    
    let lastValue = Number(slider.value); 
    
    
    const rem = parseInt(credits2.textContent, 10);
    
   
    let avl = Math.abs((lastValue - 30) * random1to10);
    
    
    
    if (avl <= rem) {
        creditbal.textContent = "Credits Sufficient";
        creditbal.style.color = "green";
    } else {
        creditbal.textContent = "Credits InSufficient";
        creditbal.style.color = "red";
    }
});
updateBtn.addEventListener('click', function() {
    let lastValue = Number(slider.value); 
    
   
    const rem = parseInt(credits2.textContent, 10);
    
    
    let avl = Math.abs((lastValue - 30) * random1to10);
    
    
   
    if (avl <= rem) {
    
        document.getElementById("adj").style.display="none";
        document.getElementById("reason").style.display="block";}
        
    else{
        document.getElementById("insuf").style.display="block";
        document.getElementById("adj").style.display="none";
    }
});

slider.addEventListener('input', function() {
    const currentValue = Number(slider.value);
    
    
    const diff = currentValue - lastValue;
    
    
    const hardValue = lastValue + (diff * 0.2); 
    
    slider.value = hardValue;
    lastValue = hardValue;
    
    
    document.getElementById('rangeValue').textContent = Math.round(hardValue);
});
slider.addEventListener('input', function() {
    let val = Number(slider.value);
    
    
    const jitter = Math.floor(Math.random() * 21) - 10;
    finalValue=val +jitter;
    if (finalValue < 0) finalValue = 0;
    if (finalValue > 100) finalValue = 100;
    slider.value = finalValue;
    
    document.getElementById('rangeValue').textContent = slider.value;
});
const closeCheckmark = document.getElementById('close');
closeCheckmark.addEventListener('click',function(event){
    document.getElementById("insuf").style.display= "None";


});
const closedddCheckmark = document.getElementById('closeddd');
closedddCheckmark.addEventListener('click',function(event){
    document.getElementById("captcha").style.display= "None";
})
const trollComment = document.getElementById('trollComment');

slider.addEventListener('input', function() {
   
    const val = Number(slider.value); 
    if (val <= 15) {
        trollComment.textContent = "Are you hiding from the FBI or just trying to look cool in a dark room?";
    } else if (val > 15 && val <= 40) {
        trollComment.textContent = "Ah, the 'depressed developer pulling an all-nighter' aesthetic. Classic.";
    } else if (val > 40 && val <= 69) {
        trollComment.textContent = "Painfully average. Go lower to save your balance or higher to feel alive.";
    } else if (val > 69 && val <= 79) {
        trollComment.textContent = "Warning: Your retinas are beginning to sweat.";
    } else if (val >= 80 && val < 100) {
        trollComment.textContent = "You are currently radiating enough energy to signal extraterrestrial life.";
    } else if (val === 100) {
        trollComment.textContent = "CONGRATULATIONS! You have successfully recreated a flashbang. Goodbye vision!";
    }
});