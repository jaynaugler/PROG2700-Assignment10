// Matrix Code

// Target the 'canvas' by Id and use getContext to
//   create a 2d drawing context for creating the image
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Set the width and height to the inner bounds of the window
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Create the alphanumeric characters for the 'Matrix' effect
const letters = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const fontSize = 18; // Sets the size of the text in pixels and determines the spacing between columns/rows
const columns = Math.floor(canvas.width / fontSize); // Allow it to be responsive by calculating how many columns will fit

// Randomly select where the Strings will appear
let drops = []; // The drops array stores the current Y-coordinate (or row number) for each individual column on the screen
for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * canvas.height / fontSize;
}

// Draw a semi-transparent black rectangle over the entire canvas on every frame.
// This doesn't completely erase the previous frame (which is what creates the fading visual "trail" effect behind the letters.)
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



function showMatrix() {
    // Hide the map
    const map = document.querySelector('#outerContainerMap');
    map.style.display = 'none';

    // Start the loop 
    animate();

    // Add Matrix body styling
    document.body.style.margin = "0";
    document.body.style.overflow = "hidden";
    document.body.style.backgroundColor = "black";

    // Select the canvas and make it visible
    const canvas = document.querySelector('canvas');
    canvas.style.display = 'block';
    // Add a small animation to ease in the Matrix rain effect
    canvas.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1000, fill: 'forwards' });
}

// Allow the column width/height to change if the user changes the viewport size
window.addEventListener("resize", function () {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// World Map Code
document.addEventListener('DOMContentLoaded', function () {
    const continentInfo = {
        'north-america': {
            continent: 'North America',
            river: 'Mississippi River',
            mountain: 'Denali',
            landmarks: 'Grand Canyon, Statue of Liberty, Niagara Falls'
        },
        'south-america': {
            continent: 'South America',
            river: 'Amazon River',
            mountain: 'Aconcagua',
            landmarks: 'Machu Picchu, Galapagos Islands'
        },
        'europe': {
            continent: 'Europe',
            river: 'Danube River',
            mountain: 'Mont Blanc',
            landmarks: 'Eiffel Tower, Colosseum, Acropolis of Athens'
        },
        'africa': {
            continent: 'Africa',
            river: 'Nile River',
            mountain: 'Mount Kilimanjaro',
            landmarks: 'Sphinx, Table Mountain'
        },
        'asia': {
            continent: 'Asia',
            river: 'Yangtze River',
            mountain: 'Mount Everest',
            landmarks: 'Great Wall of China, Petra'
        },
        'australia-and-oceania': {
            continent: 'Australia and Oceania',
            river: 'Murray River',
            mountain: 'Mount Kosciuszko',
            landmarks: 'Sydney Opera House, Great Barrier Reef, Uluru'
        }
    };

    function displayContinentInfo(continentId) {
        // Check if it's north-america, and fire off the Matrix effect if so
        if (continentId === 'north-america') {
            showMatrix();
            return; // Stop the function here so it doesn't show the alert
        }
        const info = continentInfo[continentId];
        if (info) {
            alert(`Continent: ${info.continent}\nRiver: ${info.river}\nMountain: ${info.mountain}\nLandmarks: ${info.landmarks}`);
        } else {
            alert('Information not available');
        }
    }

    document.querySelectorAll('area').forEach(area => {
        area.addEventListener('click', function () {
            const continentId = this.id;
            displayContinentInfo(continentId);
        });
    });

    const discoverLocationButton = document.getElementById('discoverLocation');

    discoverLocationButton.addEventListener('click', () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;
                console.log(latitude.toFixed(0), longitude.toFixed(0));
                const continentId = determineContinentByGeo(latitude.toFixed(0), longitude.toFixed(0));
                displayContinentInfo(continentId);
            }, (error) => {
                alert("Error obtaining geolocation: " + error.message);
            });
        } else {
            alert("Geolocation is not supported by your browser.");
        }
    });

    function determineContinentByGeo(latitude, longitude) {
        if (latitude > 35 && longitude > -10 && longitude < 40) {
            return 'europe';
        } else if (latitude < 0 && longitude > -80 && longitude < -34) {
            return 'south-america';
        } else if (latitude > 0 && longitude > -130 && longitude < -60) {
            return 'north-america';
        } else if (latitude > 5 && latitude < 60 && longitude > 40 && longitude < 180) {
            return 'asia';
        } else if (latitude > -35 && latitude < 35 && longitude > 10 && longitude < 50) {
            return 'africa';
        } else if (latitude < -10 && longitude > 110 && longitude < 180) {
            return 'australia-and-oceania';
        }
        alert("Continent could not be determined based on your location.");
        return null; // Fallback for locations not covered
    }
});