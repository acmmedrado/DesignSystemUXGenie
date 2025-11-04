import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";

// Ícones (cada arquivo direto no DS, sem barrel)
import IcoArrowDown from "@/design-system/icons/IcoArrowDown";
import IcoFilter from "@/design-system/icons/IcoFilter";
import IcoSetting from "@/design-system/icons/IcoSetting";

// Logo de marca
import LogoGenieUXColor from "@/design-system/brand/LogoGenieUXColor";

// Avatar direto do DS (sem barrel)
import { Avatar, AvatarFallback, AvatarImage } from "@/design-system/atoms/avatar";

import "@/styles/index.css";
import styles from "./TopBar.module.css";
function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const update = () => setMatches(m.matches);
    update();
    try {
      m.addEventListener("change", update);
    } catch {
      m.addListener(update);
    }
    return () => {
      try {
        m.removeEventListener("change", update);
      } catch {
        m.removeListener(update);
      }
    };
  }, [query]);
  return matches;
}

export function TopBar() {
  const navigate = useNavigate();
  const { openDialog } = useMultiStepDialog();
  const isMobile = useMediaQuery("(max-width: 767px)");

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isMobile) return;
    function onClickOutside(e: MouseEvent) {
      if (!menuOpen) return;
      const t = e.target as Node;
      if (
        menuRef.current && !menuRef.current.contains(t) &&
        toggleRef.current && !toggleRef.current.contains(t)
      ) setMenuOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, isMobile]);

  const handleStartStudy = () => {
    setMenuOpen(false);
    openDialog();
  };
  const handleFilters = () => {
    setMenuOpen(false);
    navigate("/filtros");
  };
  const handleSettings = () => {
    setMenuOpen(false);
    navigate("/configuracoes");
  };

  return (
    <div className={styles.topbar}>
      <Link to="/" aria-label="Ir para a página inicial"> <LogoGenieUXColor className={styles.logo} /> </Link>


      <div className={styles.right}>
        {!isMobile && (
          <div className={styles.actionsInline} aria-label="Ações principais">
            <button
              type="button"
              className="btn btn--square btn--degrade"
              onClick={handleStartStudy}
            >
              <span className="btn__label">Começar novo estudo</span>
            </button>

            <button
              type="button"
              className={styles.iconBtn}
              aria-label="Filtros"
              onClick={handleFilters}
              style={{ color: "var(--dark-charcoal)" }}
            >
              <IcoFilter size={20} aria-hidden />
            </button>

            <button
              type="button"
              className={styles.iconBtn}
              aria-label="Configurações"
              onClick={handleSettings}
              style={{ color: "var(--dark-charcoal)" }}
            >
              <IcoSetting size={20} aria-hidden />
            </button>
          </div>
        )}

        {isMobile && (
          <div className={styles.actionsMenu}>
            <button
              ref={toggleRef}
              type="button"
              className={styles.iconBtn}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              aria-controls="topbar-menu"
              onClick={() => setMenuOpen(o => !o)}
              style={{ color: "var(--independence)" }}
            >
              <IcoArrowDown size={20} aria-hidden />
            </button>

            {menuOpen && (
              <div
                id="topbar-menu"
                role="menu"
                ref={menuRef}
                className={styles.dropdown}
              >
                <button
                  type="button"
                  role="menuitem"
                  className={styles.dropdownItem}
                  onClick={handleFilters}
                  style={{ color: "var(--independence)" }}
                >
                  <IcoFilter size={18} aria-hidden />
                  <span>Filtros</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  className={styles.dropdownItem}
                  onClick={handleSettings}
                  style={{ color: "var(--independence)" }}
                >
                  <IcoSetting size={18} aria-hidden />
                  <span>Configurações</span>
                </button>
              </div>
            )}
          </div>
        )}

        <div className={styles.user} role="button" tabIndex={0}>
          <Avatar className="size-6">
            <AvatarImage
              src="https://github.com/shadcn.png"
              alt="Avatar de Ana Medrado"
            />
            <AvatarFallback>AN</AvatarFallback>
          </Avatar>
          <span className={`${styles.userName} typo-body-2`}>Ana Medrado</span>
          {!isMobile && (
            <span style={{ color: "var(--independence)" }}>
              <IcoArrowDown size={20} aria-hidden />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
