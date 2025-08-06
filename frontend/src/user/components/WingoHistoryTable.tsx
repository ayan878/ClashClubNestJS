import React from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getCoreRowModel,
  useReactTable,
  flexRender,
} from "@tanstack/react-table";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { CircleArrowRight } from "lucide-react";
import lion from "../../assets/png/lion.png";
import { TbArrowBigLeftFilled, TbArrowBigRightFilled } from "react-icons/tb";

const WingoHistoryTable: React.FC = () => {
  const fetchWingoHistory = async () => {
    const response = await fetch("http://localhost:3000/wingo-history", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      // credentials: "include", // use if needed
    });

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    return response.json();
  };

  const {
    data = [],
    isError,
    isLoading,
  } = useQuery({
    queryKey: ["wingo"],
    queryFn: fetchWingoHistory,
    refetchOnWindowFocus: true,
  });

  const columns = [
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
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading data.</div>;

  console.log(data);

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
        <img
          className="absolute -top-14 -right-8 w-16 "
          src={lion}
          alt="lion"
        />
        <div className="w-full overflow-x-auto rounded-lg">
          <Table className="sm:mx-auto sm:w-full sm:max-w-sm text-white">
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      colSpan={header.colSpan}
                      className="text-indigo-300 text-lg text-center"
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
                <TableRow key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id} className="text-xs text-center">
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
      <div className="w-full flex justify-between items-center px-2">
        <span className="flex items-center drop-shadow-[1px_1px_0_grey]">
          <TbArrowBigLeftFilled
            className="text-white drop-shadow-[px_1px_0_#0e2a47]"
            size={44}
          />
          <span className="text-white drop-shadow-[px_1px_0_#0e2a47]">
            PREV
          </span>
        </span>
        <span className="flex items-center drop-shadow-[1px_1px_0_grey]">
          <span className="text-white drop-shadow-[px_1px_0_#0e2a47]">
            {" "}
            NEXT
          </span>
          <TbArrowBigRightFilled
            className="text-white drop-shadow-[px_1px_0_#0e2a47]"
            size={44}
          />
        </span>
      </div>
    </>
  );
};

export default WingoHistoryTable;
