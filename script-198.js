const transactionForm = document.getElementById('transactionForm');
if (transactionForm) {
    let transactionCount = 0; 

    transactionForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const selectElement = document.getElementById('itemSelect');
        const quantityInput = document.getElementById('itemQuantity');
        
        const selectedOption = selectElement.options[selectElement.selectedIndex];
        const namaBarang = selectedOption.value;
        const hargaSatuan = parseInt(selectedOption.getAttribute('data-harga'));
        const jumlah = parseInt(quantityInput.value);
        
        if (!namaBarang) {
            alert("Silakan pilih katalog lagu terlebih dahulu!");
            return;
        }
        if (isNaN(jumlah) || jumlah <= 0) {
            alert("Jumlah pembelian harus berupa angka dan minimal 1!");
            return;
        }
        const totalHarga = hargaSatuan * jumlah;
        
        const formatter = new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        });
        
        const tableBody = document.getElementById('transactionTableBody');
        const row = document.createElement('tr');
        row.style.opacity = '0';
        row.style.transition = 'all 0.5s ease';
        
        transactionCount++;
        row.innerHTML = `
            <td><strong>${transactionCount}</strong></td>
            <td><span style="color: #1e3c72; font-weight: 500;">${namaBarang}</span></td>
            <td>${jumlah} Pcs</td>
            <td>${formatter.format(hargaSatuan)}</td>
            <td><strong style="color: #2b6cb0;">${formatter.format(totalHarga)}</strong></td>
        `;
        
        tableBody.appendChild(row);
        
        setTimeout(() => {
            row.style.opacity = '1';
        }, 50);
        
        transactionForm.reset();
        alert("Sukses! Data pembelian musik berhasil direkam ke katalog transaksi.");
    });
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        const userInput = document.getElementById('username').value.trim();
        const passInput = document.getElementById('password').value.trim();
        
        if (userInput === "" || passInput === "") {
            e.preventDefault(); 
            alert("Peringatan Keamanan: Gagal masuk. Kolom Username dan Password tidak boleh dikosongkan!");
        } else {
            alert(`Otentikasi Berhasil! Selamat datang, ${userInput}.`);
        }
    });
}