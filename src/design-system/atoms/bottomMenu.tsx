import {
  Category2,
  Document,
  Folder2,
  Home,
  Notepad2,
  Setting3,
} from "iconsax-reactjs";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const menuItems = [
  { id: 1, name: "Home", Icon: Home, path: "/" },
  { id: 2, name: "Projetos", Icon: Folder2, path: "/projetos" },
  { id: 3, name: "Cadastro", Icon: Notepad2, path: "/cadastro" },
  { id: 4, name: "Artefatos", Icon: Category2 },
  { id: 5, name: "Documentos", Icon: Document },
  { id: 6, name: "Configurações", Icon: Setting3 },
];

export function BottomMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState("Home");

  useEffect(() => {
    const current = menuItems.find((item) => item.path === location.pathname);
    if (current) {
      setActiveItem(current.name);
    }
  }, [location.pathname]);

  const handleItemClick = (item: (typeof menuItems)[number]) => {
    if (item.path) {
      navigate(item.path);
      return;
    }

    setActiveItem(item.name);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[var(--light-silver)] flex justify-around py-2 lg:hidden">
      {menuItems.map((item) => {
        const isActive = item.name === activeItem;
        const color = isActive ? "var(--verdigris)" : "var(--independence)";

        return (
          <button
            key={item.id}
            onClick={() => handleItemClick(item)}
            className="flex flex-col items-center justify-center gap-1 px-2 py-1"
          >
            <item.Icon size="24" color={color} variant="Linear" />
            <span className="text-xs font-medium" style={{ color }}>
              {item.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
