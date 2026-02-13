import { Metadata } from "next";
import { menuItems } from "@/lib/menu-data";
import { SectionTitle } from "@/components/ui/SectionTitle";
// import Image from "next/image"; // Verify if we want to use this or standard img for now due to local placeholder reuse
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
    title: "メニュー | 熱烈中華食堂日高屋",
    description: "日高屋のメニュー一覧です。ラーメン、定食、おつまみ、ドリンクなど。",
};

const categories = [
    { id: "ramen", label: "ラーメン" },
    { id: "set", label: "定食" },
    { id: "single", label: "単品・ご飯物" },
    { id: "appetizer", label: "おつまみ" },
    { id: "drink", label: "ドリンク" },
] as const;

export default function MenuPage() {
    return (
        <div className="container py-12 px-4 md:px-6">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl text-primary mb-4">
                    お品書き
                </h1>
                <p className="text-muted-foreground text-lg">
                    安心の価格と、あたたかい美味しさを。<br />
                    中華そばから、ちょい飲みのお供まで。
                </p>
            </div>

            {categories.map((category) => {
                const items = menuItems.filter((item) => item.category === category.id);
                if (items.length === 0) return null;

                return (
                    <section key={category.id} id={category.id} className="mb-16 scroll-mt-24">
                        <SectionTitle title={category.label} subtitle={category.id.toUpperCase()} />

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="group relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow hover:shadow-lg transition-shadow duration-300 flex flex-col"
                                >
                                    <div className="aspect-video relative overflow-hidden bg-muted">
                                        {item.image ? (
                                            // eslint-disable-next-line @next/next/no-img-element
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-secondary text-secondary-foreground">
                                                <span className="text-3xl">🍜</span>
                                            </div>
                                        )}
                                        {item.isPopular && (
                                            <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground font-bold border-none shadow-sm">
                                                人気
                                            </Badge>
                                        )}
                                        {item.isNew && (
                                            <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground font-bold border-none shadow-sm">
                                                NEW
                                            </Badge>
                                        )}
                                    </div>

                                    <div className="p-4 flex flex-col flex-grow">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="font-bold text-lg">{item.name}</h3>
                                            <span className="font-bold text-primary whitespace-nowrap ml-2">
                                                {item.price}円
                                            </span>
                                        </div>
                                        {item.description && (
                                            <p className="text-muted-foreground text-sm flex-grow">
                                                {item.description}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
