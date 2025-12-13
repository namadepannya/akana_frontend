// src/components/layouts/ProductionCardLayout.jsx
import React from "react";

/**
 * Komponen helper untuk membuat 'cell' (kotak) pada layout.
 * Ini membuat kode lebih bersih dan mudah dibaca.
 */
const LabelCell = ({ children, className = "" }) => {
  // Sel abu-abu untuk label
  return (
    <div
      className={`border-b border-r border-black p-2 bg-gray-200 font-bold text-sm ${className}`}
    >
      {children}
    </div>
  );
};

const DataCell = ({ children, className = "", span = 1 }) => {
  // Sel putih untuk data (diberi min-h agar terlihat)
  return (
    <div
      className={`border-b border-r border-black p-2 min-h-[50px] ${className}`}
      style={{ gridColumn: `span ${span} / span ${span}` }}
    >
      {/* &nbsp; digunakan agar kotak tetap render walau kosong */}
      {children || <>&nbsp;</>}
    </div>
  );
};

/**
 * Ini adalah komponen layout KARTU RENCANA PRODUKSI
 * yang diubah dari gambar spreadsheet Anda.
 */
export default function ProductionCardLayout() {
  return (
    // Container utama dengan border luar
    <div className="w-[210mm] bg-white text-black mx-auto shadow-lg border-t border-l border-black">
      
      {/* Bagian 1: Header Utama */}
      <div className="grid grid-cols-10">
        <div className="col-span-6 border-b border-r border-black p-2 text-center">
          <h1 className="text-xl font-bold">KARTU RENCANA PRODUKSI</h1>
        </div>
        <div className="col-span-2 border-b border-r border-black p-2">
          <span className="text-sm font-bold">NO:</span>
        </div>
        <div className="col-span-2 border-b border-r border-black p-2">
          <span className="text-sm font-bold">TGL:</span>
        </div>
      </div>

      {/* Bagian 2: Info Order (5 Kolom) */}
      <div className="grid grid-cols-5">
        <LabelCell>CUSTOMER</LabelCell>
        <LabelCell>NAMA BARANG</LabelCell>
        <LabelCell>NO. PO</LabelCell>
        <LabelCell>NO. SPK</LabelCell>
        <LabelCell>QTY</LabelCell>
        
        {/* Baris data untuk info order */}
        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />
      </div>

      {/* Bagian 3: Info Spesifikasi (5 Kolom) */}
      <div className="grid grid-cols-5">
        <LabelCell>UKURAN BOX (PxLxT)</LabelCell>
        <LabelCell>WARNA</LabelCell>
        <LabelCell>SAMBUNGAN</LabelCell>
        <LabelCell>PACKING</LabelCell>
        <LabelCell>IKAT</LabelCell>

        {/* Baris data untuk info spesifikasi */}
        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />
      </div>

      {/* Bagian 4: Info Material (5 Kolom) */}
      <div className="grid grid-cols-5">
        <LabelCell>SPEC</LabelCell>
        <LabelCell>FLUTE</LabelCell>
        <LabelCell>OUTER</LabelCell>
        <LabelCell>MEDIUM</LabelCell>
        <LabelCell>INNER</LabelCell>

        {/* Baris data untuk info material */}
        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />
      </div>

      {/* Bagian 5: Item Opsional (Header) */}
      <div>
        <LabelCell className="text-center">
          ITEM OPSIONAL (Layer/Pad/Partisi)
        </LabelCell>
      </div>

      {/* Bagian 6: Item Opsional (Grid 4 Kolom) */}
      <div className="grid grid-cols-4">
        <LabelCell>NAMA</LabelCell>
        <LabelCell>UKURAN</LabelCell>
        <LabelCell>FLUTE</LabelCell>
        <LabelCell>SPEC</LabelCell>

        {/* 3 Baris data untuk item opsional */}
        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />
        
        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />

        <DataCell />
        <DataCell />
        <DataCell />
        <DataCell />
      </div>

      {/* Bagian 7: Keterangan & Tgl Kirim (Grid 2 Kolom) */}
      <div className="grid grid-cols-2">
        <LabelCell>KETERANGAN</LabelCell>
        <LabelCell>TGL KIRIM</LabelCell>

        {/* Baris data untuk keterangan & tgl kirim */}
        <DataCell />
        <DataCell />
      </div>

    </div>
  );
}