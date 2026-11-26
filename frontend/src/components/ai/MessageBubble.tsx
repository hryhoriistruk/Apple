import { Bot, User, Wrench } from "lucide-react";
import { ProductCard, AIProduct } from "./ProductCard";

export type UIMessage = {
    id: string;
    role: "user" | "assistant";
    content: string;
    toolCalls?: {
        name: string;
        arguments: any;
        result: any;
    }[];
    timestamp: Date;
    pending?: boolean;
};

export function MessageBubble({ message }: { message: UIMessage }) {
    const isUser = message.role === "user";

    return (
        <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
            {!isUser && (
                <div className="w-8 h-8 rounded-full bg-steel flex items-center justify-center flex-shrink-0">
                    <Bot size={18} className="text-white" />
                </div>
            )}
            <div className="max-w-[75%] space-y-3">
                {(message.content || message.pending) && (
                    <div
                        className={`rounded-lg p-4 ${
                            isUser ? "bg-steel text-white" : "bg-porcelain text-graphite"
                        }`}
                    >
                        {message.pending && !message.content ? (
                            <div className="flex gap-1">
                                <Dot delay={0} />
                                <Dot delay={150} />
                                <Dot delay={300} />
                            </div>
                        ) : (
                            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                        )}
                        {/* Час прибрано: викликав hydration mismatch */}
                    </div>
                )}

                {message.toolCalls?.map((tc, i) => (
                    <ToolRender key={i} tool={tc} />
                ))}
            </div>
            {isUser && (
                <div className="w-8 h-8 rounded-full bg-graphite flex items-center justify-center flex-shrink-0">
                    <User size={18} className="text-white" />
                </div>
            )}
        </div>
    );
}

function Dot({ delay }: { delay: number }) {
    return (
        <div
            className="w-2 h-2 bg-slate rounded-full animate-bounce"
            style={{ animationDelay: `${delay}ms` }}
        />
    );
}

function ToolRender({
                        tool,
                    }: {
    tool: { name: string; arguments: any; result: any };
}) {
    const data = tool.result?.data;
    if (!data) return null;

    if (tool.name === "search_products" && Array.isArray(data.products)) {
        if (data.products.length === 0) {
            return (
                <div className="text-xs text-slate italic px-2">
                    🔍 За запитом нічого не знайдено в каталозі
                </div>
            );
        }
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {data.products.slice(0, 6).map((p: AIProduct) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        );
    }

    if (tool.name === "compare_products" && Array.isArray(data.products)) {
        return (
            <div className="border border-hairline rounded-lg overflow-hidden">
                <table className="w-full text-xs">
                    <thead className="bg-porcelain">
                    <tr>
                        <th className="text-left p-2">Характеристика</th>
                        {data.products.map((p: any) => (
                            <th key={p.id} className="text-left p-2">
                                {p.name}
                            </th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    <tr className="border-t border-hairline">
                        <td className="p-2 font-medium">Ціна</td>
                        {data.products.map((p: any) => (
                            <td key={p.id} className="p-2">
                                {p.price_range?.min
                                    ? `від ${parseFloat(p.price_range.min).toLocaleString(
                                        "uk-UA"
                                    )} ₴`
                                    : "—"}
                            </td>
                        ))}
                    </tr>
                    <tr className="border-t border-hairline">
                        <td className="p-2 font-medium">В наявності</td>
                        {data.products.map((p: any) => (
                            <td key={p.id} className="p-2">
                                {p.in_stock ? "✅" : "❌"}
                            </td>
                        ))}
                    </tr>
                    </tbody>
                </table>
            </div>
        );
    }

    if (tool.name === "add_to_cart" && data.pending_confirmation) {
        return (
            <div className="border border-amber-300 bg-amber-50 rounded-lg p-3 text-sm">
                <p className="flex items-center gap-2 text-amber-900">
                    <Wrench size={14} />
                    {data.message}
                </p>
            </div>
        );
    }

    return null;
}