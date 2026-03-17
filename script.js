   
   // Target the 'canvas' by Id and use getContext to
   //   create a 2d drawing context for creating the image
   const canvas = document.getElementById("canvas");
    const ctx = canvas.getContext("2d");

   // Set the width and height to the inner bounds of the window
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Create the alphanumeric characters for the 'Matrix' effect
    const letters = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const fontSize = 18;
    const columns = Math.floor(canvas.width / fontSize); // Allow it to be responsive by calculating how many columns will fit
    
    // Randomly select where the Strings will appear
    let drops = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * canvas.height / fontSize;
    }

    // Draw a semi-transparent rectangle of the entire screen
    function animate() {
      ctx.fillStyle = "rgba(0, 0, 0, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Set the text to a bright colour with px monospace for a 'Matrix' like look
      ctx.fillStyle = "lime";
      ctx.font = fontSize + "px monospace";

    // Draw the random characters from 'letters' and slowly move down the page while creating new lines of text
      for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        drops[i]++;

        // Once you reach the bottom of the page, restart at the top
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.97) {
          drops[i] = 0;
        }
      }
      // Do all of this inside of an infinite loop 
      requestAnimationFrame(animate);
    }
    // This is the 'starter' call, to begin the animation
    animate();

    // Allow the column width/height to change if the user changes the viewport size
    window.addEventListener("resize", function () {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });