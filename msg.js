<script>
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        this
    ).then(() => {
        document.getElementById("status").innerText =
            "Message sent successfully!";
        this.reset();
    }, (error) => {
        document.getElementById("status").innerText =
            "Failed to send message!";
        console.log(error);
    });
});
</script>
