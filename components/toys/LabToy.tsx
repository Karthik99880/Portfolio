"use client";

import { useId, useState } from "react";

const MIN = 8;
const MAX = 22;
const LOW = 13;
const HIGH = 17;
const percent = (n: number) => ((n - MIN) / (MAX - MIN)) * 100;

export function LabToy() {
  const [value, setValue] = useState(11.2);
  const id = useId();
  const status = value < LOW ? "Below the range" : value > HIGH ? "Above the range" : "Inside the range";

  return (
    <div className="flex flex-1 flex-col gap-6 p-5 sm:p-7">
      <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#716c60]">LAB RESULT · MADE-UP NUMBERS</span>
      <div>
        <label htmlFor={id} className="text-[16px]">
          Haemoglobin
        </label>
        <div className="mt-2 font-mono text-[40px] leading-none">
          {value.toFixed(1)} <span className="text-[14px] text-[#a39c90]">g/dL</span>
        </div>
      </div>
      <div>
        <div aria-hidden="true" className="relative h-3 rounded-full bg-[#2a2621]">
          <div
            className="absolute inset-y-0 rounded-full bg-leaf"
            style={{ left: `${percent(LOW)}%`, width: `${percent(HIGH) - percent(LOW)}%` }}
          />
        </div>
        <input
          id={id}
          type="range"
          min={MIN}
          max={MAX}
          step={0.1}
          value={value}
          aria-valuetext={`${value.toFixed(1)} grams per decilitre. ${status}`}
          onChange={(e) => setValue(Number(e.target.value))}
          className="toyfocus mt-1 block h-11 w-full cursor-pointer accent-[#fbfdf5]"
        />
        <div className="font-mono text-[12px] text-[#a39c90]">
          Lab range {LOW} to {HIGH}
        </div>
      </div>
      <div className="text-[18px]">{status}</div>
      <p className="mt-auto font-mono text-[10.5px] text-[#716c60]">Drag the value. A demo, not medical advice.</p>
    </div>
  );
}
