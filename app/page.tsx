import { BookOpen } from "lucide-react";
import { KelasAktifApp } from "@/components/kelas-aktif-app";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="no-print border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto flex w-full max-w-[1160px] items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[var(--color-primary)] text-white"
              aria-hidden="true"
            >
              <BookOpen className="h-5 w-5" strokeWidth={2} />
            </span>
            <span className="text-lg font-bold tracking-tight text-[var(--color-text)]">
              Mulai Kelas
            </span>
          </div>
          {/* <p className="hidden text-sm text-[var(--color-muted)] sm:block">
            Generator lokal tanpa akun atau API
          </p> */}
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <section className="no-print mb-8 max-w-2xl sm  :mb-10">
          <p className="mb-2 text-xs font-semibold tracking-[0.08em] text-[var(--color-primary)] uppercase">
            Ide aktivitas pembuka kelas
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
            Awali kelas dengan energi yang berbeda.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--color-muted)] sm:text-[1.0625rem]">
            Temukan tiga ide aktivitas pembuka yang sesuai dengan mata pelajaran,
            jenjang, dan tujuan belajar hari ini. Seluruh hasil dipilih dan
            disesuaikan dari katalog template lokal.
          </p>
        </section>

        <KelasAktifApp />
      </main>

      <footer className="no-print mt-12 border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col gap-1 px-4 py-5 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Mulai Kelas. Alat bantu persiapan mengajar berbasis template lokal.</p>
          <p>Data input tidak disimpan ke server maupun penyimpanan browser.</p>
        </div>
      </footer>
    </div>
  );
}
