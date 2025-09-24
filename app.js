function setCookie(cname,cvalue,exdays) {
    const d = new Date();
    d.setTime(d.getTime() + (exdays*24*60*60*1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function getCookie(cname) {
    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for(let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}

function checkCookie() {
    let user = getCookie("username");
    if (user != "") {
        console.log(`checkCookie: user = ${user}`)
        document.getElementById("email").value = user
    }
}

function removeCookie(cname) {
    document.cookie = cname + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

function postSignIn() {
    const signInContainer = document.getElementById("sign-in-container")
    signInContainer.remove()

    const loggedInContainer = document.createElement("div")
    loggedInContainer.setAttribute("id", "logged-in-container")
    body.appendChild(loggedInContainer)
    
    const h2Message = document.createElement("h2")
    h2Message.innerHTML = "You are signed in!"
    loggedInContainer.appendChild(h2Message)
}

const body = document.querySelector("body");
body.onload = checkCookie()


const signInButton = document.getElementById("sign-in")
signInButton.onclick = function (e) {
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value
    const rememberMe = document.getElementById("remember-me")
    if (rememberMe.checked) {
        console.log("rememberMe.checked = true")
        setCookie("username", email, 30);
    } else {
        console.log("rememberMe.checked = false")
        removeCookie("username")
    }

    if (email && password) postSignIn()
}

