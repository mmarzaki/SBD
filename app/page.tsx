"use client";
import Image from "next/image";

import { useState } from "react";

export default function Home() {
  // State untuk dropdown penumpang
  const [isPassengerOpen, setIsPassengerOpen] = useState(false);
  const [dewasa, setDewasa] = useState(1);
  const [bayi, setBayi] = useState(0);

  // Total penumpang untuk ditampilkan di input box
  const totalPenumpang = dewasa + bayi;

  return (
    <main className="w-full min-h-screen bg-white flex flex-col">
      {/* Navigation Section */}
      <header className="flex items-center justify-between px-8 py-4 bg-[#F8F8F8]">
        <div className="flex items-center gap-8">
          {/* Logo KAI */}
          <div className="relative w-20 h-10">
            <Image 
              src="/images/Logo_PT_Kereta_Api_Indonesia_(Persero)_2020.svg.png" 
              alt="Logo KAI" 
              fill
              className="object-contain object-left"
            />
          </div>
          
          <nav className="flex gap-6 font-semibold text-sm">
            <div className="flex flex-col">
              <span className="text-black">Booking Ticket</span>
              <div className="h-[3px] bg-kaiBlue w-full mt-1"></div>
            </div>
            <span className="text-gray-500 cursor-pointer hover:text-black">Tentang KAI</span>
          </nav>
        </div>
        <div className="font-semibold text-sm cursor-pointer">
          Login | Register
        </div>
      </header>

      {/* Tabs Section */}
      <div className="w-full bg-kaiBlue">
        <div className="flex w-full px-8 text-white font-semibold text-sm">
          <button className="bg-kaiOrange px-8 py-3">Pulang Pergi</button>
          <button className="bg-transparent px-8 py-3 flex-1 text-left">Sekali Jalan</button>
        </div>
      </div>
      <div className="bg-kaiGray pt-8 flex flex-col">
        <div className="px-8">
          
          {/* Stasiun & Tanggal Section */}
          <div className="grid grid-cols-4 gap-4 mb-4">
            <input 
              type="text" 
              placeholder="Stasiun Berangkat" 
              className="col-span-1 p-3 font-semibold text-gray-700 outline-none"
            />
            <input 
              type="text" 
              placeholder="Stasiun Tujuan" 
              className="col-span-1 p-3 font-semibold text-gray-700 outline-none"
            />
            <input 
              type="text" 
              placeholder="Tanggal Berangkat" 
              className="col-span-1 p-3 text-sm text-gray-500 outline-none"
            />
            <input 
              type="text" 
              placeholder="Tanggal Pulang" 
              className="col-span-1 p-3 text-sm text-gray-500 outline-none"
            />
          </div>

          {/* Penumpang, Checkbox, & Button Section */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-6">
              
              {/* Dropdown Penumpang */}
            <div className="relative">
              {/* Trigger Area */}
              <div 
                onClick={() => setIsPassengerOpen(!isPassengerOpen)}
                className="flex items-center justify-between w-56 h-12 bg-white cursor-pointer select-none"
              >
                <div className="flex-1 px-4 text-gray-500 font-semibold h-full flex items-center">
                  Penumpang
                </div>
                
                {/* Counter Penumpang */}
                <div className={`w-14 h-full flex items-center justify-center font-bold text-gray-600 border-l-2 border-black ${isPassengerOpen ? 'border-t-2 border-r-2 border-b-2' : 'border-t-2 border-r-2 border-b-2 border-transparent'}`}>
                  {totalPenumpang}
                </div>
              </div>

              {/* Dropdown Menu */}
              {isPassengerOpen && (
                <div className="absolute top-full left-0 w-56 bg-white border-2 border-black shadow-lg z-10 p-4 flex flex-col gap-4 mt-[2px]">
                  
                  {/* Dewasa */}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-600">Dewasa</span>
                    <div className="flex items-center gap-3 font-bold text-gray-600">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setDewasa(Math.max(1, dewasa - 1)); }}
                        className="w-6 h-6 flex items-center justify-center hover:bg-gray-100"
                      >-</button>
                      <span className="w-4 text-center">{dewasa}</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); if (totalPenumpang < 50) setDewasa(dewasa + 1); }}
                        className="w-6 h-6 flex items-center justify-center hover:bg-gray-100"
                      >+</button>
                    </div>
                  </div>

                  {/* Bayi */}
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-600">Bayi</span>
                    <div className="flex items-center gap-3 font-bold text-gray-600">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setBayi(Math.max(0, bayi - 1)); }}
                        className="w-6 h-6 flex items-center justify-center hover:bg-gray-100"
                      >-</button>
                      <span className="w-4 text-center">{bayi}</span>
                      <button 
                        onClick={(e) => { e.stopPropagation(); if (totalPenumpang < 50) setBayi(bayi + 1); }}
                        className="w-6 h-6 flex items-center justify-center hover:bg-gray-100"
                      >+</button>
                    </div>
                  </div>

                </div>
              )}
            </div>

              {/* Checkbox Disabilitas */}
              <label className="flex items-center gap-2 cursor-pointer pt-2">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 accent-black border-2 border-black rounded-sm" 
                />
                <span className="text-xs font-semibold text-gray-500">
                  Penumpang dengan disabilitas
                </span>
              </label>
            </div>

            {/* Button Cari */}
            <button className="bg-kaiOrange hover:bg-orange-600 transition text-white font-bold py-4 px-10 text-sm tracking-wide">
              CARI<br/>KERETA
            </button>
            
          </div>
        </div>

        {/* Foto Container */}
        <div className="w-full mt-24">
          <Image 
            src="/images/main.jpg"
            alt="Kereta Api KAI"
            width={1280}
            height={720}
            priority
            className="w-full h-auto object-cover"
          />
        </div>

      </div>

      {/* Guide Section */}
      <section className="relative w-full bg-[#F6F6F6] overflow-hidden py-24 flex justify-center">
        {/* Glass Blur + Dua Kotak */}
        <div className="absolute left-16 top-0 bottom-0 w-28 bg-kaiBlue blur-lg opacity-90"></div>
        <div className="absolute left-52 top-0 bottom-0 w-24 bg-kaiOrange blur-lg opacity-90"></div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-4xl pl-32">
          
          <div className="w-full max-w-2xl flex flex-col items-center">
            <div className="mb-10 text-center">
              {/* Underline */}
              <h2 className="text-2xl font-bold tracking-wide text-black uppercase underline decoration-2 underline-offset-[10px]">
                Guide Pemesanan Ticket Online
              </h2>
            </div>

            {/* YouTube Video */}
            <div className="w-full aspect-video shadow-lg overflow-hidden border-4 border-white">
              <iframe 
                width="100%" 
                height="100%" 
                src="https://www.youtube.com/embed/j_TjWPnhiNo" 
                title="Panduan Pemesanan Tiket Kereta Api" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                allowFullScreen
                className="w-full h-full object-cover"
              ></iframe>
            </div>
            
          </div>
          
        </div>
      </section>

      {/* KAI Connecting Indonesia Section */}
      <section className="relative w-full bg-white py-20 flex">
        
        {/* Dua kotak */}
        <div className="absolute left-16 top-0 bottom-0 w-28 bg-kaiBlue"></div>
        <div className="absolute left-52 top-0 bottom-0 w-24 bg-kaiOrange"></div>

        {/* Content Container */}
        <div className="relative z-10 w-full pl-[350px] pr-8 md:pr-24 lg:pr-48">
          
          <h2 className="text-3xl font-bold text-black mb-2">
            KAI Hadir Untuk Menyambungkan Indonesia
          </h2>

          <h3 className="text-1xl font-bold text-black mb-8">
            80 Tahun sudah KAI melayani masyarakat Indonesia, mulai dari masa kemerdekaan, reformasi, hingga modern dengan sepenuh hati 
            , setelah melalui beberapa transformasi dan pergantian direktur utama, kami selalu siap dalam perubahan dan perkembangan teknologi 
            untuk meningkatkan pelayanan serta kemanan pada kereta kami.
            
          </h3>

          <div className="flex flex-col gap-16">
            
           {/* Card Jakarta */}
            <div className="w-full max-w-4xl">
              <div className="w-full aspect-[2/1] relative bg-[#D9D9D9] flex items-center justify-center mb-4 shadow-sm overflow-hidden">
                <Image 
                  src="/images/jakarta.jpg" 
                  alt="Kota Jakarta"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-black text-center">
                Jakarta
              </h3>
            </div>

            {/* Card Yogyakarta */}
            <div className="w-full max-w-4xl">
              <div className="w-full aspect-[2/1] relative bg-[#D9D9D9] flex items-center justify-center mb-4 shadow-sm overflow-hidden">
                <Image 
                  src="/images/yogyakarta.jpg" 
                  alt="Kota Yogyakarta"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-black text-center">
                Yogyakarta
              </h3>
            </div>

            {/* Card Surabaya */}
            <div className="w-full max-w-4xl">
              <div className="w-full aspect-[2/1] relative bg-[#D9D9D9] flex items-center justify-center mb-4 shadow-sm overflow-hidden">
                <Image 
                  src="/images/surabaya.jpeg" 
                  alt="Kota Surabaya"
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-2xl font-bold text-black text-center">
                Surabaya
              </h3>
            </div>      
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="w-full bg-[#5D5D5D] text-white pl-16 pr-8 md:pr-16 lg:pr-32 py-20 flex flex-col md:flex-row justify-between items-start gap-10">
        
        {/* Bagian Kiri (Logo & Alamat) */}
        <div className="flex flex-col max-w-xl gap-6">
          
          {/* Logo KAI */}
          <div className="relative w-28 h-12">
            <Image 
              src="/images/Logo_PT_Kereta_Api_Indonesia_(Persero)_2020.svg.png" 
              alt="Logo KAI" 
              fill
              className="object-contain object-left"
            />
          </div>

          {/* Teks Alamat & Email */}
          <p className="text-base font-semibold leading-relaxed mt-2">
            Alamat, JL. Ir. Juanda I B (Stasiun Kereta Api Juanda) No. <br />
            8-10, Desa/Kelurahan Kebon Kelapa, Kec. Gambir, Kota <br />
            Adm. Jakarta Pusat, Provinsi DKI Jakarta, Kode Pos: 10120 <br /><br />
            kaicommuter@kci.id
          </p>
        </div>

        {/* Bagian Kanan (Call center) */}
        <div className="text-2xl font-bold tracking-wide md:mt-20">
          Call center : <br />
          121 atau 0811-2223-3121
        </div>

      </footer>
    </main>
  );
}