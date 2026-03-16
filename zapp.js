// Animatsiyalar va interaktivlik
document.querySelector('.btn-primary').addEventListener('click', function () {
    this.classList.add('clicked');
    setTimeout(() => {
        this.classList.remove('clicked');
        alert('Product added to cart!');
    }, 300);
});