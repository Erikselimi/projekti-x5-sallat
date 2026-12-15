const buttons = document.querySelectorAll(".sidebar button");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {

        // 1. remove "active" from every button
        buttons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // 2. add "active" to the clicked button
        button.classList.add(   );   // fill this in
    });
});