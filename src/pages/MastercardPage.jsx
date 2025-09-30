// src/pages/MastercardPage.jsx
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import { useMastercards } from "../hooks/useMastercards";
import { 
  getLayersByNomc, 
  createLayers, 
  deleteLayer,
  getPadsByNomc, 
  createPads, 
  deletePad,
  getPartisiPanjangByNomc, 
  createPartisiPanjang, 
  deletePartisiPanjang,
  getPartisiLebarByNomc, 
  createPartisiLebar, 
  deletePartisiLebar
} from "../services/mastercardServices";

// Dummy data untuk development ketika backend offline
const dummyMastercards = [
  {
    nomc: "MC001",
    nama_barang: "Sample Box Kecil",
    customer: { name: "PT. Customer Demo" },
    typeBox: { code: "A1" },
    flute: { kode_flute: "B" },
    panjang: 30,
    lebar: 20,
    tinggi: 15,
    warna_1: "Merah",
    warna_2: "Biru",
    joint_type: "Glue",
    type_packing: "Tali Rapia",
    pcs_per_ikat: 50,
    is_lock: false,
    layers: [],
    pads: [],
    partisiPanjang: [],
    partisiLebar: []
  },
  {
    nomc: "MC002", 
    nama_barang: "Sample Box Besar",
    customer: { name: "CV. Contoh Customer" },
    typeBox: { code: "A2" },
    flute: { kode_flute: "BC" },
    panjang: 60,
    lebar: 40,
    tinggi: 30,
    warna_1: "Hijau",
    joint_type: "Stitch", 
    type_packing: "Straping Band",
    pcs_per_ikat: 25,
    is_lock: true,
    layers: [{ id: 1, ukuran: 10, qty: 5 }],
    pads: [{ id: 1, ukuran: 15, qty: 3 }],
    partisiPanjang: [],
    partisiLebar: [{ id: 1, ukuran: 20, qty: 2 }]
  }
];

