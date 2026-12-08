import React from "react";

interface SectionHeaderProps {
  headingLight: string;
  headingBold: string;
  subCaption?: string;
  align?: "left" | "center";
  theme?: "light" | "dark" | "orange";
  accent?: "orange" | "blue";
}

export function SectionHeader({
  headingLight,
  headingBold,
  subCaption,
  align = "center",
  theme = "light",
  accent = "orange",
}: SectionHeaderProps) {
  const isCentered = align === "center";

  const titleColor =
    theme === "dark" || theme === "orange"
      ? "text-white"
      : "text-[#1C272B]";

  const boldTitleColor =
    theme === "orange" ? "text-[#1C272B]" : "text-[#F95E17]";

  const subColor =
    theme === "dark"
      ? "text-slate-300"
      : theme === "orange"
      ? "text-white/90"
      : "text-[#1D5FD6]";

  const accentBarColor =
    theme === "orange"
      ? "bg-[#1C272B]"
      : accent === "blue"
      ? "bg-[#1D5FD6]"
      : "bg-[#F95E17]";

  return (
    <div className={isCentered ? "text-center" : "text-left"}>
      <h2
        className={`font-heading text-[30px] sm:text-[36px] lg:text-[40px] font-bold tracking-wide uppercase leading-tight ${titleColor}`}
      >
        <span className="font-bold">{headingLight} </span>
        <span className={`font-bold ${boldTitleColor}`}>{headingBold}</span>
      </h2>
      {subCaption && (
        <p
          className={`mt-1.5 text-[13.5px] sm:text-[14px] font-semibold uppercase tracking-[0.12em] ${subColor}`}
        >
          {subCaption}
        </p>
      )}
      <div
        className={`mt-3 h-[3px] w-10 ${accentBarColor} ${
          isCentered ? "mx-auto" : ""
        }`}
      />
    </div>
  );
}
