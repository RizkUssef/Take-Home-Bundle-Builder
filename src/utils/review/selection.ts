import type { ReviewData } from "@/types/review";

export const toggleInList = (
  list: any[],
  item: any,
  quantity = 1,
) => {
  const copy = [...list];
  const idx = copy.findIndex((p) => p.id === item.id);
  if (idx > -1) {
    copy.splice(idx, 1);
  } else {
    copy.push({
      id: item.id,
      name: item.name,
      image: item.image ?? item.img ?? item.imageUrl,
      compareAtPrice: item.compareAtPrice ?? null,
      price: item.price ?? 0,
      quantity,
    });
  }
  return copy;
};

export const findIndexById = (list: any[], id: string) => list.findIndex((p) => p.id === id);

export default toggleInList;
