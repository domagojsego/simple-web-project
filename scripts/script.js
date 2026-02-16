let goToTopButton = document.getElementById("go-to-top-button")

function goToTop(){
    document.body.scrollTop = 0; // za Safari
    document.documentElement.scrollTop = 0; // za Chrome, Firefox, IE i Operu
}

function readMoreAboutEquipment(){
    var buttonText = document.getElementById("read-more-button-equipment");
    var moreText = document.getElementById("read-more-text-equipment");
    if(moreText.style.display === "none" || moreText.style.display === ""){
        buttonText.innerHTML = "Read less<i class=\"fa-solid fa-angle-up\"></i>";
        moreText.style.display = "block";
    }
    else{
        buttonText.innerHTML = "Read more<i class=\"fa-solid fa-angle-down\"></i>";
        moreText.style.display = "none";
    }
}

function readMoreAboutPlaying(){
    var buttonText = document.getElementById("read-more-button-playing")
    var moreText = document.getElementById("read-more-text-playing");

    if(moreText.style.display === "none" || moreText.style.display === ""){
        buttonText.innerHTML = "Read less<i class=\"fa-solid fa-angle-up\"></i>";
        moreText.style.display = "block";
    }
    else{
        buttonText.innerHTML = "Read more<i class=\"fa-solid fa-angle-down\"></i>";
        moreText.style.display = "none";
    }
}

function validateForm() {
    var name = document.getElementById("form-name").value.trim();
    var email = document.getElementById("form-email").value.trim();
    var message = document.getElementById("form-message").value.trim();

    var hasError = false;

    var nameErrorText = document.getElementById("form-error-name");
    if (name.length === 0) {
        nameErrorText.style.display = "block";
        hasError = true;
    } else {
        nameErrorText.style.display = "none";
    }

    var emailErrorText = document.getElementById("form-error-email");

    var atIndex = email.indexOf("@");
    var dotIndex = email.lastIndexOf(".");

    if (atIndex <= 0 || dotIndex <= atIndex + 1 || dotIndex === email.length - 1
    ) {
        emailErrorText.style.display = "block";
        hasError = true;
    } else {
        emailErrorText.style.display = "none";
    }

    var messageErrorText = document.getElementById("form-error-message");
    if (message.length === 0) {
        messageErrorText.style.display = "block";
        hasError = true;
    } else {
        messageErrorText.style.display = "none";
    }
    if(!hasError){
        document.getElementById("form-success-message").style.display = "block";
        document.getElementById("contact-form").reset();
    }
    else{
        document.getElementById("form-success-message").style.display = "none";
    }
    return false;
}