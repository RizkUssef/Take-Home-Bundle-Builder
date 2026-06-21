export type ReviewData = {
    cameras: ReviewCamera[];
    sensors: ReviewSensor[];
    accessories: ReviewAccessory[];
    plans: ReviewPlan[];
    shipping: ReviewShipping[];
}

export type ReviewCamera = {
    id: string;
    name: string;
    image: string;
    compareAtPrice: number | null;
    price: number | string;
    quantity: number;
}
export type ReviewSensor = {
    id: string;
    name: string;
    image: string;
    compareAtPrice: number | null;
    price: number | string;
    quantity: number;
}
export type ReviewAccessory = {
    id: string;
    name: string;
    image: string;
    compareAtPrice: number | null;
    price: number | string;
    quantity: number;
}
export type ReviewPlan = {
    id: string;
    name: string;
    subTitle: string;
    tag: string;
    image: string;
    compareAtPrice: number | string;
    price: number | string;
    quantity: number | null;

}
export type ReviewShipping = {
    id: string;
    name: string;
    image: string;
    compareAtPrice: number | null;
    price: number | string;
    quantity: number | null;
}