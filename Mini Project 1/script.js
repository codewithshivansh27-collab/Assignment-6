
function applyTheme() {

    let mode = localStorage.getItem("theme");

    if (mode === "dark") {
        document.body.classList.add("dark");
    }

}

function toggleMode() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    }
    else {
        localStorage.setItem("theme", "light");
    }

}

applyTheme();