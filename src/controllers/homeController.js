import { render } from "../config/viewEngine";
import * as mahasiswaModel from "../models/mahasiswaModel";

export const home = async (c) => {
  // Mengambil data mahasiswa dari database
  const dataMahasiswa = await mahasiswaModel.getAll();
  const totalMhs = dataMahasiswa.length;

  const html = await render("home", {
    title: "Dashboard Bun MVC",
    message: "Hello dari Bun + Tailwind ",
    // Mengirim data ke view
    mahasiswa: dataMahasiswa,
    totalMahasiswa: totalMhs,
  });
  
  return c.html(html);
};