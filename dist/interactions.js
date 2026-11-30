function openMenuCategory(hash) {
  const category = document.getElementById(hash.slice(1));
  if (category?.matches('.menu-list details')) {
    category.open = true;
  }
}

document.querySelectorAll('.dish-link').forEach(link => {
  link.addEventListener('click', () => openMenuCategory(link.hash));
});
window.addEventListener('hashchange', () => openMenuCategory(location.hash));
openMenuCategory(location.hash);
