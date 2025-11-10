import { Link } from "react-router-dom";

export function PublicFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D8DCE1] bg-white py-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 text-center text-sm text-[#4F5B69] sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <span>&copy; {currentYear} GenieUX. Todos os direitos reservados.</span>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:justify-end">
          <Link
            to="/termos"
            className="font-medium text-[#00B6C3] transition-colors hover:text-[#008a94] hover:underline"
          >
            Termos de uso
          </Link>
          <Link
            to="/politica-privacidade"
            className="font-medium text-[#00B6C3] transition-colors hover:text-[#008a94] hover:underline"
          >
            Política de Privacidade
          </Link>
        </div>
      </div>
    </footer>
  );
}
