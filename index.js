(function () {
    emailjs.init("YOUR_PUBLIC_KEY"); // 🔴 paste your Public Key
})();

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value
    };

    emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", params)
        .then(function () {
            alert("Message sent successfully!");
            document.getElementById("contactForm").reset();
        }, function (error) {
            alert("Failed to send message. Try again.");
            console.log(error);
        });
});
function openPage(){
    window.location.href = "visit.html";
}
<button onclick="openpage()">Get Started</button>
// Make sure you have this static file serving:
app.use(express.static('public'));

// And proper route handling:
app.post('/submit', (req, res) => {
  // Handle form submission
  res.redirect('/success.html'); // Redirect to a success page
});
