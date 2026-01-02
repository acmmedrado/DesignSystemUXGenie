import type { Meta, StoryObj } from "@storybook/react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/design-system/atoms/dialog";
import { Button } from "@/design-system/atoms/button";

const meta: Meta = {
  title: "Atoms/Dialog",
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Dialog open>
      <DialogContent className="bg-white">
        <DialogHeader>
          <DialogTitle>Configurações rápidas</DialogTitle>
          <DialogDescription>
            Ajuste as preferências antes de continuar.
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-end gap-2">
          <Button className="btn btn--round btn--md btn--white">Cancelar</Button>
          <Button className="btn btn--round btn--md btn--degrade">Salvar</Button>
        </div>
      </DialogContent>
    </Dialog>
  ),
};
