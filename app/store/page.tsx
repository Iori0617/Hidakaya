import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin } from "lucide-react";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
    title: "店舗検索 | 熱烈中華食堂日高屋",
    description: "お近くの日高屋をお探しいただけます。",
};

export default function StorePage() {
    return (
        <div className="container py-12 px-4 md:px-6">
            <SectionTitle title="店舗検索" subtitle="STORE LOCATOR" />

            <div className="max-w-2xl mx-auto mb-12">
                <div className="flex w-full max-w-sm items-center space-x-2 mx-auto">
                    <Input type="text" placeholder="駅名・住所を入力" />
                    <Button type="submit" size="icon">
                        <Search className="h-4 w-4" />
                    </Button>
                </div>
                <div className="mt-4 text-center">
                    <Button variant="outline" className="gap-2">
                        <MapPin className="h-4 w-4" /> 現在地から探す
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Mock Store Data */}
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow bg-card text-card-foreground">
                        <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                            <span className="bg-primary text-primary-foreground text-xs px-2 py-0.5 rounded">営業中</span>
                            日高屋 新宿東口店 {i}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            東京都新宿区新宿3-{10 + i}-1<br />
                            03-1234-567{i}
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="text-xs border px-2 py-1 rounded">24時間営業</span>
                            <span className="text-xs border px-2 py-1 rounded">喫煙ルーム有</span>
                        </div>
                        <Button size="sm" className="w-full" variant="secondary">
                            店舗詳細を見る
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
}
