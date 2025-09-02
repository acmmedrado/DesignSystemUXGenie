import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";
import { LogoGenieUXColor } from "@/components/icons";
import { ArrowDown2, Filter, Setting2 } from "iconsax-reactjs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

import "@/styles/index.css";
import styles from "./TopBar.module.css";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const update = () => setMatches(m.matches);
    update();
    // compat safari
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

  // fecha menu em clique fora / Esc
  useEffect(() => {
    if (!isMobile) return; // menu só existe no mobile
    function onClickOutside(e: MouseEvent) {
      if (!menuOpen) return;
      const t = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(t) &&
        toggleRef.current &&
        !toggleRef.current.contains(t)
      )
        setMenuOpen(false);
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
      <LogoGenieUXColor
        className={styles.logo}
        onClick={() => navigate("/")}
        aria-label="Ir para a página inicial"
      />

      <div className={styles.right}>
        {!isMobile && (
          <div className={styles.actionsInline} aria-label="Ações principais">
            <button
              type="button"
              className="btn btn--square btn--degrade"
              onClick={openDialog}
            >
              <span className="btn__label">Começar novo estudo</span>
            </button>

            <button
              type="button"
              className={styles.iconBtn}
              aria-label="Filtros"
              onClick={handleFilters}
            >
              <Filter size="20" color="var(--dark-charcoal)" variant="Bold" />
            </button>

            <button
              type="button"
              className={styles.iconBtn}
              aria-label="Configurações"
              onClick={handleSettings}
            >
              <Setting2 size="20" color="var(--dark-charcoal)" variant="Bold" />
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
              onClick={() => setMenuOpen((o) => !o)}
            >
              <ArrowDown2 size="20" color="var(--independence)" />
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
                >
                  <Filter
                    size="18"
                    color="var(--independence)"
                    variant="Bold"
                  />
                  <span>Filtros</span>
                </button>

                <button
                  type="button"
                  role="menuitem"
                  className={styles.dropdownItem}
                  onClick={handleSettings}
                >
                  <Setting2
                    size="18"
                    color="var(--independence)"
                    variant="Bold"
                  />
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
          {!isMobile && <ArrowDown2 size="20" color="var(--independence)" />}
        </div>
      </div>
    </div>
  );
}
