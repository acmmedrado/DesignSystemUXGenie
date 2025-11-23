import { Category2, Document, Folder2, Setting3, Star1 } from "iconsax-reactjs";
import { useCallback, useEffect, useState } from "react";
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

export function BottomMenu() {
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
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[var(--light-silver)] flex justify-around py-2 lg:hidden">
      {menuItems.map((item) => {
        const isActive = item.name === activeItem;
        const color = isActive ? "var(--verdigris)" : "var(--independence)";
        const starColor = "var(--spark-color, #f6d14f)";

        return (
          <button
            key={item.id}
            onClick={() => handleItemClick(item)}
            className="flex flex-col items-center justify-center gap-1 px-2 py-1"
          >
            {item.name === "Avaliação" ? (
              <AnimatedStarIcon
                size={24}
                color={starColor}
                active={isActive}
                hoverOnly
              />
            ) : (
              <item.Icon size="24" color={color} variant="Linear" />
            )}
            <span className="text-xs font-medium" style={{ color }}>
              {item.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
