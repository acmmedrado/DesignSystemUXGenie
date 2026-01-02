import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import TextFieldSearch from "@/design-system/atoms/TextFieldSearch";
import { Input } from "@/design-system/atoms/input";
import { SwitchSmall } from "@/design-system/atoms/SwitchSmall";
import { Textarea } from "@/design-system/atoms/textarea";
import { Badge } from "@/design-system/atoms/badge";
import { FileUpload } from "@/design-system/atoms/FileUpload";
import { LoadingOverlay } from "@/design-system/atoms/loadingOverlay";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/design-system/atoms/dialog";
import { TopBar } from "@/design-system/atoms/topBar";
import { AnimatedStarIcon } from "@/design-system/atoms/AnimatedStarIcon";
import { Progress } from "@/design-system/atoms/progress";
import { Checkbox } from "@/design-system/atoms/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/design-system/atoms/table";
import { ChatSendButton } from "@/design-system/atoms/ChatSendButton";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/design-system/atoms/avatar";
import { Alert, AlertTitle, AlertDescription } from "@/design-system/atoms/alert";
import { SideMenu } from "@/design-system/atoms/sideMenu";
import { Pagination } from "@/design-system/atoms/pagination";
import { Button } from "@/design-system/atoms/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/design-system/atoms/select";
import { BottomMenu } from "@/design-system/atoms/bottomMenu";
import { ChatInput } from "@/design-system/atoms/ChatInput";

const meta: Meta = {
  title: "Design System/Atoms",
};

export default meta;

type Story = StoryObj;

function TextFieldSearchExample() {
  const [value, setValue] = useState("");
  return (
    <div className="max-w-md">
      <TextFieldSearch
        value={value}
        onValueChange={setValue}
        placeholder="Buscar personas"
      />
    </div>
  );
}

export const SearchField: Story = {
  render: () => <TextFieldSearchExample />,
};

export const Inputs: Story = {
  render: () => (
    <div className="flex flex-col gap-4 max-w-md">
      <Input placeholder="Digite algo" />
      <Textarea placeholder="Conte mais detalhes" />
    </div>
  ),
};

export const Switches: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <SwitchSmall defaultChecked />
      <SwitchSmall />
    </div>
  ),
};

export const Badges: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge>Beta</Badge>
      <Badge variant="outline">Novo</Badge>
    </div>
  ),
};

export const FileUploader: Story = {
  render: () => (
    <FileUpload
      files={[
        { key: "1", name: "brief.pdf", status: "completed" },
        { key: "2", name: "wireframe.png", status: "uploading" },
      ]}
      onAddFiles={() => undefined}
      onRemoveFile={() => undefined}
    />
  ),
};

export const Overlay: Story = {
  render: () => (
    <LoadingOverlay text="Carregando dados" />
  ),
};

export const DialogExample: Story = {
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

export const TopBarStory: Story = {
  render: () => <TopBar />,
};

export const StarIcon: Story = {
  render: () => <AnimatedStarIcon size={32} color="#00B6C3" active />,
};

export const ProgressBar: Story = {
  render: () => (
    <div className="max-w-sm">
      <Progress value={64} />
    </div>
  ),
};

export const Checkboxes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Checkbox checked sizePx={20} radiusPx={6} />
      <Checkbox sizePx={20} radiusPx={6} />
    </div>
  ),
};

export const TableExample: Story = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Nome</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Atualizado</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Persona A</TableCell>
          <TableCell>Ativa</TableCell>
          <TableCell>12/03/2024</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Persona B</TableCell>
          <TableCell>Em revisão</TableCell>
          <TableCell>08/03/2024</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};

export const ChatActions: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <ChatInput placeholder="Digite sua mensagem" />
      <ChatSendButton />
    </div>
  ),
};

export const AvatarStory: Story = {
  render: () => (
    <Avatar>
      <AvatarImage src="https://placehold.co/64x64" alt="Storybook User" />
      <AvatarFallback>SB</AvatarFallback>
    </Avatar>
  ),
};

export const AlertStory: Story = {
  render: () => (
    <Alert>
      <AlertTitle>Atualização disponível</AlertTitle>
      <AlertDescription>
        Nova versão do projeto pronta para revisão.
      </AlertDescription>
    </Alert>
  ),
};

export const SideMenuStory: Story = {
  render: () => <SideMenu />,
};

function PaginationExample() {
  const [page, setPage] = useState(1);

  return (
    <Pagination
      currentPage={page}
      totalItems={42}
      pageSize={5}
      onPageChange={setPage}
    />
  );
}

export const PaginationStory: Story = {
  render: () => <PaginationExample />,
};

export const Buttons: Story = {
  render: () => (
    <div className="flex gap-3">
      <Button className="btn btn--round btn--md btn--degrade">Primário</Button>
      <Button className="btn btn--round btn--md btn--white">Secundário</Button>
    </div>
  ),
};

function SelectExample() {
  const [value, setValue] = useState("pt");

  return (
    <Select value={value} onValueChange={setValue}>
      <SelectTrigger className="w-[220px]">
        <SelectValue placeholder="Idioma" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="pt">Português</SelectItem>
        <SelectItem value="en">Inglês</SelectItem>
        <SelectItem value="es">Espanhol</SelectItem>
      </SelectContent>
    </Select>
  );
}

export const SelectStory: Story = {
  render: () => <SelectExample />,
};

export const BottomMenuStory: Story = {
  render: () => <BottomMenu />,
};
