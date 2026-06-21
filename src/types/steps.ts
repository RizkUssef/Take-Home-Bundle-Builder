import type { Product } from "./product";

export type Step = {
    id: string;
    title: string;
    icon: string;
    stepNumber: number;
    status: 'open' | 'closed';
    products: Product[];
}