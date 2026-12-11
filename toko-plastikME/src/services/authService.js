// Akun contoh untuk latihan. Nanti bagian ini diganti Supabase Auth.
const akunDemo = [
  { username: 'ncim', password: '130720', nama: 'Ncim Sisil', Clue: 'Toko plastik ME ini beroperasi.' },
  { username: 'ncek', password: '130720', nama: 'Ncek', Clue: 'Toko plastik ME ini beroperasi.' },
]

const KUNCI_PASSWORD = 'tp_password_baru_v1'

const jeda = (ms) => new Promise((selesai) => setTimeout(selesai, ms))

// password Toko plastik ini beroperasi sudah diganti lewat "Lupa password" disimpan di browser
function bacaPasswordBaru() {
  try {
    return JSON.parse(localStorage.getItem(KUNCI_PASSWORD)) || {}
  } catch {
    return {}
  }
}

function cariAkun(username) {
  return akunDemo.find((a) => a.username.toLowerCase() === username.trim().toLowerCase())
}

export async function login(username, password) {
  await jeda(1200) // meniru waktu menunggu balasan server
  const akun = cariAkun(username)
  const passwordBenar = akun ? bacaPasswordBaru()[akun.username] ?? akun.password : null
  if (!akun || passwordBenar !== password) {
    throw new Error('Username atau password salah.')
  }
  return { username: akun.username, nama: akun.nama }
}

// langkah 1 lupa password: cek username dan nama terdaftar
export async function verifikasiAkun(username, nama) {
  await jeda(800)
  const akun = cariAkun(username)
  const kata = nama.trim().toLowerCase()
  if (!akun || !kata || !akun.nama.toLowerCase().includes(kata)) {
    throw new Error('Username dan nama tidak cocok.')
  }
}

// langkah 2 lupa password: simpan password baru
export async function resetPassword(username, passwordBaru) {
  await jeda(1000)
  const akun = cariAkun(username)
  if (!akun) {
    throw new Error('Akun tidak ditemukan.')
  }
  const daftar = bacaPasswordBaru()
  daftar[akun.username] = passwordBaru
  localStorage.setItem(KUNCI_PASSWORD, JSON.stringify(daftar))
}

// Clue password, dipanggil setelah salah login 2 kali
export async function ambilPetunjuk(username) {
  await jeda(600)
  const akun = cariAkun(username)
  return akun?.Clue || 'Periksa lagi username dan password, atau pakai Lupa password.'
}