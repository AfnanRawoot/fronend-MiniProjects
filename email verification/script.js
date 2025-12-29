let email = document.querySelector("#email")
let pass = document.querySelector("#pass")
let form = document.querySelector("form")

form.addEventListener('submit', function (dets) {
    dets.preventDefault()
        document.querySelector("#emailerror").textContent=" "
        document.querySelector("#passerror").style.display=" "


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    let emailAns=emailRegex.test(email.value)
    let passAns=passwordRegex.test(pass.value)
    let isValid=true
    if(!emailAns){
        document.querySelector("#emailerror").textContent="email is incorrect"
        document.querySelector("#emailerror").style.display="initial"
        isValid=false
    }

    if(!passAns){
        document.querySelector("#passerror").textContent="Incorrect Password"
        document.querySelector("#passerror").style.display="initial"
        isValid=false

    }
    if(isValid){
        document.querySelector("#result").textContent="Email and Paaword is verified"
        document.querySelector("#result").style.color="green"
    }
})

