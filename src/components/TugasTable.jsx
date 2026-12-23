function TugasTable({ data, kataCari, onCari, onEdit, onHapus }) {
  return (
    <section>
      <h2>Daftar Tugas</h2>
      <input
        type="search"
        placeholder="Cari mata kuliah atau tugas..."
        aria-label="Cari"
        value={kataCari}
        onChange={(e) => onCari(e.target.value)}
      />

      <div className="tabel">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Mata Kuliah</th>
              <th>Tugas</th>
              <th>Deadline</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.matkul}</td>
                <td>{item.tugas}</td>
                <td>{item.deadline}</td>
                <td>{item.status}</td>
                <td>
                  <button onClick={() => onEdit(item)}>Edit</button>
                  <button className="merah" onClick={() => onHapus(item.id)}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {data.length === 0 && <p className="kosong">Belum ada data.</p>}
    </section>
  );
}

export default TugasTable;
