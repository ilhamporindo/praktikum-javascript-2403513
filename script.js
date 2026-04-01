const btnDaftar = document.querySelector(".register-btn");

btnDaftar.addEventListener('click', function(e) {
  e.preventDefault();
  alert('Terima kasih! Pendaftaran TechConf 2024 segera dibuka.');
});

// queryselector nya harus sama dengan class di HTML


const heading = document.querySelector('.event-hero h1');

heading.innerText = 'TechConf 2024 – Edisi Spesial';

// tag p di html perlu ditambahkan id sesuai dengan yang dipanggil oleh getElementById


const pesertaEl = document.querySelector('.stat-number');
const btnTambah = document.getElementById('btn-tambah');

btnTambah.addEventListener('click', function() {
  let nilai = parseInt(pesertaEl.innerText);
  nilai = nilai + 1;
  pesertaEl.innerText = nilai + "+";
});


const btnTicket = document.querySelector('.cta-button')

btnTicket.addEventListener('click', function() {
    btnTicket.innerText = "Memproses..."
    btnTicket.style.backgroundColor = '#94a3b8';

    setTimeout(function () {
        btnTicket.innerText = 'Dapatkan Tiket';
        btnTicket.style.backgroundColor = '#e94560';
    }, 2000);
})

const pembicara = document.querySelectorAll('.speaker')
