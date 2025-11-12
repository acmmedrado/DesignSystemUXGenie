import { Category2, Document, Folder2, Setting3 } from "iconsax-reactjs";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type MenuItem = {
  id: number;
  name: string;
  Icon: typeof Folder2;
  path?: string;
};

const menuItems: MenuItem[] = [
  { id: 1, name: "Projetos", Icon: Folder2, path: "/projetos" },
  { id: 2, name: "Artefatos", Icon: Category2, path: "/artefatos" },
  { id: 3, name: "Documentos", Icon: Document },
  { id: 4, name: "Configurações", Icon: Setting3 },
];

export function SideMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeItem, setActiveItem] = useState<string>(menuItems[0]?.name ?? "");

  useEffect(() => {
    const current = menuItems.find((item) =>
      item.path ? location.pathname.startsWith(item.path) : false
    );

    if (current) {
      setActiveItem(current.name);
      return;
    }

    if (location.pathname.startsWith("/persona") || location.pathname.startsWith("/artefatos")) {
      setActiveItem("Artefatos");
    }
  }, [location.pathname]);

  const handleItemClick = (item: MenuItem) => {
    if (item.path) {
      navigate(item.path);
      return;
    }

    setActiveItem(item.name);
  };

  return (
    <div className="flex h-full w-[300px] flex-col bg-white border-r border-[var(--light-silver)]">
      <div className="flex flex-col items-center justify-start gap-6 py-10">
        {menuItems.map((item) => {
          const isActive = item.name === activeItem;
          const color = isActive ? "var(--verdigris)" : "var(--independence)";

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleItemClick(item)}
              className="relative flex flex-col items-center gap-2"
            >
              {isActive && (
                <span className="absolute -left-4 top-1/2 h-[64px] w-1 -translate-y-1/2 rounded-r-full bg-[var(--verdigris)]" />
              )}
              <item.Icon size="24" color={color} variant="Linear" />
              <span style={{ color }} className="typo-body-2">
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
