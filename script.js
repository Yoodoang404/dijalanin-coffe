document.getElementById('orderForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const pesan = document.querySelector('#orderForm textarea').value;

  // GANTI NOMOR INI DENGAN NOMOR ANDA (tanpa +, tanpa spasi)
  const nomorAnda = '6287734662869'; // Contoh: 6281210473413

  // Format pesan
  const message = encodeURIComponent(
    `Halo, saya ingin pesan:\n\n${pesan}\n\nNama: [Nama Pembeli]`
  );

  // ✅ Link WA harus tanpa spasi!
  const url = `https://wa.me/${nomorAnda}?text=${message}`;

  // Buka WhatsApp
  window.open(url, '_blank');
});