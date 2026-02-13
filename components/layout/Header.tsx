import Link from "next/link";
import { Menu, MapPin } from "lucide-react";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold tracking-tighter text-primary">
                        熱烈中華食堂 日高屋
                    </span>
                </Link>
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="/menu" className="hover:text-primary transition-colors">
                        メニュー
                    </Link>
                    <Link href="/store" className="hover:text-primary transition-colors">
                        店舗検索
                    </Link>
                    <Link href="/news" className="hover:text-primary transition-colors">
                        お知らせ
                    </Link>
                    <Link href="/recruit" className="hover:text-primary transition-colors">
                        採用情報
                    </Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Link
                        href="/store"
                        className="hidden md:flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                        <MapPin className="h-4 w-4" />
                        <span>近くの店舗を探す</span>
                    </Link>
                    <button className="md:hidden p-2">
                        <Menu className="h-6 w-6" />
                        <span className="sr-only">Toggle menu</span>
                    </button>
                </div>
            </div>
        </header>
    );
}
