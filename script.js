document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle');

    themeBtn.addEventListener('click', (event) => {
        event.preventDefault(); // Prevents the link from jumping to the top of the page
        document.body.classList.toggle('dark-mode');
    });
});