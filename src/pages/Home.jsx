import { useState, useEffect } from "react";
import { ChevronDown, Plus, X } from "lucide-react";
import CourseCard from "../components/CourseCard";
import Footer from "../components/Footer";

const DUMMY_COURSES = [
  { id: 1, title: "Big 4 Auditor Financial Analyst", description: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan...", thumbnail: "/img/card1.jpg", instructor_name: "Jenna Ortega", instructor_title: "Senior Accountant di Gojek", instructor_avatar: "/img/ava1.png", rating: 3.5, total_reviews: 86, price: 300000, category_id: 1 },
  { id: 2, title: "Digital Marketing Mastery", description: "Pelajari strategi marketing digital dari ahlinya...", thumbnail: "/img/card2.jpg", instructor_name: "Jenna Ortega", instructor_title: "Marketing Director di Tokopedia", instructor_avatar: "/img/ava2.png", rating: 4.5, total_reviews: 120, price: 450000, category_id: 1 },
  { id: 3, title: "UI/UX Design Fundamentals", description: "Kuasai prinsip desain yang baik...", thumbnail: "/img/card3.jpg", instructor_name: "Jenna Ortega", instructor_title: "Lead Designer di Gojek", instructor_avatar: "/img/ava3.png", rating: 4.8, total_reviews: 95, price: 500000, category_id: 2 },
  { id: 4, title: "Fullstack Web Development with MERN", description: "Bangun aplikasi web modern dari nol sampai deployment...", thumbnail: "/img/card4.jpg", instructor_name: "Angela Yu", instructor_title: "Software Engineer di Google", instructor_avatar: "/img/ava4.png", rating: 4.9, total_reviews: 210, price: 750000, category_id: 3 },
  { id: 5, title: "Data Science for Beginners", description: "Pelajari Python, Pandas, dan cara mengolah data raksasa...", thumbnail: "/img/card5.jpg", instructor_name: "Andrew Ng", instructor_title: "AI Researcher di Stanford", instructor_avatar: "/img/ava5.png", rating: 4.7, total_reviews: 340, price: 600000, category_id: 3 },
  { id: 6, title: "Professional Human Resources Management", description: "Langkah taktis mengelola talenta di perusahaan startup...", thumbnail: "/img/card6.jpg", instructor_name: "Maudy Ayunda", instructor_title: "HR Consultant", instructor_avatar: "/img/ava6.png", rating: 4.2, total_reviews: 55, price: 250000, category_id: 4 },
  { id: 7, title: "Mastering Excel for Business", description: "Dari rumus dasar sampai Pivot Table dan Dashboard...", thumbnail: "/img/card7.jpg", instructor_name: "Ken Willboy", instructor_title: "Data Analyst di Shopee", instructor_avatar: "/img/ava7.png", rating: 4.0, total_reviews: 150, price: 150000, category_id: 1 },
  { id: 8, title: "Copywriting yang Menjual", description: "Teknik menulis iklan yang bikin orang langsung checkout...", thumbnail: "/img/card8.jpg", instructor_name: "Raditya Dika", instructor_title: "Content Strategist", instructor_avatar: "/img/ava8.png", rating: 4.6, total_reviews: 98, price: 350000, category_id: 2 },
  { id: 9, title: "Cyber Security Essentials", description: "Lindungi sistem dari serangan hacker dengan teknik terbaru...", thumbnail: "/img/card9.jpg", instructor_name: "Kevin Mitnick", instructor_title: "Security Consultant", instructor_avatar: "/img/ava9.png", rating: 4.8, total_reviews: 125, price: 850000, category_id: 3 },
];

const CATEGORIES = [
  { id: 1, name: "Pemasaran" },
  { id: 2, name: "Desain" },
  { id: 3, name: "Pengembangan Diri" },
  { id: 4, name: "Bisnis" },
];

// ─── Modal Form (Tambah & Edit) ─────────────────────────────────────────────
const CourseModal = ({ isOpen, onClose, onSubmit, initialData, categories }) => {
  const empty = {
    title: "", description: "", thumbnail: "",
    instructor_name: "", instructor_title: "", instructor_avatar: "",
    rating: "", total_reviews: "", price: "", category_id: "",
  };

  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    setForm(initialData ? { ...empty, ...initialData } : empty);
    setError("");
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError("Judul kelas wajib diisi."); return; }
    onSubmit({
      ...form,
      price: Number(form.price) || 0,
      rating: Number(form.rating) || 0,
      total_reviews: Number(form.total_reviews) || 0,
      category_id: Number(form.category_id) || null,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b sticky top-0 bg-white z-10">
          <h2 className="text-xl font-bold text-gray-900">
            {initialData ? "Edit Kelas" : "Tambah Kelas Baru"}
          </h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-gray-100 text-gray-500">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">{error}</div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Judul Kelas <span className="text-red-500">*</span></label>
            <input name="title" value={form.title} onChange={handleChange} placeholder="Masukkan judul kelas"
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Deskripsi singkat kelas" rows={3}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
            <select name="category_id" value={form.category_id} onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 bg-white">
              <option value="">-- Pilih Kategori --</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL Thumbnail</label>
            <input name="thumbnail" value={form.thumbnail} onChange={handleChange} placeholder="/img/card1.jpg atau https://..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            {form.thumbnail && (
              <img src={form.thumbnail} alt="preview" className="mt-2 h-24 w-full object-cover rounded-lg border"
                onError={(e) => (e.target.style.display = "none")} />
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nama Instruktur</label>
              <input name="instructor_name" value={form.instructor_name} onChange={handleChange} placeholder="Jenna Ortega"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Jabatan Instruktur</label>
              <input name="instructor_title" value={form.instructor_title} onChange={handleChange} placeholder="Senior Dev di Gojek"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL Avatar Instruktur</label>
            <input name="instructor_avatar" value={form.instructor_avatar} onChange={handleChange} placeholder="/img/ava1.png atau https://..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
              <input name="rating" type="number" min="0" max="5" step="0.1" value={form.rating} onChange={handleChange} placeholder="4.5"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Total Review</label>
              <input name="total_reviews" type="number" min="0" value={form.total_reviews} onChange={handleChange} placeholder="86"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Harga (Rp)</label>
              <input name="price" type="number" min="0" value={form.price} onChange={handleChange} placeholder="300000"
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose}
              className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50">
              Batal
            </button>
            <button type="submit"
              className="flex-1 px-4 py-2.5 rounded-lg bg-orange-500 text-white text-sm font-medium hover:bg-orange-600">
              {initialData ? "Simpan Perubahan" : "Tambah Kelas"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Confirm Delete Modal ───────────────────────────────────────────────────
const ConfirmModal = ({ isOpen, onClose, onConfirm, courseName }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
          <svg className="h-7 w-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">Hapus Kelas?</h3>
        <p className="text-sm text-gray-500 mb-6">
          <span className="font-semibold text-gray-700">"{courseName}"</span> akan dihapus permanen.
        </p>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 px-4 py-2.5 rounded-lg border border-gray-300 text-gray-700 text-sm font-medium hover:bg-gray-50">Batal</button>
          <button onClick={onConfirm} className="flex-1 px-4 py-2.5 rounded-lg bg-red-500 text-white text-sm font-medium hover:bg-red-600">Hapus</button>
        </div>
      </div>
    </div>
  );
};

// ─── Home ───────────────────────────────────────────────────────────────────
const Home = () => {
  // Ambil dari localStorage, kalau belum ada pakai DUMMY_COURSES
  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem("vb_courses");
      return saved ? JSON.parse(saved) : DUMMY_COURSES;
    } catch {
      return DUMMY_COURSES;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState("");

  // Auto-simpan ke localStorage setiap courses berubah
  useEffect(() => {
    localStorage.setItem("vb_courses", JSON.stringify(courses));
  }, [courses]);

  // ── Create ────────────────────────────────────────────────────────────────
  const handleCreate = (formData) => {
    const newCourse = { ...formData, id: Date.now() };
    setCourses((prev) => [newCourse, ...prev]);
    showToast("✅ Kelas berhasil ditambahkan!");
  };

  // ── Update ────────────────────────────────────────────────────────────────
  const handleUpdate = (formData) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === editingCourse.id ? { ...c, ...formData } : c))
    );
    showToast("✅ Kelas berhasil diperbarui!");
  };

  // ── Delete ────────────────────────────────────────────────────────────────
  const handleDelete = () => {
    setCourses((prev) => prev.filter((c) => c.id !== deleteTarget.id));
    setDeleteTarget(null);
    showToast("🗑️ Kelas berhasil dihapus.");
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const openAddModal = () => { setEditingCourse(null); setModalOpen(true); };
  const openEditModal = (course) => { setEditingCourse(course); setModalOpen(true); };
  const handleModalSubmit = (data) => editingCourse ? handleUpdate(data) : handleCreate(data);

  const filteredCourses =
    selectedCategory === "all"
      ? courses
      : courses.filter((c) => c.category_id === selectedCategory);

  return (
    <div className="min-h-screen bg-[#FFF8EE] pt-16">
      {/* Toast */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 bg-gray-900 text-white text-sm px-5 py-3 rounded-xl shadow-xl">
          {toast}
        </div>
      )}

      {/* Modals */}
      <CourseModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleModalSubmit}
        initialData={editingCourse}
        categories={CATEGORIES}
      />
      <ConfirmModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        courseName={deleteTarget?.title}
      />

      {/* Hero Section */}
      <section className="relative h-full flex flex-col items-center justify-center text-center text-white px-4 sm:px-6">
        <div className="absolute h-[300px] sm:h-[360px] md:h-[420px] rounded-2xl overflow-hidden left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] md:w-[calc(100%-6rem)] lg:w-[calc(100%-8rem)] max-w-7xl">
          <img src="/img/hero.jpg" alt="Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3 sm:mb-4 leading-tight px-2 sm:px-0">
              Revolusi Pembelajaran: Temukan Ilmu Baru melalui Platform Video Interaktif!
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-white/90 mb-6 sm:mb-8 max-w-3xl mx-auto px-2 sm:px-0">
              Temukan ilmu baru yang menarik dan mendalam melalui koleksi video pembelajaran berkualitas tinggi.
            </p>
            <a href="#kelas" className="inline-block w-full sm:w-auto bg-green-500 hover:bg-green-600 px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-semibold transition shadow-lg text-sm sm:text-base">
              Temukan Video Course untuk Dipelajari
            </a>
          </div>
        </div>
      </section>

      {/* Course Section */}
      <section id="kelas" className="py-16">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
          <div className="text-center mb-12">
            <h2 className="section-title">Koleksi Video Pembelajaran Unggulan</h2>
            <p className="section-subtitle">Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!</p>
          </div>

          {/* Filter + Tombol Tambah */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
            <button onClick={() => setSelectedCategory("all")}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${selectedCategory === "all" ? "bg-orange-600 text-white shadow-lg" : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"}`}>
              Semua Kelas
            </button>
            {CATEGORIES.map((cat) => (
              <button key={cat.id} onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${selectedCategory === cat.id ? "bg-orange-600 text-white shadow-lg" : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"}`}>
                {cat.name}
              </button>
            ))}
            <button onClick={openAddModal}
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold bg-orange-600 text-white hover:bg-orange-700 shadow-md transition-all duration-300">
              <Plus className="h-4 w-4" />
              Tambah Kelas
            </button>
          </div>

          {/* Grid */}
          {filteredCourses.length === 0 ? (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-200 rounded-full mb-6">
                <ChevronDown className="h-10 w-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Tidak ada kelas ditemukan</h3>
              <p className="text-gray-600 mb-6">Coba pilih kategori lain</p>
              <button onClick={openAddModal}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors">
                <Plus className="h-4 w-4" />
                Tambah Kelas Pertama
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onEdit={openEditModal}
                  onDelete={(c) => setDeleteTarget(c)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative py-16 text-white overflow-hidden">
        <div className="absolute h-[360px] md:h-[420px] rounded-2xl overflow-hidden left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] sm:w-[calc(100%-4rem)] md:w-[calc(100%-6rem)] lg:w-[calc(100%-8rem)] max-w-7xl">
          <img src="/img/cta.jpg" alt="Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative text-center text-white px-6 md:px-16 py-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Mau Belajar Lebih Banyak?</h3>
            <p className="mb-6 text-gray-200">Daftarkan email kamu untuk update course terbaru.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <input type="email" placeholder="Email kamu"
                className="px-4 py-3 rounded-lg text-gray-800 w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-orange-500" />
              <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg font-semibold transition-colors shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
