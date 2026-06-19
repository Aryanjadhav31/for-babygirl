const container = document.querySelector(".container");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");
const btnGrp = document.querySelector(".btn-group");

let currentStep = 0;

// Helper function to update UI
function updateUI(step) {
    // Reset yes button position
    yesBtn.style.position = 'absolute';
    yesBtn.classList.remove('move-mode');
    
    if (step === 0) {
        question.innerHTML = "Suno naa!!";
        gif.src = "images/cute.gif";
        gif.style.height = "";
        gif.style.width = "";
        yesBtn.innerHTML = "Bolo";
        noBtn.innerHTML = "No";
        yesBtn.style.display = "inline-flex";
        noBtn.style.display = "inline-flex";
        yesBtn.style.marginLeft = "-200px";
        noBtn.style.marginRight = "-200px";
        yesBtn.style.position = "absolute";
        noBtn.style.position = "absolute";
    } 
    else if (step === 1) {
        question.innerHTML = "I'm SORRY 😔";
        gif.src = "images/sorry.png";
        gif.style.height = "300px";
        gif.style.width = "400px";
        yesBtn.innerHTML = "Accha thik hai";
        noBtn.innerHTML = "No";
        yesBtn.style.display = "inline-flex";
        noBtn.style.display = "inline-flex";
    }
    else if (step === 2) {
        question.innerHTML = "Hehehe!! I knew It 😍";
        gif.src = "images/love.gif";
        gif.style.height = "300px";
        gif.style.width = "400px";
        yesBtn.style.display = "none";
        noBtn.style.display = "none";
    }
    else if (step === 3) {
        question.innerHTML = "Soch lo acche se! 🤔";
        gif.src = "images/download.gif";
        gif.style.height = "300px";
        gif.style.width = "400px";
        yesBtn.innerHTML = "Accha thik hai";
        noBtn.innerHTML = "Nahi Sochna";
        yesBtn.style.display = "inline-flex";
        noBtn.style.display = "inline-flex";
    }
    else if (step === 4) {
        question.innerHTML = "Hehehe, I knew it! 🥰";
        gif.src = "images/love.gif";
        gif.style.height = "300px";
        gif.style.width = "400px";
        yesBtn.style.display = "none";
        noBtn.style.display = "none";
    }
    else if (step === 5) {
        question.innerHTML = "Ak baar ar soch lo 😢";
        gif.src = "images/sadlife.gif";
        gif.style.height = "300px";
        gif.style.width = "400px";
        yesBtn.innerHTML = "Chalo maan gai";
        noBtn.innerHTML = "Final no";
        yesBtn.style.display = "inline-flex";
        noBtn.style.display = "inline-flex";
    }
    else if (step === 6) {
        question.innerHTML = "Hehehe, I knew it! 🥰";
        gif.src = "images/love.gif";
        gif.style.height = "300px";
        gif.style.width = "400px";
        yesBtn.style.display = "none";
        noBtn.style.display = "none";
    }
    else if (step === 7) {
        question.innerHTML = "Manja nah! kitna bhav khayegi Yes bol do naa..😤";
        gif.src = "images/run.gif";
        gif.style.height = "300px";
        gif.style.width = "400px";
        yesBtn.innerHTML = "No";
        noBtn.innerHTML = "Yes";
        yesBtn.style.display = "inline-flex";
        noBtn.style.display = "inline-flex";
        // Enable moving effect for yes button
        yesBtn.classList.add('move-mode');
    }
    else if (step === 8) {
        question.innerHTML = "Hehehe, I knew it! 🥰";
        gif.src = "images/love.gif";
        gif.style.height = "300px";
        gif.style.width = "400px";
        yesBtn.style.display = "none";
        noBtn.style.display = "none";
    }
}

// Handle Yes button click
function handleYes() {
    if (currentStep === 0) {
        currentStep = 1;
        updateUI(currentStep);
    }
    else if (currentStep === 1) {
        currentStep = 2;
        updateUI(currentStep);
    }
    else if (currentStep === 3) {
        currentStep = 4;
        updateUI(currentStep);
    }
    else if (currentStep === 5) {
        currentStep = 6;
        updateUI(currentStep);
    }
    else if (currentStep === 7) {
        // Do nothing - this button is "No" in this step
        // Just the hover effect works
    }
}

// Handle No button click
function handleNo() {
    if (currentStep === 0) {
        // Do nothing on initial No
        return;
    }
    else if (currentStep === 1) {
        currentStep = 3;
        updateUI(currentStep);
    }
    else if (currentStep === 3) {
        currentStep = 5;
        updateUI(currentStep);
    }
    else if (currentStep === 5) {
        currentStep = 7;
        updateUI(currentStep);
    }
    else if (currentStep === 7) {
        currentStep = 8;
        updateUI(currentStep);
    }
}

// Mouse hover effect for yes button (moving randomly)
yesBtn.addEventListener("mouseover", function() {
    if (currentStep === 7) {
        const yesBtnRect = yesBtn.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        
        // Get container dimensions
        const containerWidth = containerRect.width;
        const containerHeight = containerRect.height;
        const btnWidth = yesBtnRect.width;
        const btnHeight = yesBtnRect.height;
        const margin = 30;
        
        // Calculate max positions within container
        let maxX = containerWidth - btnWidth - margin;
        let maxY = containerHeight - btnHeight - margin;
        
        // Ensure minimum space
        if (maxX < 20) maxX = 20;
        if (maxY < 20) maxY = 20;
        
        // Generate random position
        const randomX = Math.floor(Math.random() * maxX) + margin;
        const randomY = Math.floor(Math.random() * maxY) + margin;
        
        // Apply position
        yesBtn.style.left = randomX + "px";
        yesBtn.style.top = randomY + "px";
        yesBtn.style.marginLeft = "0";
        yesBtn.style.marginRight = "0";
        yesBtn.style.position = "absolute";
        yesBtn.style.zIndex = "999";
    }
});

// Click event listeners
yesBtn.addEventListener("click", handleYes);
noBtn.addEventListener("click", handleNo);

// Initialize the UI
updateUI(0);