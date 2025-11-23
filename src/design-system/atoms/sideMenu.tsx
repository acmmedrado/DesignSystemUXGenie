import { Category2, Document, Folder2, Setting3, Star1 } from "iconsax-reactjs";
import { useEffect, useState, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { usePlatformEvaluationDialog } from "@/contexts/PlatformEvaluationDialogContext";
import { AnimatedStarIcon } from "./AnimatedStarIcon";

type MenuItem = {
  id: number;
  name: string;
  Icon: typeof Folder2;
  path?: string;
};

const menuItems: MenuItem[] = [
  { id: 1, name: "Projetos", Icon: Folder2, path: "/projetos" },
  { id: 2, name: "Artefatos", Icon: Category2, path: "/artefatos" },
  { id: 3, name: "Avaliação", Icon: Star1 },
  { id: 4, name: "Documentos", Icon: Document },
  { id: 5, name: "Configurações", Icon: Setting3 },
];

export function SideMenu() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isOpen: isEvaluationOpen, openDialog: openEvaluationDialog } =
    usePlatformEvaluationDialog();
  const [activeItem, setActiveItem] = useState<string>(menuItems[0]?.name ?? "");

  const syncActiveWithLocation = useCallback(() => {
    const current = menuItems.find((item) =>
      item.path ? location.pathname.startsWith(item.path) : false
    );
    if (current) {
      setActiveItem(current.name);
    }
  }, [location.pathname]);

  useEffect(() => {
    syncActiveWithLocation();
  }, [location.pathname, syncActiveWithLocation]);

  useEffect(() => {
    if (isEvaluationOpen) {
      setActiveItem("Avaliação");
    } else {
      syncActiveWithLocation();
    }
  }, [isEvaluationOpen, syncActiveWithLocation]);

  const handleItemClick = (item: (typeof menuItems)[number]) => {
    if (item.name === "Avaliação") {
      openEvaluationDialog();
      setActiveItem(item.name);
      return;
    }

    if (item.path) {
      navigate(item.path);
      return;
    }

    setActiveItem(item.name);
  };

  return (
    <div className="flex overflow-y-auto flex-col items-center justify-start py-[42px] bg-white min-w-[104px] rounded-r-[20px] gap-6 border-r border-transparent [@media_(max-height:768px)]:border-[var(--light-silver)] [@media_(max-height:768px)]:rounded-none">
      {menuItems.map((item) => {
        const isActive = item.name === activeItem;
        const color = isActive ? "var(--verdigris)" : "var(--independence)";
        const starColor = "var(--spark-color, #f6d14f)";

        return (
          <div
            key={item.id}
            onClick={() => handleItemClick(item)}
            className="relative flex flex-row items-center justify-center px-3 py-3 cursor-pointer"
          >
            {isActive && (
              <div className="fixed left-0 bg-[var(--verdigris)] h-[73px] w-1 rounded-r-[50px]"></div>
            )}

            <div className="flex flex-col gap-[8px] items-center">
              {item.name === "Avaliação" ? (
                <AnimatedStarIcon
                  size={24}
                  color={starColor}
                  active={isActive}
                  hoverOnly
                />
              ) : (
                <item.Icon size="24" color={color} variant={"Linear"} />
              )}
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