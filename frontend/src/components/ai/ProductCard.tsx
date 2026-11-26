import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export type AIProduct = {
    id: number;
    name: string;
    slug?: string;
    url: string;
    category?: string;
    brand?: string;
    variants?: { id: number; price: string; stock: number; attributes?: any }[];
};

export function ProductCard({ product }: { product: AIProduct }) {
    const minPrice = product.variants?.length
        ? Math.min(...product.variants.map((v) => parseFloat(v.price)))
        : null;
    const inStock = product.variants?.some((v) => v.stock > 0);

    return (
        <Link
            href={product.url}
            className="block border border-hairline rounded-lg p-4 hover:border-steel transition-colors bg-paper"
        >
            <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-medium text-sm">{product.name}</h3>
                {inStock ? (
                    <Badge tone="new" className="text-xs">В наявності</Badge>
                ) : (
                    <Badge tone="outline" className="text-xs">Немає</Badge>
                )}
            </div>
            {product.category && (
                <p className="text-slate text-xs mb-2">{product.category}</p>
            )}
            {minPrice !== null && (
                <p className="font-semibold text-graphite">
                    від {minPrice.toLocaleString("uk-UA")} ₴
                </p>
            )}
        </Link>
    );
}