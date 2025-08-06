import socket from "@/socket";
import React, { useState } from "react";
import { toast } from "react-toastify";

// Type for props
import { Dispatch, SetStateAction } from "react";

type BetProps = {
  isOpen: boolean;
  onClose: () => void;
  ballColor: string | string[]; 
  ballNumber: number | null;
  period: number;
  duration: number;
  setShowModal: Dispatch<SetStateAction<boolean>>;
};

const WingoBetModal: React.FC<BetProps> = ({
  isOpen,
  onClose,
  ballColor,
  ballNumber,
  period,
  duration,
  setShowModal,
}) => {
  const [balance, setBalance] = useState<number>(1);
  const [quantity, setQuantity] = useState<number>(1);
  const [multiplier, setMultiplier] = useState<number>(1);
  const [agreed, setAgreed] = useState<boolean>(true);

  const balanceOptions: number[] = [1, 10, 100, 1000];
  const multipliers: number[] = [1, 5, 10, 20, 50, 100];

  const totalAmount = balance * quantity * multiplier;

  if (!isOpen) return null;

  const size =
    ballColor === "#5088D3" ? "Small" : ballColor === "#DD9138" ? "Big" : "";

  let definedColor = "";
  if (ballNumber === null || ballNumber === undefined) {
    definedColor =
      ballColor === "#1AB355"
        ? "Green"
        : ballColor === "#9B48DB"
        ? "Voilet"
        : ballColor === "#D23838"
        ? "Red"
        : "";
  }

  const gameType = `Wingo-${duration / 60 === 0.5 ? "30" : duration / 60}`; // Type definition for the function args

  const handleBetSubmit = async (
    gameType: string,
    definedColor: string,
    number: number | null,
    size: string,
    duration: number,
    totalAmount: number,
    period: number
  ) => {
    if (totalAmount <= 0) {
      return toast("Please enter a valid amount");
    }

    if (number === null && !definedColor && !size) {
      return alert("Please bet on at least one: Number, Color, or Size");
    }

    const payload = {
      period,
      duration,
      userId: socket.id,
      betNumber: number ?? null,
      totalAmount,
    };

    try {
      const response = await fetch("http://localhost:3000/wingo-bet", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const dataText = await response.text();
      let data: any = {};
      try {
        data = JSON.parse(dataText);
      } catch (err) {
        console.error("❌ Invalid JSON response:", dataText);
      }

      if (response.ok && data.success) {
        toast.success("Bet placed successfully!");
        socket.emit("wingo-bet", payload);
        setShowModal(false);
      } else {
        toast.error(data?.message || "Bet submission failed");
      }
    } catch (error) {
      console.error("❌ Error submitting bet:", error);
      toast.error("Something went wrong.");
    }
  };

  return (
    <div
      className="fixed inset-0 flex justify-center items-end bg-transparent z-50"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.5)",
      }}
      onClick={onClose}
    >
      <div
        className="relative z-50 border-t-[1.5rem] border-r-8 border-l-8 w-full max-w-lg mx-3 text-white rounded-t-[5rem] overflow-hidden"
        style={{
          maxHeight: "90%",
          backgroundColor: "#1e1b2e",
          boxShadow:
            "inset 0 2px 2px rgba(0, 255, 255, 0.5), inset 0 -2px 2px rgba(0, 255, 255, 0.5)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ backgroundColor: "#2B3270" }}>
          <div
            className="flex flex-col items-center justify-center h-20 p-1 text-center"
            style={{
              clipPath: "polygon(100% 0, 100% 67%, 50% 95%, 0 67%, 0 0)",
              background:
                typeof ballColor === "string"
                  ? ballColor
                  : ballColor.length === 2 && ballColor[0] === "#1AB355"
                  ? `linear-gradient(45deg, ${ballColor[0]}, #9B48DB)`
                  : `linear-gradient(45deg, ${ballColor[0]}, #9B48DB)`,
            }}
          >
            <h3 className="text-lg font-semibold">{gameType}</h3>

            <p className="text-sm">
              Select
              {ballNumber ??
                (ballColor === "#1AB355"
                  ? "Green"
                  : ballColor === "#9B48DB"
                  ? "Voilet"
                  : ballColor === "#5088D3"
                  ? "Small"
                  : ballColor === "#DD9138"
                  ? "Big"
                  : "Red")}
            </p>
          </div>
        </div>
        {/* Balance */}
        <div className="p-3">
          <div className="flex justify-between items-center flex-wrap">
            <p className="mb-2 text-xs">Balance</p>
            <div className="flex gap-1 flex-wrap justify-end">
              {balanceOptions.map((val) => (
                <button
                  key={val}
                  onClick={() => setBalance(val)}
                  className={`rounded px-2 py-1 text-xs min-w-[2.5rem] ${
                    balance === val ? "text-white" : "text-gray-300"
                  }`}
                  style={{
                    backgroundColor:
                      balance === val
                        ? typeof ballColor === "string"
                          ? ballColor
                          : ballColor[0]
                        : "#2B3270",
                  }}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* Quantity */}
        <div className="p-3 flex justify-between items-center">
          <p className="mb-2 text-xs">Quantity</p>
          <div className="flex items-center gap-1">
            <button
              className="border-0 rounded text-white w-8 h-8 text-lg bg-[#2B3270]"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
            >
              −
            </button>

            <span className="flex items-center justify-center w-16 h-8 bg-[#374992] rounded text-sm">
              {quantity}
            </span>

            <button
              className="border-0 rounded text-white w-8 h-8 text-lg"
              onClick={() => setQuantity((prev) => prev + 1)}
              style={{
                backgroundColor:
                  typeof ballColor === "string" ? ballColor : ballColor[0],
              }}
            >
              +
            </button>
          </div>
        </div>
        {/* Multiplier */}
        <div className="p-3 flex gap-1 flex-wrap">
          {multipliers.map((x) => (
            <button
              key={x}
              onClick={() => setMultiplier(x)}
              className={`rounded px-3 py-1 text-xs min-w-[3rem] ${
                multiplier === x ? "text-white" : "text-gray-300"
              }`}
              style={{
                backgroundColor:
                  multiplier === x
                    ? typeof ballColor === "string"
                      ? ballColor
                      : ballColor[0]
                    : "#2B3270",
              }}
            >
              X{x}
            </button>
          ))}
        </div>
        {/* Agreement */}
        <div className="p-3 flex items-center gap-2">
          <input
            type="checkbox"
            checked={agreed}
            onChange={() => setAgreed(!agreed)}
            className="w-4 h-4 accent-blue-500"
          />

          <label className="text-xs ml-4">
            I agree
            <span className="text-red-500">《Pre-sale rules》</span>
          </label>
        </div>
        {/* Buttons */}
        <div className="mt-2 flex justify-between">
          <button
            onClick={onClose}
            className="w-1/4 text-white py-2 rounded"
            style={{ backgroundColor: "#2B3270" }}
          >
            Cancel
          </button>

          <button
            className="w-3/4 text-white py-2 rounded"
            style={{
              backgroundColor:
                typeof ballColor === "string" ? ballColor : ballColor[0],
            }}
            onClick={() =>
              handleBetSubmit(
                gameType,
                definedColor,
                ballNumber,
                size,
                duration,
                totalAmount,
                period
              )
            }
          >
            Total Amount {totalAmount}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WingoBetModal;
