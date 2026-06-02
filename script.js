document.querySelector("form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Сообщение отправлено!");
    e.target.reset();
});