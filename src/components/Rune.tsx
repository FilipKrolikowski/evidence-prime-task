import React from "react";
import { getRuneInnerStyle, getRuneInnerAfterStyle, getTransformStyle } from "../utils/utils";

const color = "#1d167c";

const runeStyles = {
  position: "relative",
  width: "2px",
  height: "100px",
  backgroundColor: `${color}`,
};
const runeInnerStyles = {
  position: "absolute",
  width: "40px",
  height: "40px",
  boxSizing: "border-box",
};

const Rune: React.FC<{ runeNumber: number; multiplayer: number }> = ({ runeNumber, multiplayer }) => {
  return (
    <div>
      <div style={{ ...(runeStyles as React.CSSProperties), ...getTransformStyle(multiplayer) }}>
        <style>
          {`
          .rune-inner::after {
            content: "";
            width: 100%;
            height: 100%;
            position: absolute;
            top: 0;
            left: 0;
          }
            .rune-inner-${runeNumber}::after {
              background-image: ${getRuneInnerAfterStyle(runeNumber, color)};     
        `}
        </style>
        <div
          style={{ ...(runeInnerStyles as React.CSSProperties), ...getRuneInnerStyle(runeNumber, color) }}
          className={`rune-inner rune-inner-${runeNumber}`}
        ></div>
      </div>
    </div>
  );
};

export default Rune;
