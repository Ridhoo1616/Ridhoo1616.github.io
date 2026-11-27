import{D as e,f as t,j as n,s as r,t as i,w as a}from"./lib.3bVwhDsY.js";import{i as o,n as s,r as c,t as l}from"./proyek.pSzM2dgS.js";await n();var{proyek:u,tahap:d}=await r(`/api/jasa`),f=e=>d.find(t=>t.id===e)?.nama||e;i(`#daftar`).innerHTML=u.length?u.map(e=>`<article id="${t(e.kode)}" class="kartu scroll-mt-24 overflow-hidden">
      <header class="flex flex-wrap items-start justify-between gap-4 bg-wash p-6 sm:p-8">
        <div><p class="mono">Kode ${t(e.kode)}</p><h2 class="mt-1 font-display text-3xl font-medium">${t(e.paket)}</h2></div>
        <span class="chip ${e.tahap===`selesai`?`chip-lunas`:`chip-menunggu`} text-sm">${t(f(e.tahap))}</span></header>
      <div class="grid gap-8 p-6 sm:p-8 lg:grid-cols-5">
        <div class="lg:col-span-2"><h3 class="mb-5 text-lg font-semibold">Tahapan</h3>${c(e,d)}</div>
        <div class="space-y-8 lg:col-span-3">
          ${e.pesanAdmin?`<div class="flex gap-3 rounded-2xl bg-accent/20 p-4"><span class="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-navy"><svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg></span><div><p class="text-sm font-semibold">Pesan dari tim Kumpul</p><p class="mt-0.5 whitespace-pre-line">${t(e.pesanAdmin)}</p></div></div>`:``}
          <div><h3 class="mb-4 text-lg font-semibold">Pembayaran</h3>${s(e)}
            ${e.pelunasan===`lunas`?``:`<button type="button" class="btn btn-full mt-5 h-14" data-lunasi="${t(e.kode)}">${e.pelunasan===`menunggu`?`Lanjutkan pembayaran pelunasan`:`Bayar pelunasan`} →</button>
              <p class="mono mt-2 text-center">Lunasi paling lambat H-3 sebelum acara supaya tim bisa ditandai siap.</p>`}</div>
          <div><h3 class="mb-4 text-lg font-semibold">Tim yang menangani</h3>${o(e)}</div>
          <div><h3 class="mb-4 text-lg font-semibold">Formulir yang kamu kirim</h3>${l(e)}</div>
        </div></div></article>`).join(``):`<div class="kartu p-10 text-center"><p class="font-display text-2xl font-medium">Belum ada jasa EO yang berjalan.</p>
        <p class="mt-2 text-mute">Pesan paket jasa EO, bayar DP 30%, dan progres acaramu muncul di sini.</p><a href="/jasa/" class="btn mt-6">Lihat paket jasa EO</a></div>`,location.hash&&i(location.hash)?.scrollIntoView({behavior:`smooth`}),i(`#daftar`).addEventListener(`click`,async t=>{let n=t.target.closest(`[data-lunasi]`);if(n){n.disabled=!0;try{let{pesanan:e}=await r(`/api/jasa/${encodeURIComponent(n.dataset.lunasi)}/pelunasan`,{method:`POST`,body:{}});location.href=`/bayar/?kode=`+e.kode}catch(t){e(t.message,!0),a(t.message),n.disabled=!1}}});