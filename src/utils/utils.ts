export function spreadNumber(runeNumber: number) {
  const result = [];

  const thousand = Math.floor(runeNumber / 1000) * 1000;
  if (thousand !== 0) {
    result.push({ number: thousand / 1000, multiplayer: 1000 });
  }

  const hundret = Math.floor((runeNumber % 1000) / 100) * 100;
  if (hundret !== 0) {
    result.push({ number: hundret / 100, multiplayer: 100 });
  }

  const tens = Math.floor((runeNumber % 100) / 10) * 10;
  if (tens !== 0) {
    result.push({ number: tens / 10, multiplayer: 10 });
  }

  const remainder = runeNumber % 10;
  if (remainder !== 0) {
    result.push({ number: remainder, multiplayer: 1 });
  }

  return result;
}

export const getRuneInnerStyle = (runeNumber: number, color: string) => {
  switch (runeNumber) {
    case 1:
    case 5:
      return {
        borderTop: `2px solid ${color}`,
      };
    case 2:
      return {
        borderBottom: `2px solid ${color}`,
      };
    case 6: {
      return {
        borderRight: `2px solid ${color}`,
      };
    }
    case 7: {
      return {
        borderRight: `2px solid ${color}`,
        borderTop: `2px solid ${color}`,
      };
    }
    case 8: {
      return {
        borderRight: `2px solid ${color}`,
        borderBottom: `2px solid ${color}`,
      };
    }
    case 9: {
      return {
        border: `2px solid ${color}`,
      };
    }
    default:
      return ``;
  }
};

export const getRuneInnerAfterStyle = (runeNumber: number, color: string) => {
  switch (runeNumber) {
    default:
      return `none`;
    case 3:
      return `linear-gradient(
        to bottom left,
        transparent calc(50% - 1px),
        ${color} calc(50% - 1px),
        ${color} calc(50% + 1px),
        transparent calc(50% + 1px)
      )`;
    case 4:
    case 5:
      return `linear-gradient(
        to bottom right,
        transparent calc(50% - 1px),
        ${color} calc(50% - 1px),
        ${color} calc(50% + 1px),
        transparent calc(50% + 1px)
      )`;
  }
};

export const getTransformStyle = (multiplayer: number) => {
  switch (multiplayer) {
    case 10:
      return {
        transform: "scaleX(-1)",
      };
    case 100:
      return {
        transform: "scaleY(-1)",
      };
    case 1000:
      return {
        transform: "rotate(180deg)",
      };
  }
};
