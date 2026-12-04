const targetcount = {
    customer: 1000,
    medicine: 500,
    partner: 50
};

const updatecount = () => {

    Object.keys(targetcount).forEach(category => {

        const countElement = document.getElementById(`${category}-count`);
        const currentCount = parseInt(countElement.innerText);
        const target = targetcount[category];

        if (currentCount < target) {
            countElement.innerText = currentCount + 1;
        }

    });

};

setInterval(updatecount, 1);

    document.querySelector(".contact-form")
    .addEventListener("submit", function (event) {
        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        this.reset();
    });

    
   document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let message = document.getElementById("message");

    if (email === "" || password === "") {
        message.style.color = "red";
        message.innerHTML = "Please fill in all required fields!";
    }
    else {
        message.style.color = "green";
        message.innerHTML = "Form validated successfully!";
    }
});


    

    