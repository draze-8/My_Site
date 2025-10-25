
const fadeElements = document.querySelectorAll('.fade-in');
function handleScroll() {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', handleScroll);
window.addEventListener('load', () => {
    setBackgroundAuto();
    handleScroll();
});
document.getElementById("menuToggle").onclick = function() {
document.getElementById("navList").classList.toggle("show");
};


