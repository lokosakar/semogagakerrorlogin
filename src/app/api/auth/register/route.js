// src/app/api/auth/register/route.js
import { NextResponse } from "next/server";
import connectDB from "../../../lib/db";
import User from "../../../lib/models/user";

export async function POST(req) {
  try {
    await connectDB(); // Konek ke gudang
    const { name, email, password } = await req.json(); // Baca data dari frontend

    // 1. Cek apakah email sudah ada?
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: "Email sudah terdaftar!" }, { status: 400 });
    }

    // 2. Bikin user baru
    const newUser = new User({
      name,
      email,
      password, // Di dunia nyata ini harus di-hash (dienkripsi), tapi buat belajar gpp polosan dulu
      avatar: `https://api.dicebear.com/7.x/miniavs/svg?seed=${email}`
    });

    // 3. Simpan ke MongoDB
    await newUser.save();

    return NextResponse.json({ message: "Registrasi Berhasil!", user: newUser }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Gagal daftar", error: error.message }, { status: 500 });
  }
}