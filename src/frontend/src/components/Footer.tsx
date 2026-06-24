import { Link } from "@tanstack/react-router";
import { BookOpen, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t bg-muted/40">
      <div className="container px-4 py-8 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <Link
              to="/"
              className="flex items-center gap-2 font-display text-lg font-bold text-primary"
              data-ocid="footer.logo_link"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <BookOpen className="h-4 w-4" />
              </div>
              LatihanSoal
            </Link>
            <p className="text-sm text-muted-foreground">
              Platform latihan soal terbaik di Indonesia. Persiapkan dirimu
              untuk meraih prestasi terbaik.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-foreground">
              Tautan Cepat
            </h3>
            <nav className="flex flex-col gap-2">
              <Link
                to="/"
                className="text-sm text-muted-foreground transition-smooth hover:text-primary"
                data-ocid="footer.link.beranda"
              >
                Beranda
              </Link>
              <Link
                to="/quizzes"
                className="text-sm text-muted-foreground transition-smooth hover:text-primary"
                data-ocid="footer.link.paket_soal"
              >
                Paket Soal
              </Link>
              <Link
                to="/dashboard"
                className="text-sm text-muted-foreground transition-smooth hover:text-primary"
                data-ocid="footer.link.dashboard"
              >
                Dashboard
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div className="space-y-3">
            <h3 className="font-display text-sm font-semibold text-foreground">
              Hubungi Kami
            </h3>
            <p className="text-sm text-muted-foreground">
              Email: support@latihansoal.id
            </p>
            <p className="text-sm text-muted-foreground">
              Telepon: +62 812-3456-7890
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} LatihanSoal. Semua hak dilindungi.
          </p>
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            Dibuat dengan <Heart className="h-3 w-3 text-accent" /> menggunakan{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary transition-smooth hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
