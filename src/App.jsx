import { useState, useEffect } from "react";
import TugasForm from "./components/TugasForm.jsx";
import TugasTable from "./components/TugasTable.jsx";

const KUNCI = "daftarTugas";

function App() {
  // Ambil data awal dari localStorage
  const [data, setData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(KUNCI)) || [];
    } catch {
      return [];
    }
  });
  const [tugasEdit, setTugasEdit] = useState(null); // null = mode tambah
  const [kataCari, setKataCari] = useState("");

  // Simpan ke localStorage setiap data berubah
  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(data));
  }, [data]);

  // CREATE dan UPDATE
  function simpan(isi) {
    if (tugasEdit) {
      setData(data.map((t) => (t.id === tugasEdit.id ? { ...t, ...isi } : t)));
      setTugasEdit(null);
    } else {
      setData([...data, { id: Date.now(), ...isi }]);
    }
  }

  // DELETE
  function hapus(id) {
    if (!confirm("Yakin ingin menghapus data ini?")) return;
    setData(data.filter((t) => t.id !== id));
    if (tugasEdit?.id === id) setTugasEdit(null);
  }

  // READ (dengan pencarian)
  const kata = kataCari.toLowerCase();
  const hasil = data.filter(
    (t) =>
      t.matkul.toLowerCase().includes(kata) ||
      t.tugas.toLowerCase().includes(kata)
  );

  return (
    <main>
      <h1>Catatan Tugas Kuliah</h1>
      <TugasForm
        key={tugasEdit ? tugasEdit.id : "baru"}
        tugasEdit={tugasEdit}
        onSimpan={simpan}
        onBatal={() => setTugasEdit(null)}
      />
      <TugasTable
        data={hasil}
        kataCari={kataCari}
        onCari={setKataCari}
        onEdit={setTugasEdit}
        onHapus={hapus}
      />
    </main>
  );
}

export default App;
