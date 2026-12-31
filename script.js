

function openEnvelope() {
    document.getElementById("welcomeSection").style.display = "none";

    const section = document.getElementById("letterSection");
    section.style.display = "block";

    section.scrollIntoView({ behavior: "smooth" });
}

function openLetter() {
    document.getElementById("loveLetter").style.display = "block";

    document.getElementById("loveLetter").scrollIntoView({
        behavior: "smooth"
    });
}
