import { useState } from 'react'
import { Table, Badge, Button, Modal, Form } from 'react-bootstrap'
import { formatRupiah } from '../utils/formatRupiah'

const dataAwal = [
  { id: 1, nama: 'Plastik HD 15x30', kategori: 'Plastik', hargaBeli: 20000, hargaJual: 25000, stok: 120 },
  { id: 2, nama: 'Mika Kue 500 ml', kategori: 'Kemasan', hargaBeli: 8000, hargaJual: 11000, stok: 4 },
  { id: 3, nama: 'Paper Cup 8 oz', kategori: 'Kemasan', hargaBeli: 15000, hargaJual: 19000, stok: 60 },
]

const formKosong = { nama: '', kategori: '', hargaBeli: '', hargaJual: '', stok: '' }

function Barang() {
  const [barang, setBarang] = useState(dataAwal)
  const [tampilModal, setTampilModal] = useState(false)
  const [form, setForm] = useState(formKosong)

  const bukaModal = () => {
    setForm(formKosong)
    setTampilModal(true)
  }

  const tutupModal = () => setTampilModal(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const barangBaru = {
      id: Date.now(),
      nama: form.nama,
      kategori: form.kategori,
      hargaBeli: Number(form.hargaBeli),
      hargaJual: Number(form.hargaJual),
      stok: Number(form.stok),
    }
    setBarang([...barang, barangBaru])
    tutupModal()
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Data Barang</h2>
        <Button onClick={bukaModal}>Tambah Barang</Button>
      </div>

      <Table striped hover responsive>
        <thead>
          <tr>
            <th>Nama Barang</th>
            <th>Kategori</th>
            <th>Harga Beli</th>
            <th>Harga Jual</th>
            <th>Stok</th>
          </tr>
        </thead>
        <tbody>
          {barang.map((item) => (
            <tr key={item.id}>
              <td>{item.nama}</td>
              <td>{item.kategori}</td>
              <td>{formatRupiah(item.hargaBeli)}</td>
              <td>{formatRupiah(item.hargaJual)}</td>
              <td>
                {item.stok <= 5 ? (
                  <Badge bg="danger">{item.stok} Menipis</Badge>
                ) : (
                  item.stok
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Modal show={tampilModal} onHide={tutupModal}>
        <Form onSubmit={handleSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>Tambah Barang</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Nama Barang</Form.Label>
              <Form.Control name="nama" value={form.nama} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Kategori</Form.Label>
              <Form.Control name="kategori" value={form.kategori} onChange={handleChange} />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Harga Beli</Form.Label>
              <Form.Control type="number" min="0" name="hargaBeli" value={form.hargaBeli} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Harga Jual</Form.Label>
              <Form.Control type="number" min="0" name="hargaJual" value={form.hargaJual} onChange={handleChange} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Stok</Form.Label>
              <Form.Control type="number" min="0" name="stok" value={form.stok} onChange={handleChange} required />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={tutupModal}>Batal</Button>
            <Button type="submit">Simpan</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  )
}

export default Barang