const signInchoice = document.getElementById("sign-in-choice")
const registerchoice = document.getElementById("register-choice")
const signRegWin = document.getElementById("sign-reg-win")
const loginWin = document.getElementById("login-win")
const regWin = document.getElementById("reg-win")


signInchoice.addEventListener('click', ()=>{
    signRegWin.classList.remove("hidden");
    signRegWin.classList.add("hidden");
    loginWin.classList.remove("hidden");
});

registerchoice.addEventListener('click', ()=>{
    signRegWin.classList.remove("hidden");
    signRegWin.classList.add("hidden");
    regWin.classList.remove("hidden");
});

