import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";
import { useQuery, useQueryClient } from "@tanstack/react-query";

// Ícones (cada arquivo direto no DS, sem barrel)
import IcoArrowDown from "@/design-system/icons/IcoArrowDown";
import IcoFilter from "@/design-system/icons/IcoFilter";
import IcoSetting from "@/design-system/icons/IcoSetting";

// Logo de marca
import LogoGenieUXColor from "@/design-system/brand/LogoGenieUXColor";

// Avatar direto do DS (sem barrel)
import { Avatar, AvatarFallback, AvatarImage } from "@/design-system/atoms/avatar";
import { clearAuthToken, getStoredToken } from "@/services/auth-storage";
import { setHttpClientAuthToken } from "@/services/httpClient";
import { getCurrentUser } from "@/services/user";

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
  const queryClient = useQueryClient();
  const isMobile = useMediaQuery("(max-width: 767px)");

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const userMenuRef = useRef<HTMLDivElement | null>(null);
  const userToggleRef = useRef<HTMLButtonElement | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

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

  useEffect(() => {
    if (!userMenuOpen) return;

    function onClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (
        userMenuRef.current && !userMenuRef.current.contains(target) &&
        userToggleRef.current && !userToggleRef.current.contains(target)
      ) {
        setUserMenuOpen(false);
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setUserMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [userMenuOpen]);

  const hasToken = Boolean(getStoredToken()?.value);

  useEffect(() => {
    if (!hasToken) {
      setUserMenuOpen(false);
    }
  }, [hasToken]);

  const { data: currentUser } = useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    enabled: hasToken,
    staleTime: 5 * 60 * 1000,
  });

  const displayName = useMemo(() => {
    const nameLike =
      currentUser?.fullName?.trim() ||
      currentUser?.name?.trim() ||
      currentUser?.email?.split("@")[0]?.trim();

    if (nameLike && nameLike.length > 0) {
      return nameLike;
    }

    return "Usuário";
  }, [currentUser]);

  const avatarSrc = useMemo(() => {
    const value = currentUser?.avatarUrl;

    if (typeof value !== "string") {
      return undefined;
    }

    const trimmed = value.trim();

    return trimmed.length > 0 ? trimmed : undefined;
  }, [currentUser?.avatarUrl]);

  const initials = useMemo(() => {
    const name = displayName.trim();

    if (!name) {
      return "?";
    }

    const parts = name.split(/\s+/);

    if (parts.length === 1) {
      return parts[0].slice(0, 2).toUpperCase();
    }

    const first = parts.at(0)?.charAt(0) ?? "";
    const last = parts.at(-1)?.charAt(0) ?? "";

    return `${first}${last}`.toUpperCase();
  }, [displayName]);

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
  const handleLogout = () => {
    setUserMenuOpen(false);
    clearAuthToken();
    setHttpClientAuthToken(null);
    queryClient.removeQueries();
    navigate("/acessar");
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

        <div className={styles.userWrapper}>
          <button
            ref={userToggleRef}
            type="button"
            className={styles.user}
            aria-haspopup="menu"
            aria-expanded={userMenuOpen}
            aria-controls="user-menu"
            onClick={() => setUserMenuOpen((open) => !open)}
          >
            <Avatar className="size-6">
              <AvatarImage
                src={avatarSrc}
                alt={`Avatar de ${displayName}`}
              />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <span className={`${styles.userName} typo-body-2`}>{displayName}</span>
            {!isMobile && (
              <span style={{ color: "var(--independence)" }}>
                <IcoArrowDown size={20} aria-hidden />
              </span>
            )}
          </button>

          {userMenuOpen && (
            <div
              id="user-menu"
              role="menu"
              ref={userMenuRef}
              className={styles.dropdown}
            >
              <button
                type="button"
                role="menuitem"
                className={styles.dropdownItem}
                onClick={handleLogout}
              >
                Sair
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
