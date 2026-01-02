import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { Pagination } from "@/design-system/atoms/pagination";

const meta: Meta<typeof Pagination> = {
  title: "Atoms/Pagination",
  component: Pagination,
};

export default meta;

type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  render: () => {
    const [page, setPage] = useState(1);
    return (
      <Pagination
        currentPage={page}
        totalItems={42}
        pageSize={5}
        onPageChange={setPage}
      />
    );
  },
};
