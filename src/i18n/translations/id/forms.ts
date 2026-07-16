import type { forms as FormsEn } from "../en/forms";

export const forms: typeof FormsEn = {
  pageTitle: "Elemen Formulir",
  checkbox: {
    title: "Kotak Centang",
    default: "Bawaan",
    checked: "Tercentang",
    disabled: "Nonaktif",
  },
  defaultInputs: {
    title: "Input Bawaan",
    input: "Input",
    inputWithPlaceholder: "Input dengan Placeholder",
    emailPlaceholder: "info@gmail.com",
    selectInput: "Input Pilihan",
    selectPlaceholder: "Pilih opsi",
    passwordInput: "Input Kata Sandi",
    passwordPlaceholder: "Masukkan kata sandi Anda",
    datePickerLabel: "Input Pemilih Tanggal",
    datePickerPlaceholder: "Pilih tanggal",
    timePickerLabel: "Input Pemilih Waktu",
    paymentLabel: "Input dengan Pembayaran",
    cardNumberPlaceholder: "Nomor kartu",
  },
  dropzone: {
    title: "Zona Unggah",
    dropHere: "Jatuhkan File di Sini",
    dragDrop: "Seret & Jatuhkan File di Sini",
    hint: "Seret dan jatuhkan gambar PNG, JPG, WebP, SVG Anda di sini atau jelajahi",
    browse: "Jelajahi File",
  },
  fileInput: {
    title: "Input File",
    uploadLabel: "Unggah file",
  },
  inputGroup: {
    title: "Grup Input",
    email: "Email",
    phone: "Telepon",
    phonePlaceholder: "+1 (555) 000-0000",
    emailPlaceholder: "info@gmail.com",
  },
  inputStates: {
    title: "Status Input",
    desc: "Gaya validasi untuk status error, sukses, dan nonaktif pada kontrol formulir.",
    email: "Email",
    emailPlaceholder: "Masukkan email Anda",
    invalidEmail: "Alamat email ini tidak valid.",
    validEmail: "Email valid!",
    disabledPlaceholder: "Email nonaktif",
    disabledHint: "Kolom ini dinonaktifkan.",
  },
  radioButtons: {
    title: "Tombol Radio",
    default: "Bawaan",
    selected: "Terpilih",
    disabled: "Nonaktif",
  },
  selectInputs: {
    title: "Input Pilihan",
    selectInput: "Input Pilihan",
    selectOption: "Pilih Opsi",
    multipleSelect: "Opsi Pilihan Ganda",
  },
  textArea: {
    title: "Kolom input textarea",
    description: "Deskripsi",
    hint: "Silakan masukkan pesan yang valid.",
    defaultPlaceholder: "Masukkan pesan Anda",
  },
  toggleSwitch: {
    title: "Input toggle switch",
    default: "Bawaan",
    checked: "Tercentang",
    disabled: "Nonaktif",
  },
  select: {
    defaultPlaceholder: "Pilih opsi",
  },
  multiSelect: {
    optionPlaceholder: "Pilih opsi",
  },
};