export default function MastercardPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const {
    mastercards,
    loading,
    removeMastercard,
    pagination,
    page,
    limit,
    search,
    setPage,
    setSearch,
    fetchMastercards,
    error,
  } = useMastercards(token, 1, 10);

  const [q, setQ] = useState(search || "");

  // State untuk menampung data yang akan ditampilkan (real atau dummy)
  const [displayData, setDisplayData] = useState([]);
  const [displayPagination, setDisplayPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0
  });

  // State untuk modal dan data
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addModalType, setAddModalType] = useState('');
  const [addForm, setAddForm] = useState({});

  // State untuk additional data dengan struktur yang lebih baik
  const [additionalData, setAdditionalData] = useState({
    layers: [],
    pads: [],
    partisiPanjang: [],
    partisiLebar: [],
    loading: false,
    error: null
  });

  // Effect untuk mengatur data tampilan berdasarkan ketersediaan data real
  useEffect(() => {
    if (error) {
      // Jika ada error, gunakan dummy data
      console.log('Backend offline, using dummy data for development');
      setDisplayData(dummyMastercards);
      setDisplayPagination({
        currentPage: 1,
        totalPages: 1,
        totalItems: dummyMastercards.length
      });
    } else {
      // Jika tidak ada error, gunakan data real
      setDisplayData(mastercards);
      setDisplayPagination(pagination);
    }
  }, [mastercards, pagination, error]);

  // Effect untuk fetch data mastercards
  useEffect(() => {
    fetchMastercards({ page, limit, search });
  }, [page, limit, search, fetchMastercards]);

  // Fungsi untuk load additional data
  const loadAdditionalData = useCallback(async (nomc) => {
    if (!nomc) return;
    
    setAdditionalData(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      // Jika backend offline, kita tidak bisa load additional data
      if (error) {
        throw new Error('Backend offline');
      }

      const [layersRes, padsRes, partisiPanjangRes, partisiLebarRes] = await Promise.all([
        getLayersByNomc(token, nomc),
        getPadsByNomc(token, nomc),
        getPartisiPanjangByNomc(token, nomc),
        getPartisiLebarByNomc(token, nomc)
      ]);
      
      setAdditionalData({
        layers: layersRes.data || layersRes || [],
        pads: padsRes.data || padsRes || [],
        partisiPanjang: partisiPanjangRes.data || partisiPanjangRes || [],
        partisiLebar: partisiLebarRes.data || partisiLebarRes || [],
        loading: false,
        error: null
      });
    } catch (err) {
      console.error("Error loading additional data:", err);
      // Untuk dummy data, kita bisa set additional data dari selectedDetail jika ada
      if (selectedDetail) {
        setAdditionalData({
          layers: selectedDetail.layers || [],
          pads: selectedDetail.pads || [],
          partisiPanjang: selectedDetail.partisiPanjang || [],
          partisiLebar: selectedDetail.partisiLebar || [],
          loading: false,
          error: err.message
        });
      } else {
        setAdditionalData({
          layers: [],
          pads: [],
          partisiPanjang: [],
          partisiLebar: [],
          loading: false,
          error: err.message
        });
      }
    }
  }, [token, error, selectedDetail]);

  // Handler untuk modal delete
  const openDeleteConfirm = (mc) => {
    setSelected(mc);
    setConfirmOpen(true);
  };

  const closeDeleteConfirm = () => {
    setConfirmOpen(false);
    setSelected(null);
    setDeleting(false);
  };

  // Handler untuk modal detail
  const openDetailModal = async (mc) => {
    setSelectedDetail(mc);
    setDetailOpen(true);
    await loadAdditionalData(mc.nomc);
  };

  const closeDetailModal = () => {
    setDetailOpen(false);
    setSelectedDetail(null);
    setAdditionalData({
      layers: [],
      pads: [],
      partisiPanjang: [],
      partisiLebar: [],
      loading: false,
      error: null
    });
  };

  // Handler untuk modal tambah data
  const openAddModal = (type) => {
    setAddModalType(type);
    setAddForm({});
    setAddModalOpen(true);
  };

  const closeAddModal = () => {
    setAddModalOpen(false);
    setAddModalType('');
    setAddForm({});
  };

  const handleAddFormChange = (e) => {
    const { name, value, type } = e.target;
    setAddForm(prev => ({ 
      ...prev, 
      [name]: type === 'number' ? parseFloat(value) || 0 : value 
    }));
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDetail?.nomc) return;

    try {
      // Jika backend offline, kita tidak bisa menambah data
      if (error) {
        throw new Error('Backend offline. Tidak dapat menambah data saat ini.');
      }

      const nomc = selectedDetail.nomc;
      const payload = { ...addForm };
      
      // Validasi input
      if (!payload.qty || payload.qty <= 0) {
        alert('Quantity harus diisi dan lebih dari 0');
        return;
      }

      switch (addModalType) {
        case 'layer':
          await createLayers(token, nomc, [payload]);
          break;
        case 'pad':
          await createPads(token, nomc, [payload]);
          break;
        case 'partisi_panjang':
          await createPartisiPanjang(token, nomc, [payload]);
          break;
        case 'partisi_lebar':
          await createPartisiLebar(token, nomc, [payload]);
          break;
        default:
          throw new Error('Tipe data tidak valid');
      }

      // Refresh data
      await loadAdditionalData(nomc);
      closeAddModal();
      alert(`${addModalType.replace('_', ' ')} berhasil ditambahkan!`);
    } catch (err) {
      console.error("Error adding data:", err);
      alert(`Gagal menambahkan ${addModalType.replace('_', ' ')}: ${err.message}`);
    }
  };

  // Handler untuk hapus data tambahan
  const handleDeleteAdditional = async (type, id) => {
    if (!confirm(`Hapus ${type} ini?`)) return;
    if (!selectedDetail?.nomc) return;

    try {
      // Jika backend offline, kita tidak bisa menghapus data
      if (error) {
        throw new Error('Backend offline. Tidak dapat menghapus data saat ini.');
      }

      switch (type) {
        case 'layer':
          await deleteLayer(token, id);
          break;
        case 'pad':
          await deletePad(token, id);
          break;
        case 'partisi_panjang':
          await deletePartisiPanjang(token, id);
          break;
        case 'partisi_lebar':
          await deletePartisiLebar(token, id);
          break;
        default:
          throw new Error('Tipe data tidak valid');
      }

      await loadAdditionalData(selectedDetail.nomc);
      alert(`${type.replace('_', ' ')} berhasil dihapus!`);
    } catch (err) {
      console.error("Error deleting data:", err);
      alert(`Gagal menghapus ${type.replace('_', ' ')}: ${err.message}`);
    }
  };

  // Handler untuk hapus mastercard
  const handleConfirmDelete = async () => {
    if (!selected) return;
    
    try {
      // Jika backend offline, kita tidak bisa menghapus
      if (error) {
        throw new Error('Backend offline. Tidak dapat menghapus data saat ini.');
      }

      setDeleting(true);
      await removeMastercard(selected.nomc);
      await fetchMastercards({ page, limit, search });
      closeDeleteConfirm();
    } catch (err) {
      console.error("Gagal menghapus master card:", err);
      alert("Gagal menghapus master card. Cek console untuk detail.");
    } finally {
      setDeleting(false);
    }
  };

  // Helper functions
  const displayColors = (mc) => {
    const colors = [];
    if (mc.warna_1) colors.push(mc.warna_1);
    if (mc.warna_2) colors.push(mc.warna_2);
    if (mc.warna_3) colors.push(mc.warna_3);
    if (mc.warna_4) colors.push(mc.warna_4);
    return colors.length > 0 ? colors.join(", ") : "-";
  };

  const getAddFormFields = () => {
    const fields = [
      {
        name: 'ukuran',
        label: 'Ukuran',
        type: 'number',
        step: '0.01',
        required: true
      },
      {
        name: 'qty',
        label: 'Quantity',
        type: 'number',
        required: true
      }
    ];

    return fields.map(field => (
      <div key={field.name}>
        <label className="block font-medium mb-1">{field.label}</label>
        <input
          type={field.type}
          name={field.name}
          step={field.step}
          value={addForm[field.name] || ''}
          onChange={handleAddFormChange}
          className="border p-2 rounded w-full"
          required={field.required}
        />
      </div>
    ));
  };

  // ✅ FUNGSI BARU: Helper untuk render detail item dengan info lengkap
  const renderItemDetail = (item) => {
    if (!item) return null;
    
    return (
      <div className="bg-gray-50 p-3 rounded">
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div>
            <span className="font-medium">Ukuran:</span> {item.ukuran || '-'} mm
          </div>
          <div>
            <span className="font-medium">Qty:</span> {item.qty || '-'}
          </div>
          {item.flute && (
            <div className="col-span-2">
              <span className="font-medium">Flute:</span> {item.flute.kode_flute || '-'}
            </div>
          )}
          {(item.innerPaper || item.mediumPaper || item.outerPaper) && (
            <div className="col-span-2">
              <span className="font-medium">Papers:</span>
              <div className="ml-2 text-xs text-gray-600">
                {item.innerPaper && <div>• Inner: {item.innerPaper.code || item.innerPaper.name || '-'}</div>}
                {item.mediumPaper && <div>• Medium: {item.mediumPaper.code || item.mediumPaper.name || '-'}</div>}
                {item.outerPaper && <div>• Outer: {item.outerPaper.code || item.outerPaper.name || '-'}</div>}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Render modal tambah data
  const renderAddModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-30" onClick={closeAddModal} />
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md p-6 z-10">
        <h3 className="text-lg font-semibold mb-4">
          Tambah {addModalType.replace('_', ' ')}
        </h3>
        
        <form onSubmit={handleAddSubmit}>
          <div className="space-y-3">
            {getAddFormFields()}
          </div>
          
          <div className="flex gap-2 mt-6">
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Simpan
            </button>
            <button
              type="button"
              onClick={closeAddModal}
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  // Render modal konfirmasi delete
  const renderDeleteModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-30" onClick={closeDeleteConfirm} />
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md p-6 z-10">
        <h3 className="text-lg font-semibold text-red-600 mb-2">Konfirmasi Hapus</h3>
        <p className="mb-4">
          Hapus Master Card <strong>{selected?.nama_barang}</strong> (NoMC: {selected?.nomc})?
        </p>
        <div className="flex gap-2">
          <button
            onClick={handleConfirmDelete}
            disabled={deleting}
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 disabled:opacity-50"
          >
            {deleting ? 'Menghapus...' : 'Hapus'}
          </button>
          <button
            onClick={closeDeleteConfirm}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      <div className="bg-white rounded-lg shadow">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-800">Master Card</h1>
            <button
              onClick={() => navigate("/mastercards/add")}
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
            >
              + Tambah Master Card
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="p-6 border-b">
          <input
            type="text"
            placeholder="Cari NoMC / Nama Barang..."
            value={q}
            onChange={(e) => {
              setPage(1);
              setQ(e.target.value);
              setSearch(e.target.value);
            }}
            className="border border-gray-300 p-2 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Content */}
        <div className="p-6">
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
              <p className="mt-2 text-gray-600">Memuat data...</p>
            </div>
          ) : error ? (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
              <div className="flex items-center">
                <div className="text-yellow-500 mr-2">⚠️</div>
                <div>
                  <p className="text-yellow-700 font-semibold">Backend Server Offline</p>
                  <p className="text-yellow-600 text-sm">
                    Menampilkan data demo. Pastikan backend berjalan di port 3001 untuk data real.
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {/* Table */}
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-left">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 font-semibold">No.</th>
                  <th className="p-3 font-semibold">NoMC</th>
                  <th className="p-3 font-semibold">Customer</th>
                  <th className="p-3 font-semibold">Nama Barang</th>
                  <th className="p-3 font-semibold">Type Box</th>
                  <th className="p-3 font-semibold">Flute</th>
                  <th className="p-3 font-semibold">Ukuran</th>
                  <th className="p-3 font-semibold">Warna</th>
                  <th className="p-3 font-semibold">Joint</th>
                  <th className="p-3 font-semibold">Packing</th>
                  <th className="p-3 font-semibold">Pcs/Ikat</th>
                  <th className="p-3 font-semibold">Layer</th>
                  <th className="p-3 font-semibold">Pad</th>
                  <th className="p-3 font-semibold">Partisi P</th>
                  <th className="p-3 font-semibold">Partisi L</th>
                  <th className="p-3 font-semibold">Lock</th>
                  <th className="p-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {displayData.length === 0 && !loading ? (
                  <tr>
                    <td colSpan="17" className="p-4 text-center text-gray-500">
                      {error ? "Tidak dapat memuat data dari server" : "Belum ada data Master Card"}
                    </td>
                  </tr>
                ) : (
                  displayData.map((mc, index) => (
                    <tr key={mc.nomc} className="border-t hover:bg-gray-50">
                      <td className="p-3">{(displayPagination.currentPage - 1) * limit + index + 1}</td>
                      <td className="p-3 font-medium">{mc.nomc}</td>
                      <td className="p-3">{mc.customer?.name || "-"}</td>
                      <td className="p-3">{mc.nama_barang}</td>
                      <td className="p-3">{mc.typeBox?.code || "-"}</td>
                      <td className="p-3">{mc.flute?.kode_flute || "-"}</td>
                      <td className="p-3">{mc.panjang || 0} × {mc.lebar || 0} × {mc.tinggi || 0}</td>
                      <td className="p-3" title={displayColors(mc)}>
                        <span className="truncate block max-w-24">{displayColors(mc)}</span>
                      </td>
                      <td className="p-3">{mc.joint_type || "-"}</td>
                      <td className="p-3">{mc.type_packing || "-"}</td>
                      <td className="p-3">{mc.pcs_per_ikat || "-"}</td>
                      <td className="p-3 text-center">{mc.layers?.length || 0}</td>
                      <td className="p-3 text-center">{mc.pads?.length || 0}</td>
                      <td className="p-3 text-center">{mc.partisiPanjang?.length || 0}</td>
                      <td className="p-3 text-center">{mc.partisiLebar?.length || 0}</td>
                      <td className="p-3 text-center">{mc.is_lock ? "🔒" : "🔓"}</td>
                      <td className="p-3">
                        <div className="flex gap-1">
                          <button
                            onClick={() => openDetailModal(mc)}
                            className="p-1 text-green-600 hover:text-green-800 transition-colors"
                            title="Detail"
                          >
                            👁️
                          </button>
                          <button
                            onClick={() => navigate(`/mastercards/edit/${mc.nomc}`)}
                            className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
                            title="Edit"
                          >
                            ✏️
                          </button>
                          <button
                            onClick={() => openDeleteConfirm(mc)}
                            className="p-1 text-red-600 hover:text-red-800 transition-colors"
                            title="Hapus"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-4">
            <span className="text-sm text-gray-600">
              Menampilkan {((displayPagination.currentPage - 1) * limit) + 1} - {Math.min(displayPagination.currentPage * limit, displayPagination.totalItems)} dari {displayPagination.totalItems} data
            </span>
            <div className="flex gap-2">
              <button
                disabled={displayPagination.currentPage <= 1}
                onClick={() => setPage(displayPagination.currentPage - 1)}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
              >
                Prev
              </button>
              <span className="px-3 py-1 bg-orange-100 rounded">
                {displayPagination.currentPage} / {displayPagination.totalPages}
              </span>
              <button
                disabled={displayPagination.currentPage >= displayPagination.totalPages}
                onClick={() => setPage(displayPagination.currentPage + 1)}
                className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Detail - DIPERBAIKI */}
      {detailOpen && selectedDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-30" onClick={closeDetailModal} />
          <div className="relative bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto z-10">
            <div className="sticky top-0 bg-white border-b p-6 z-20">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold">Detail Master Card - {selectedDetail.nomc}</h2>
                <button
                  onClick={closeDetailModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Data Utama */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div><strong>NoMC:</strong> {selectedDetail.nomc}</div>
                <div><strong>Customer:</strong> {selectedDetail.customer?.name || "-"}</div>
                <div className="md:col-span-2"><strong>Nama Barang:</strong> {selectedDetail.nama_barang}</div>
                <div><strong>Type Box:</strong> {selectedDetail.typeBox?.code || "-"}</div>
                <div><strong>Flute:</strong> {selectedDetail.flute?.kode_flute || "-"}</div>
                <div><strong>Ukuran:</strong> {selectedDetail.panjang} × {selectedDetail.lebar} × {selectedDetail.tinggi}</div>
                <div><strong>Joint Type:</strong> {selectedDetail.joint_type || "-"}</div>
                <div><strong>Type Packing:</strong> {selectedDetail.type_packing || "-"}</div>
                <div><strong>Pcs per Ikat:</strong> {selectedDetail.pcs_per_ikat || "-"}</div>
                <div><strong>Status:</strong> {selectedDetail.is_lock ? "🔒 Terkunci" : "🔓 Tidak Terkunci"}</div>
              </div>

              {/* Warna */}
              <div className="mb-6">
                <h3 className="font-semibold mb-2">Warna:</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {selectedDetail.warna_1 && <span className="bg-gray-100 px-3 py-1 rounded">Warna 1: {selectedDetail.warna_1}</span>}
                  {selectedDetail.warna_2 && <span className="bg-gray-100 px-3 py-1 rounded">Warna 2: {selectedDetail.warna_2}</span>}
                  {selectedDetail.warna_3 && <span className="bg-gray-100 px-3 py-1 rounded">Warna 3: {selectedDetail.warna_3}</span>}
                  {selectedDetail.warna_4 && <span className="bg-gray-100 px-3 py-1 rounded">Warna 4: {selectedDetail.warna_4}</span>}
                </div>
              </div>

              {/* Paper Specs dari Mastercard utama */}
              {(selectedDetail.innerPaper || selectedDetail.mediumPaper || selectedDetail.outerPaper) && (
                <div className="mb-6">
                  <h3 className="font-semibold mb-2">Paper Specification:</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {selectedDetail.innerPaper && (
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="font-medium text-blue-800">Inner Paper</div>
                        <div className="text-sm">{selectedDetail.innerPaper.code || selectedDetail.innerPaper.name || '-'}</div>
                        {selectedDetail.innerPaper.paper_type && (
                          <div className="text-xs text-gray-600">{selectedDetail.innerPaper.paper_type}</div>
                        )}
                      </div>
                    )}
                    {selectedDetail.mediumPaper && (
                      <div className="bg-green-50 p-3 rounded">
                        <div className="font-medium text-green-800">Medium Paper</div>
                        <div className="text-sm">{selectedDetail.mediumPaper.code || selectedDetail.mediumPaper.name || '-'}</div>
                        {selectedDetail.mediumPaper.paper_type && (
                          <div className="text-xs text-gray-600">{selectedDetail.mediumPaper.paper_type}</div>
                        )}
                      </div>
                    )}
                    {selectedDetail.outerPaper && (
                      <div className="bg-orange-50 p-3 rounded">
                        <div className="font-medium text-orange-800">Outer Paper</div>
                        <div className="text-sm">{selectedDetail.outerPaper.code || selectedDetail.outerPaper.name || '-'}</div>
                        {selectedDetail.outerPaper.paper_type && (
                          <div className="text-xs text-gray-600">{selectedDetail.outerPaper.paper_type}</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Data Tambahan */}
              <div className="border-t pt-6">
                <h3 className="font-semibold mb-4">Data Tambahan</h3>
                
                {additionalData.loading ? (
                  <div className="text-center py-8">
                    <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
                    <p className="mt-2 text-gray-600">Memuat data tambahan...</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* LAYERS */}
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-medium">Layers</h4>
                        {!error && (
                          <button
                            onClick={() => openAddModal('layer')}
                            className="text-sm bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                          >
                            + Tambah
                          </button>
                        )}
                      </div>
                      
                      {additionalData.layers.length === 0 ? (
                        <p className="text-gray-500 text-sm">Belum ada data layer</p>
                      ) : (
                        <div className="space-y-2">
                          {additionalData.layers.map((item, idx) => (
                            <div key={item.id || idx} className="relative">
                              {renderItemDetail(item)}
                              {!error && (
                                <button
                                  onClick={() => handleDeleteAdditional('layer', item.id)}
                                  className="absolute top-2 right-2 text-red-600 hover:text-red-800 p-1 bg-white rounded"
                                  title="Hapus"
                                >
                                  🗑️
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* PADS */}
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-medium">Pads</h4>
                        {!error && (
                          <button
                            onClick={() => openAddModal('pad')}
                            className="text-sm bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                          >
                            + Tambah
                          </button>
                        )}
                      </div>
                      
                      {additionalData.pads.length === 0 ? (
                        <p className="text-gray-500 text-sm">Belum ada data pad</p>
                      ) : (
                        <div className="space-y-2">
                          {additionalData.pads.map((item, idx) => (
                            <div key={item.id || idx} className="relative">
                              {renderItemDetail(item)}
                              {!error && (
                                <button
                                  onClick={() => handleDeleteAdditional('pad', item.id)}
                                  className="absolute top-2 right-2 text-red-600 hover:text-red-800 p-1 bg-white rounded"
                                  title="Hapus"
                                >
                                  🗑️
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* PARTISI PANJANG */}
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-medium">Partisi Panjang</h4>
                        {!error && (
                          <button
                            onClick={() => openAddModal('partisi_panjang')}
                            className="text-sm bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                          >
                            + Tambah
                          </button>
                        )}
                      </div>
                      
                      {additionalData.partisiPanjang.length === 0 ? (
                        <p className="text-gray-500 text-sm">Belum ada data partisi panjang</p>
                      ) : (
                        <div className="space-y-2">
                          {additionalData.partisiPanjang.map((item, idx) => (
                            <div key={item.id || idx} className="relative">
                              {renderItemDetail(item)}
                              {!error && (
                                <button
                                  onClick={() => handleDeleteAdditional('partisi_panjang', item.id)}
                                  className="absolute top-2 right-2 text-red-600 hover:text-red-800 p-1 bg-white rounded"
                                  title="Hapus"
                                >
                                  🗑️
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* PARTISI LEBAR */}
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-center mb-3">
                        <h4 className="font-medium">Partisi Lebar</h4>
                        {!error && (
                          <button
                            onClick={() => openAddModal('partisi_lebar')}
                            className="text-sm bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                          >
                            + Tambah
                          </button>
                        )}
                      </div>
                      
                      {additionalData.partisiLebar.length === 0 ? (
                        <p className="text-gray-500 text-sm">Belum ada data partisi lebar</p>
                      ) : (
                        <div className="space-y-2">
                          {additionalData.partisiLebar.map((item, idx) => (
                            <div key={item.id || idx} className="relative">
                              {renderItemDetail(item)}
                              {!error && (
                                <button
                                  onClick={() => handleDeleteAdditional('partisi_lebar', item.id)}
                                  className="absolute top-2 right-2 text-red-600 hover:text-red-800 p-1 bg-white rounded"
                                  title="Hapus"
                                >
                                  🗑️
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {additionalData.error && (
                  <div className="mt-4 bg-red-50 border border-red-200 rounded p-3">
                    <p className="text-red-700 text-sm">
                      ⚠️ Error loading data tambahan: {additionalData.error}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Tambah Data */}
      {addModalOpen && renderAddModal()}

      {/* Modal Konfirmasi Hapus */}
      {confirmOpen && renderDeleteModal()}
    </div>
  );
}