import { useState } from "react";

const KOSONG = {
  matkul: "",
  tugas: "",
  deadline: "",
  status: "Belum Selesai",
};

function TugasForm({ tugasEdit, onSimpan, onBatal }) {
  const [isi, setIsi] = useState(
    tugasEdit
      ? {
          matkul: tugasEdit.matkul,
          tugas: tugasEdit.tugas,
          deadline: tugasEdit.deadline,
          status: tugasEdit.status,
        }
      : KOSONG
  );

  function ubah(event) {
    setIsi({ ...isi, [event.target.name]: event.target.value });
  }

  function kirim(event) {
    event.preventDefault();
    if (!isi.matkul.trim() || !isi.tugas.trim()) {
      alert("Mata kuliah dan nama tugas tidak boleh kosong.");
      return;
    }
    onSimpan({ ...isi, matkul: isi.matkul.trim(), tugas: isi.tugas.trim() });
    setIsi(KOSONG);
  }

  return (
    <form onSubmit={kirim}>
      <h2>{tugasEdit ? "Edit Tugas" : "Tambah Tugas"}</h2>

      <label htmlFor="matkul">Mata Kuliah</label>
      <input id="matkul" name="matkul" value={isi.matkul} onChange={ubah} required />

      <label htmlFor="tugas">Nama Tugas</label>
      <input id="tugas" name="tugas" value={isi.tugas} onChange={ubah} required />

      <label htmlFor="deadline">Deadline</label>
      <input
        id="deadline"
        name="deadline"
        type="date"
        value={isi.deadline}
        onChange={ubah}
        required
      />

      <label htmlFor="status">Status</label>
      <select id="status" name="status" value={isi.status} onChange={ubah}>
        <option>Belum Selesai</option>
        <option>Selesai</option>
      </select>

      <div className="tombol">
        <button type="submit">Simpan</button>
        {tugasEdit && (
          <button type="button" className="abu" onClick={onBatal}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default TugasForm;
