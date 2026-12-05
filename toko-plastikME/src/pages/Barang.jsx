import { useState } from 'react'
import { Table, Badge } from 'react-bootstrap'
import { formatRupiah } from '../utils/formatRupiah'

const dataAwal = [
  { id: 1, nama: 'Plastik HD 15x30', kategori: 'Plastik', hargaBeli: 20000, hargaJual: 25000, stok: 120 },
  { id: 2, nama: 'Mika Kue 500 ml', kategori: 'Kemasan', hargaBeli: 8000, hargaJual: 11000, stok: 4 },
  { id: 3, nama: 'Paper Cup 8 oz', kategori: 'Kemasan', hargaBeli: 15000, hargaJual: 19000, stok: 60 },
]

function Barang() {
  const [barang] = useState(dataAwal)

  return (
    <>
      <h2 className="mb-3">Data Barang</h2>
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
    </>
  )
}

export default Barang