import { render } from "../config/viewEngine";
import * as model from "../models/mahasiswaModel";

// LIST
export const index = async (c) => {
  const data = await model.getAll(); // Tambahkan await
  const success = c.req.query("success");
  const error = c.req.query("error");

  return c.html(
    await render("mahasiswa/index", {
      title: "Data Mahasiswa",
      mahasiswa: data,
      success,
      error,
    }, c)
  );
};

// FORM CREATE
export const createForm = async (c) => {
  return c.html(
    await render("mahasiswa/create", {
      title: "Tambah Mahasiswa",
    }, c)
  );
};

// STORE
export const store = async (c) => {
  const body = await c.req.parseBody();

  // VALIDASI
  if (!body.nama || !body.nim) {
    return c.redirect("/mahasiswa/create?error=Semua field wajib diisi");
  }

  try {
    await model.create({ // Tambahkan await
      nama: body.nama,
      nim: body.nim,
    });
    return c.redirect("/mahasiswa?success=Data berhasil ditambahkan");
  } catch (error) {
    // Menangkap error jika NIM sudah ada di database (karena NIM @unique)
    return c.redirect("/mahasiswa/create?error=Gagal menyimpan data (NIM mungkin sudah terdaftar)");
  }
};

// FORM EDIT
export const editForm = async (c) => {
  const id = c.req.param("id");
  const data = await model.getById(id); // Tambahkan await

  if (!data) {
    return c.redirect("/mahasiswa?error=Data tidak ditemukan");
  }

  return c.html(
    await render("mahasiswa/edit", {
      title: "Edit Mahasiswa",
      mhs: data,
    }, c)
  );
};

// UPDATE
export const updateData = async (c) => {
  const id = c.req.param("id");
  const body = await c.req.parseBody();

  if (!body.nama || !body.nim) {
    return c.redirect(`/mahasiswa/edit/${id}?error=Field tidak boleh kosong`);
  }

  try {
    await model.update(id, { // Tambahkan await
      nama: body.nama,
      nim: body.nim,
    });
    return c.redirect("/mahasiswa?success=Data berhasil diupdate");
  } catch (error) {
    return c.redirect(`/mahasiswa/edit/${id}?error=Gagal mengupdate data`);
  }
};

// DELETE
export const destroy = async (c) => {
  const id = c.req.param("id");
  try {
    await model.remove(id); // Tambahkan await
    return c.redirect("/mahasiswa?success=Data berhasil dihapus");
  } catch (error) {
    return c.redirect("/mahasiswa?error=Gagal menghapus data");
  }
};