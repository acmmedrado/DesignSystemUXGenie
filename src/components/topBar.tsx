import Logo from "@/assets/logo.svg";
import { ArrowDown2, Filter, Setting2 } from "iconsax-reactjs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { useMultiStepDialog } from "@/contexts/MultiStepDialogContext";
import { useNavigate } from "react-router";

export function TopBar() {
  const navigate = useNavigate();
  const { openDialog } = useMultiStepDialog();

  return (
    <div className="w-full flex flex-row items-center justify-between py-4 pl-10 pr-[30px] bg-white border-b border-[var(--light-silver)]">
      <img
        src={Logo}
        className="cursor-pointer"
        onClick={() => navigate(`/`)}
      />
      <div className="flex flex-row items-center gap-3">
        <Button variant={"bg-gradient-light-rounded"} onClick={openDialog}>
          Começar novo estudo
        </Button>
        <div className="h-10 w-10 bg-[var(--ghost-white)] flex items-center justify-center rounded-[8px] cursor-pointer">
          <Filter size="20" color="var(--dark-charcoal)" variant="Bold" />
        </div>
        <div className="h-10 w-10 bg-[var(--ghost-white)] flex items-center justify-center rounded-[8px] cursor-pointer">
          <Setting2 size="20" color="var(--dark-charcoal)" variant="Bold" />
        </div>
        <div className="flex flex-row items-center gap-[8px] bg-[var(--ghost-white)] cursor-pointer rounded-[6px] py-[8px] px-3 text-[var(--independence)] typo-body-2">
          <Avatar className="size-6">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          Ana Medrado
          <ArrowDown2 size="20" color="var(--independence)" />
        </div>
      </div>
    </div>
  );
}
