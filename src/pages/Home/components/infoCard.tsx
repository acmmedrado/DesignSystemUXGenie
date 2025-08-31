import { ExportSquare } from "iconsax-reactjs";

export function InfoCard() {
  return (
    <div className="flex flex-col items-start py-3 px-[22px] rounded-[8px] gap-1 bg-white w-[404px] cursor-pointer">
      <div className="flex flex-row items-center justify-between w-full">
        <p className="typo-subtitle-1 text-[var(--dark-charcoal)]">
          Central de ajuda
        </p>
        <ExportSquare size="18" color="var(--independence)" variant="TwoTone" />
      </div>
      <p className="typo-label text-[var(--dark-charcoal)]">
        Perguntas frequentes, dicas e truques.
      </p>
    </div>
  );
}
