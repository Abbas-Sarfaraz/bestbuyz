let userInput = document.getElementById("search");
let productCards = document.querySelectorAll(".products .card"); // only product cards
let noFile = document.querySelector(".nofile");

userInput.addEventListener("keyup", () => {
    let value = userInput.value.toLowerCase();
    let found = false;

    productCards.forEach(card => {
        let title = card.querySelector(".card-title").innerText.toLowerCase();

        if (title.includes(value)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }
    });

    // show/hide "No file" message correctly
    if (!found && value !== "") {
        noFile.style.display = "block";
    } else {
        noFile.style.display = "none";
    }

    // if search box is empty, show all products again
    if (value === "") {
        productCards.forEach(card => card.style.display = "block");
        noFile.style.display = "none";
    }
});
