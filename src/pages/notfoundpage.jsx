import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-soft p-8">
      <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-semibold text-danger">404</p>

        <h1 className="mt-2 text-3xl font-bold text-dark">
          Halaman tidak ditemukan
        </h1>

        <p className="mt-3 text-slate-600">
          Halaman yang kamu buka belum tersedia di EduLens.
        </p>

        <Link
          to="/"
          className="mt-6 inline-flex rounded-2xl bg-primary px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          Kembali ke Dashboard
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;