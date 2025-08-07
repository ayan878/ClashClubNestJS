import React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getCoreRowModel,
  useReactTable,
  flexRender,
} from "@tanstack/react-table";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";

import lion from "../../assets/png/lion.png";
import { TbArrowBigLeftFilled, TbArrowBigRightFilled } from "react-icons/tb";
import { useSearch, useNavigate } from "@tanstack/react-router";
import { wingoGameRoute } from "@/routes/user/wingoGameRoute";

// Define the shape of your data
type HistoryItem = {
  period: string;
  result: number;
};

type WingoHistoryResponse = {
  history: HistoryItem[];
  totalPages: number;
};

const WingoHistoryTable: React.FC = () => {
  const { page } = useSearch({ from: wingoGameRoute.id });
  // const page = Number(search.page) || 1;

  const navigate = useNavigate();

  const fetchWingoHistory = async (): Promise<WingoHistoryResponse> => {
    const response = await fetch(
      `http://localhost:3000/wingo-history?page=${page}`
    );
    if (!response.ok) throw new Error("Network response was not ok");
    return response.json();
  };

  const { data, isError, isLoading } =
    useQuery<WingoHistoryResponse>({
      queryKey: ["wingo", page],
      queryFn: fetchWingoHistory,
      refetchOnWindowFocus: true,
    });

  const totalPages = data?.totalPages ?? 1;
  const history = data?.history ?? [];

  const columns: ColumnDef<HistoryItem>[] = [
    {
      accessorKey: "period",
      header: "Period",
    },
    {
      accessorKey: "result",
      header: "Number",
    },
    {
      accessorFn: (row) => (row.result >= 5 ? "Big" : "Small"),
      id: "size",
      header: "Size",
    },
    {
      accessorFn: (row) => {
        if (row.result === 0) return "Voilet";
        return row.result % 2 === 0 ? "Red" : "Green";
      },
      id: "color",
      header: "Color",
    },
  ];

  const table = useReactTable({
    data: history,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  const goToPage = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      navigate({ search: { page: newPage } });
    }
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading data.</div>;

  return (
    <>
      <div
        className="relative w-full rounded-2xl p-2 border-8 border-t-[2.5rem] drop-shadow-[1px_2px_0_#0e2a47]"
        style={{
          backgroundColor: "#2B3270",
          boxShadow:
            "inset 0 2px 0px rgba(0, 255, 255, 0.5), inset 0 -2px 0px rgba(0, 255, 255, 0.5)",
        }}
      >
        <div className="absolute left-1/2 -translate-x-1/2 -top-9 text-xl text-purple-600">
          <span className="text-center">Fancy Table</span>
        </div>

        <img className="absolute -top-14 -right-8 w-16" src={lion} alt="lion" />

        <div className="w-full overflow-x-auto rounded-lg">
          <Table className="sm:mx-auto sm:w-full sm:max-w-sm text-white">
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow
                  key={headerGroup.id}
                  className="drop-shadow-[0px_1px_0_#0e2a47]"
                >
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      colSpan={header.colSpan}
                      className="text-yellow-300 text-lg text-center drop-shadow-[0px_1px_0_grey]"
                    >
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  className="drop-shadow-[1px_1px_0_#0e2a47]"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="text-xs text-center drop-shadow-[0px_1px_0_grey]"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
      {/* Pagination Controls */}
      <div className="w-full flex justify-between items-center px-2 mt-4">
        <button
          onClick={() => goToPage(page - 1)}
          disabled={page <= 1}
          className="flex items-center drop-shadow-[1px_1px_0_grey]"
        >
          <TbArrowBigLeftFilled size={44} className="text-white" />
          <span className="text-white">PREV</span>
        </button>

        <span className="text-yellow-400">
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => goToPage(page + 1)}
          disabled={page >= totalPages}
          className="flex items-center drop-shadow-[1px_1px_0_grey]"
        >
          <span className="text-white">NEXT</span>
          <TbArrowBigRightFilled size={44} className="text-white" />
        </button>
      </div>
    </>
  );
};

export default WingoHistoryTable;
