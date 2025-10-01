import { Category2, Folder2, Home, Notepad2, Setting3 } from "iconsax-reactjs";
import { useState } from "react";

const menuItems = [
  { id: 1, name: "Home", Icon: Home },
  { id: 2, name: "Projetos", Icon: Folder2 },
  { id: 3, name: "Artefatos", Icon: Category2 },
  { id: 4, name: "Documentos", Icon: Notepad2 },
  { id: 5, name: "Configurações", Icon: Setting3 },
];

export function BottomMenu() {
  const [activeItem, setActiveItem] = useState("Home");

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[var(--light-silver)] flex justify-around py-2 lg:hidden">
      {menuItems.map((item) => {
        const isActive = item.name === activeItem;
        const color = isActive ? "var(--verdigris)" : "var(--independence)";

        return (
          <button
            key={item.id}
            onClick={() => setActiveItem(item.name)}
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
