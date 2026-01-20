import { DogsliModel } from "./model.js";
import { db } from "../../config/firebase.js";
import { uploader } from "../../utils/uploader.js";

export const services = {
  create: async (data: DogsliModel.dogsliBody) => {
    try {
      const { url: file, ...dataString } = data;
      const fileUrl = await uploader(file);
      const payload = {
        url: fileUrl,
        createdAt: new Date().toISOString(),
        ...dataString,
      };
      const docRef = await db.collection("dogsli").add(payload);
      return { ...payload, id: docRef.id };
    } catch (error) {
      console.error("Error data gagal ditambahkan:", error);
      throw error;
    }
  },
  getAll: async () => {
    try {
      const docRef = await db.collection("dogsli").get();
      return docRef.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
      console.error("Error query:", error);
      throw error;
    }
  },
  getbyName: async (fieldName: string, value: string) => {
    try {
      // Trik Unicode: \uf8ff adalah karakter unicode paling akhir
      // Jadi logika-nya: Cari yg >= "Anj" DAN <= "Anj" + Karakter Terakhir
      const endText = value + "\uf8ff";

      const docRef = await db.collection("dogsli")
        .where(fieldName, ">=", value)
        .where(fieldName, "<=", endText)
        .get();

      if (docRef.empty) {
        return { message: "data tidak ditemukan" };
      }

      return docRef.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
    } 
    catch(error) {
        console.error("Error query:", error);
        throw error;
    }
  },
  delete: async (id: string) => {
    const docRef = await db.collection("dogsli").doc(id).delete();
    return { message: `berhasil menghapus dogsli: "${id}"` };
  },
};
