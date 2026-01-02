import type { Meta, StoryObj } from "@storybook/react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/design-system/atoms/table";

const meta: Meta = {
  title: "Atoms/Table",
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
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
