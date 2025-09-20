let userInfo = document.querySelector("#user-info")
let userData = document.querySelector("#user")
let links = document.querySelector("#links")

if(localStorage.getItem("username")){
    links.remove()
    userInfo.style.display = "flex"
    let nameToShow = localStorage.getItem("firstName") || localStorage.getItem("username");
    userData.innerHTML = `Hello ${nameToShow}`;
}
let logOutBtn = document.querySelector("#logout")
logOutBtn.addEventListener("click", function(){
    localStorage.clear();
    setTimeout(() => {
        window.location = "login.html"
    }, 1500)
})