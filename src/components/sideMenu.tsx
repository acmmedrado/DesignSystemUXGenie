import { Category2, Folder2, Home, Notepad2, Setting3 } from "iconsax-reactjs";
import { useState } from "react";

const menuItems = [
  { id: 1, name: "Home", Icon: Home },
  { id: 2, name: "Projetos", Icon: Folder2 },
  { id: 3, name: "Artefatos", Icon: Category2 },
  { id: 4, name: "Documentos", Icon: Notepad2 },
  { id: 5, name: "Configurações", Icon: Setting3 },
];

export function SideMenu() {
  const [activeItem, setActiveItem] = useState("Home");

  return (
    <div className="flex overflow-y-auto flex-col items-center justify-start py-[42px] bg-white min-w-[104px] rounded-r-[20px] gap-6 border-r border-transparent [@media_(max-height:768px)]:border-[var(--light-silver)] [@media_(max-height:768px)]:rounded-none">
      {menuItems.map((item) => {
        const isActive = item.name === activeItem;
        const color = isActive ? "var(--verdigris)" : "var(--independence)";

        return (
          <div
            key={item.id}
            onClick={() => setActiveItem(item.name)}
            className="relative flex flex-row items-center justify-center px-3 py-3 cursor-pointer"
          >
            {isActive && (
              <div className="fixed left-0 bg-[var(--verdigris)] h-[73px] w-1 rounded-r-[50px]"></div>
            )}

            <div className="flex flex-col gap-[8px] items-center">
              <item.Icon size="24" color={color} variant={"Linear"} />
              <p style={{ color: color }} className="typo-body-2">
                {item.name}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
