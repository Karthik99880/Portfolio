"use client";

import { useState } from "react";

const FEATURES = [
  { name: "oneOrMany", code: 'z.oneOrMany(z.string()).parse("hello")', result: '["hello"]', kept: true },
  { name: "clamp", code: "z.number().clamp(0, 100).parse(140)", result: "100", kept: true },
  { name: "redact", code: "mask sensitive inputs in issues", result: "2 to 3 bytes over Zod's size budget", kept: false },
];

export function FactoryToy() {
  const [current, setCurrent] = useState(0);
  const feature = FEATURES[current];
  const steps = [
    ["One agent writes tests that fail on plain Zod", true],
    ["A second agent writes the feature", true],
    ["Clean after at most two repair rounds", feature.kept],
  ] as const;

  return (
    <div className="flex flex-1 flex-col gap-5 p-5 sm:p-7">
      <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#716c60]">TASK FACTORY · PICK A FEATURE</span>
      <div className="rounded-[6px] border border-[#2a2621] p-4 font-mono text-[13px] leading-[1.7] break-words">
        <div>{feature.code}</div>
        <div className={feature.kept ? "text-leaf" : "text-[#e0735c]"}>→ {feature.result}</div>
      </div>
      <ol className="m-0 flex list-none flex-col gap-3 p-0 text-[15px]">
        {steps.map(([label, passed]) => (
          <li key={label} className="flex gap-3">
            <span className={`w-12 shrink-0 font-mono text-[12px] leading-[1.9] ${passed ? "text-leaf" : "text-[#e0735c]"}`}>
              {passed ? "PASS" : "FAIL"}
            </span>
            {label}
          </li>
        ))}
      </ol>
      <div aria-live="polite" className="text-[18px]">
        {feature.kept ? "Kept" : "Thrown out"}
      </div>
      <div className="mt-auto flex flex-wrap gap-2">
        {FEATURES.map((f, i) => (
          <button
            key={f.name}
            type="button"
            aria-pressed={i === current}
            className={`toybtn ${i === current ? "toybtn--main" : ""}`}
            onClick={() => setCurrent(i)}
          >
            {f.name}
          </button>
        ))}
      </div>
    </div>
  );
}
