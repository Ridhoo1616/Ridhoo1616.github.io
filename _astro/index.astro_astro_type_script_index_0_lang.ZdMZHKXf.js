import{A as e,S as t,T as n,f as r,i,s as a,t as o}from"./lib.3bVwhDsY.js";import{c as s,d as c,m as l,n as u}from"./admin.DXbc8lwX.js";await e();var d={tiket:`Tiket`,dp:`DP jasa EO`,pelunasan:`Pelunasan jasa`,penuh:`Jasa EO lunas penuh`},f=(e,t)=>{let[n,r]=e.split(`-`).map(Number),i=new Date(n,r-1+t,1);return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,`0`)}`},p=e=>e.length?`<span class="flex flex-wrap gap-1.5">${e.map(e=>`<span class="inline-flex items-center gap-1.5 rounded-full bg-mist py-0.5 pl-0.5 pr-2.5 text-sm" title="${r(e.peran)}">${u(e.nama,`size-6 text-[0.6rem]`)}${r(e.nama.split(` `)[0])}</span>`).join(``)}</span>`:`<span class="text-sm text-mute">Belum ditugaskan</span>`,m=new URLSearchParams(location.search).get(`bulan`)||``;async function h(){let e=await a(`/api/admin/pemasukan`+(m?`?bulan=`+m:``));m=e.bulan,history.replaceState(null,``,`?bulan=`+m);let f=e.dp+e.pelunasan;o(`#isi-admin`).innerHTML=`${s(`Pemasukan bulanan`,`<a class="btn btn-outline btn-sm" href="/admin/keuangan/">Laporan lengkap</a>`,`Pilih bulan untuk melihat uang masuk, transaksi, dan petugas pelaksana tiap acara.`)}
      <div class="mb-8 flex flex-wrap items-center gap-2">
        <button type="button" class="btn btn-outline btn-sm" data-geser="-1" aria-label="Bulan sebelumnya">←</button>
        <label class="sr-only" for="bulan">Bulan</label><input id="bulan" type="month" class="input h-11 w-auto py-0" value="${e.bulan}">
        <button type="button" class="btn btn-outline btn-sm" data-geser="1" aria-label="Bulan berikutnya">→</button>
        <span class="ml-1 font-display text-2xl font-medium">${r(e.label)}</span>
        <span class="flex flex-wrap gap-1.5 sm:ml-auto">${e.bulanAda.slice(-6).map(t=>`<button type="button" class="tab" data-bulan="${t}" aria-pressed="${t===e.bulan}">${new Date(t+`-15`).toLocaleDateString(`id-ID`,{month:`short`,year:`2-digit`})}</button>`).join(``)}</span></div>
      <div class="mb-10 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
        ${c(`Total pemasukan`,l(e.total),`biru`,`masuk`,e.transaksi.length+` transaksi lunas`)}
        ${c(`Tiket acara`,l(e.tiket),`abu`,`tiket`,e.transaksi.filter(e=>e.jenis===`tiket`).reduce((e,t)=>e+t.qty,0)+` tiket terjual`)}
        ${c(`Jasa EO`,l(f),`kuning`,`jasa`,`DP ${t(e.dp)} · lunas ${t(e.pelunasan)}`)}
        ${c(`Laba bulan ini`,l(e.laba),`hijau`,`laba`,`pengeluaran `+t(e.pengeluaran))}</div>

      <div class="space-y-10">
        <section class="min-w-0"><h2 class="mb-4 text-2xl font-medium">Transaksi masuk</h2>
          <div class="kartu overflow-hidden"><div class="tabel-bungkus"><table class="tabel"><thead><tr><th>Tanggal</th><th>Pesanan</th><th>Acara / jasa</th><th class="angka">Jumlah</th><th>Petugas pelaksana</th></tr></thead><tbody>
            ${e.transaksi.map(e=>`<tr><td class="whitespace-nowrap">${n(e.tanggal,{day:`numeric`,month:`short`})}</td>
              <td><b class="block font-mono text-[0.9rem]">${r(e.kode)}</b><span class="text-sm text-mute">${r(e.pembeli)} · ${r(i[e.metode]||e.metode||`-`)}</span></td>
              <td class="teks"><span class="block font-medium">${r(e.judul)}</span><span class="text-sm text-mute">${d[e.jenis]||e.jenis}${e.jenis===`tiket`?` × `+e.qty:``}</span></td>
              <td class="angka font-semibold">${t(e.jumlah)}</td><td>${p(e.petugas)}</td></tr>`).join(``)||`<tr><td colspan="5" class="py-10 text-center text-mute">Belum ada pemasukan di bulan ini.</td></tr>`}
          </tbody></table></div></div></section>

        <div class="grid gap-8 lg:grid-cols-2">
          <section><h2 class="mb-4 text-2xl font-medium">Petugas bulan ini</h2>
            ${e.petugas.length?`<ul class="kartu divide-y divide-line">${e.petugas.map(e=>`<li class="flex items-center gap-3 p-4">${u(e.nama)}
              <div class="min-w-0 flex-1"><b class="block truncate font-semibold">${r(e.nama)}</b><span class="block truncate text-sm text-mute">${r(e.peran)}</span></div>
              <div class="text-right"><b class="block text-sm font-semibold">${e.kegiatan} kegiatan</b><span class="text-sm text-mute">${t(e.pemasukan)}</span></div></li>`).join(``)}</ul>`:`<p class="kartu p-6 text-center text-mute">Tidak ada petugas yang bertugas.</p>`}</section>
          <section><h2 class="mb-4 text-2xl font-medium">Acara di bulan ini</h2>
            ${e.kegiatan.length?`<ul class="space-y-3">${e.kegiatan.map(e=>`<li class="kartu p-4"><div class="flex items-start justify-between gap-3">
              <div class="min-w-0"><p class="mono">${n(e.tanggal,{weekday:`short`,day:`numeric`,month:`short`})} · ${e.jenis===`jasa`?`Jasa EO`:`Acara tiket`}</p><b class="mt-0.5 block font-semibold leading-snug">${r(e.judul)}</b>${e.lokasi?`<span class="block text-sm text-mute">${r(e.lokasi)}</span>`:``}</div></div>
              <div class="mt-3">${p(e.petugas)}</div></li>`).join(``)}</ul>`:`<p class="kartu p-6 text-center text-mute">Tidak ada acara terjadwal.</p>`}</section>
        </div></div>`}document.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-geser]`),r=t.closest(`[data-bulan]`);n?(m=f(m,Number(n.dataset.geser)),h()):r&&(m=r.dataset.bulan,h())}),document.addEventListener(`change`,e=>{let t=e.target;t.id===`bulan`&&t.value&&(m=t.value,h())}),h();