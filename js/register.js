let firstName = document.querySelector("#firstName");
let lastName = document.querySelector("#lastName");
let email = document.querySelector("#email");
let password = document.querySelector("#password");

let registerBtn = document.querySelector("#sign-up");

registerBtn.addEventListener("click", function(e){
    e.preventDefault()
    if (firstName.value === ""  || lastName === ""  || email.value === "" || password.value === ""){
        alert("please fill data")
    }else{
        localStorage.setItem("username", firstName.value.trim());
        localStorage.setItem("firstName", firstName.value.trim());
        localStorage.setItem("lastName", lastName.value.trim());
        localStorage.setItem("email", email.value.trim());
        localStorage.setItem("password" , password.value);

        setTimeout( () => {
            window.location = "login.html"
        } , 500)
    }
})
