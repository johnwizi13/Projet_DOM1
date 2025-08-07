// Met à jour le total du panier
function updateTotal() {
  let total = 0;
  document.querySelectorAll('.cart-item').forEach(item => {
    const price = parseFloat(item.querySelector('.price').dataset.price);
    const qty = parseInt(item.querySelector('.qty').textContent);
    total += price * qty;
  });
  document.getElementById('total').textContent = total;
}

// Boutons +
document.querySelectorAll('.plus').forEach(btn => {
  btn.addEventListener('click', () => {
    const qtySpan = btn.previousElementSibling;
    qtySpan.textContent = parseInt(qtySpan.textContent) + 1;
    updateTotal();
  });
});

// Boutons -
document.querySelectorAll('.minus').forEach(btn => {
  btn.addEventListener('click', () => {
    const qtySpan = btn.nextElementSibling;
    const currentQty = parseInt(qtySpan.textContent);
    if (currentQty > 1) {
      qtySpan.textContent = currentQty - 1;
      updateTotal();
    }
  });
});

// Boutons supprimer
document.querySelectorAll('.delete').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.cart-item');
    item.remove();
    updateTotal();
  });
});

// Boutons "j'aime"
document.querySelectorAll('.like').forEach(heart => {
  heart.addEventListener('click', () => {
    heart.classList.toggle('liked');
    heart.textContent = heart.classList.contains('liked') ? '❤️' : '♡';
  });
});

// Total initial
updateTotal();
