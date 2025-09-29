
document.getElementById("header-penting").textContent = "Seleksi ID Berhasil";

const itembaru = document.getElementsByClassName("item-produk");
console.log('HTMLCollection:', itembaru);
    Array.from(itembaru).forEach(tambahan=>{
 tambahan.textContent='[UPDATED]' + tambahan.textContent;
  tambahan.classList.add('tebal');
});

const pend = document.querySelector('[data-status="pending"]');
if (pend) {
  pend.style.backgroundColor = "yellow";
}

const jenisbaru = document.querySelectorAll("ul li");
jenisbaru.forEach(li => {
  li.innerHTML = "<span>Konten Baru dari JS</span>";
});
