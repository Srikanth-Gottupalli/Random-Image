console.log("welcome project");
alert("Are you agree?");

function changeImage() {
    let img = document.getElementById("randomImage");
    
    // Fade out
    img.style.opacity = 0;

    setTimeout(() => {
        // Change image after fade out
        img.src = "https://picsum.photos/300?random=" + Date.now();

        // Fade in
        img.style.opacity = 1;
    }, 500); // Wait for fade-out to complete
}

// Change image every 2 seconds
setInterval(changeImage, 1000);