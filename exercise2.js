const swatches = document.querySelectorAll('.swatch');

function applySwatchColor() {
    this.style.backgroundColor = this.dataset.color;
}

swatches.forEach(swatch => {
    swatch.addEventListener('click', applySwatchColor);
});
