function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  window.scrollTo(0,0);
}

let slot = { reguler:150, vip:50 };

const jenisKursi = document.getElementById("jenisKursi");
const jumlahTiket = document.getElementById("jumlahTiket");
const metodePembayaran = document.getElementById("metodePembayaran");
const totalHarga = document.getElementById("totalHarga");
const sisaSlot = document.getElementById("sisaSlot");
const form = document.getElementById("bookingForm");
const notif = document.getElementById("notif");
const strukDiv = document.getElementById("strukContent");
const riwayatDiv = document.getElementById("riwayatContent");

let riwayatPemesanan = [];

function updateInfo() {
  const kursi = jenisKursi.value;
  const harga = kursi==="vip"?75000:50000;
  const jumlah = parseInt(jumlahTiket.value)||0;
  totalHarga.textContent = `Rp ${ (harga*jumlah).toLocaleString("id-ID") }`;
  sisaSlot.textContent = slot[kursi];
}

jumlahTiket.addEventListener("input", updateInfo);
jenisKursi.addEventListener("change", updateInfo);

form.addEventListener("submit",(e)=>{
  e.preventDefault();
  const kursi = jenisKursi.value;
  const jumlah = parseInt(jumlahTiket.value);
  const pembayaran = metodePembayaran.value;

  if(jumlah>slot[kursi]){
    alert(`❌ Maaf, sisa slot ${kursi.toUpperCase()} tidak mencukupi!`);
    return;
  }

  slot[kursi]-=jumlah;
  sisaSlot.textContent = slot[kursi];

  const harga = kursi==="vip"?75000:50000;
  const total = harga*jumlah;

  riwayatPemesanan.push({kursi,jumlah,total,pembayaran});

  notif.textContent = `✅ Pesanan ${jumlah} tiket ${kursi.toUpperCase()} berhasil! (${pembayaran})`;
  notif.classList.add("show");
  setTimeout(()=>notif.classList.remove("show"),3000);

  alert(`Pesanan berhasil!\nJenis Kursi: ${kursi.toUpperCase()}\nJumlah: ${jumlah}\nMetode: ${pembayaran}\nTotal: Rp ${total.toLocaleString("id-ID")}`);

  form.reset();
  updateInfo();
  tampilkanStruk();
  showPage("struk");
});

function tampilkanStruk(){
  strukDiv.innerHTML="";
  let totalSemua=0;
  riwayatPemesanan.forEach((item,index)=>{
    totalSemua+=item.total;
    const div=document.createElement("div");
    div.style.borderBottom="1px solid #555";
    div.style.padding="10px 0";
    div.innerHTML=`
      <p><strong>Pesanan ${index+1}:</strong></p>
      <p>Jenis Kursi: ${item.kursi.toUpperCase()}</p>
      <p>Jumlah Tiket: ${item.jumlah}</p>
      <p>Total Harga: Rp ${item.total.toLocaleString("id-ID")}</p>
      <p>Metode Pembayaran: ${item.pembayaran}</p>
    `;
    strukDiv.appendChild(div);
  });
  const totalDiv=document.createElement("div");
  totalDiv.style.marginTop="15px";
  totalDiv.style.fontWeight="600";
  totalDiv.innerHTML=`<p>Total Semua Pemesanan: Rp ${totalSemua.toLocaleString("id-ID")}</p>`;
  strukDiv.appendChild(totalDiv);
}

function tampilkanRiwayat(){
  riwayatDiv.innerHTML="";
  if(riwayatPemesanan.length===0){
    riwayatDiv.innerHTML="<p>Belum ada riwayat pemesanan.</p>";
    return;
  }
  let totalSemua=0;
  riwayatPemesanan.forEach((item,index)=>{
    totalSemua+=item.total;
    const div=document.createElement("div");
    div.style.borderBottom="1px solid #555";
    div.style.padding="10px 0";
    div.innerHTML=`
      <p><strong>Pesanan ${index+1}:</strong></p>
      <p>Jenis Kursi: ${item.kursi.toUpperCase()}</p>
      <p>Jumlah Tiket: ${item.jumlah}</p>
      <p>Total Harga: Rp ${item.total.toLocaleString("id-ID")}</p>
      <p>Metode Pembayaran: ${item.pembayaran}</p>
    `;
    riwayatDiv.appendChild(div);
  });
  const totalDiv=document.createElement("div");
  totalDiv.style.marginTop="15px";
  totalDiv.style.fontWeight="600";
  totalDiv.innerHTML=`<p>Total Semua Pemesanan: Rp ${totalSemua.toLocaleString("id-ID")}</p>`;
  riwayatDiv.appendChild(totalDiv);
}

document.querySelectorAll('a[href="#riwayat"]').forEach(link=>link.addEventListener("click", tampilkanRiwayat));

updateInfo();