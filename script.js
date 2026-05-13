document.addEventListener("DOMContentLoaded", () => {
    // Dark Mode Toggle
    const themeButton = document.getElementById("theme-button");
    const themeIcon = document.getElementById("theme-icon");

    const toggleDarkMode = () => {
        document.body.classList.toggle("dark-mode");
        themeIcon.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
    };

    if (themeButton) {
        themeButton.onclick = toggleDarkMode;
    }

    // Form Validation and Signature Adding
    function validateForm(event) {
        event.preventDefault();
        let containsErrors = false;
        const petitionInputs = document.getElementById("sign-petition").elements;
        
        // Create person object
        const person = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value
        };

        // Basic length validation
        for (let field in person) {
            if (person[field].length < 2) {
                document.getElementById(field).classList.add('error');
                containsErrors = true;
            } else {
                document.getElementById(field).classList.remove('error');
            }
        }

        // Email specific validation
        if (!person.email.includes(".com")) {
            document.getElementById("email").classList.add('error');
            containsErrors = true;
        }

        // Only add signature if no errors are found
        if (!containsErrors) {
            addSignature(person);
            toggleModal(person);
            // Clear form fields
            for (let i = 0; i < petitionInputs.length; i++) {
                petitionInputs[i].value = "";
            }
        }
    }

    // Function for adding signature
    const addSignature = (person) => {
        const output = document.getElementById("output-content");
        output.textContent = `Name: ${person.name}, Email: ${person.email}, Phone: ${person.phone}`;
    };

    // New variables for scaling the image
    let scaleFactor = 1; // Initial scale factor
    const modalImage = document.querySelector("#thanks-modal img"); // Select the image within the modal

    // Function to scale the image
    const scaleImage = () => {
        // Toggle the scale factor between 1 and 0.8
        scaleFactor = scaleFactor === 1 ? 0.8 : 1;
        // Apply the scale transformation to the image
        modalImage.style.transform = `scale(${scaleFactor})`;
    };

    // New function to toggle the modal
    const toggleModal = (person) => {
        const modal = document.getElementById("thanks-modal");
        const modalContent = document.getElementById("thanks-modal-content");
        
        // Set the modal to display
        modal.style.display = "flex";
        
        // Display a thank you message
        modalContent.textContent = `Thank you so much ${person.name}! For peace!`;

        // Start the scaling animation
        const intervalId = setInterval(scaleImage, 500); // Call scaleImage every 500ms

        // Hide the modal after a few seconds
        setTimeout(() => {
            modal.style.display = "none"; // Hide the modal
            clearInterval(intervalId); // Stop the scaling animation
        }, 4000); // Modal stays for 4 seconds
    };

    // Close modal button functionality
    const closeModalButton = document.getElementById("close-modal-button");
    if (closeModalButton) {
        closeModalButton.addEventListener("click", () => {
            const modal = document.getElementById("thanks-modal");
            modal.style.display = "none"; // Hide the modal when button is clicked
        });
    }

    // Attach the validateForm function to the "Sign Now" button
    const submit = document.getElementById("submit");
    if (submit) {
        submit.addEventListener("click", validateForm);
    }
});
//animations
let animation = {
    revealDistance: 150,
    initialOpacity: 0, 
    transitionDelay: 0,
    transitionDuration: '2s',
    transitionProperty: 'all',
    transitionTimingFunction: 'ease',
}
const revealableContainers = document.querySelectorAll(".revealable");
const reveal = () => {
    for(let i=0; i<revealableContainers.length; i++){
        let windowHeight = window.innerHeight;
        let topOfRevealableContainer = revealableContainers[i].getBoundingClientRect().top;
        if (topOfRevealableContainer < windowHeight - animation.revealDistance) {
            revealableContainers[i].classList.add('active');
        } else {
            revealableContainers[i].classList.remove('active');
        }
    }
};
window.addEventListener('scroll', reveal);


document.querySelector('.solutions-accordion').addEventListener('click', (event) => {
    const header = event.target.closest('.accordion-header');
    if (header) {
        // Toggle the clicked section
        const content = header.nextElementSibling;
        const section = header.closest('.accordion-section');
        
        // Close all other open sections
        document.querySelectorAll('.solutions-accordion .accordion-content.active').forEach(activeContent => {
            if (activeContent !== content) {
                activeContent.classList.remove('active');
                activeContent.previousElementSibling.classList.remove('active');
            }
        });

        // Toggle the clicked section
        content.classList.toggle('active');
        header.classList.toggle('active');
    }
});