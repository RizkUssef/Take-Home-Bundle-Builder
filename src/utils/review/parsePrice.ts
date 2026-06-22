export const parsePrice = (val: number | string | null): number => {
  if (val == null) return 0;
  if (typeof val === "number") return val;
  if (typeof val === "string") {
    if (val === "free") return 0;
    const m = val.match(/\d+(?:\.\d+)?/);
    return m ? Number(m[0]) : 0;
  }
  return 0;
};

export default parsePrice;
