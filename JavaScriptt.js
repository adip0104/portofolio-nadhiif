function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "adipp" && pass === "123") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainPage").style.display = "block";
    } else {
        document.getElementById("error").innerText = "Username atau Password salah!";
    }
}

function hubungiSaya() {
    alert("Terima kasih sudah mengunjungi portofolio saya 😊");
}

