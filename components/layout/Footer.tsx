import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-secondary text-secondary-foreground py-12">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="font-bold mb-4">メニュー</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/menu/ramen">ラーメン</Link></li>
                            <li><Link href="/menu/set">定食セット</Link></li>
                            <li><Link href="/menu/appetizer">おつまみ</Link></li>
                            <li><Link href="/menu/drink">ドリンク</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">店舗情報</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/store">店舗検索</Link></li>
                            <li><Link href="/store/new">新店情報</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">企業情報</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/company">会社概要</Link></li>
                            <li><Link href="/company/philosophy">企業理念</Link></li>
                            <li><Link href="/ir">IR情報</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">採用情報</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/recruit/part-time">パート・アルバイト</Link></li>
                            <li><Link href="/recruit/full-time">中途採用</Link></li>
                            <li><Link href="/recruit/new-grad">新卒採用</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
                    <p>© {new Date().getFullYear()} Hiday Hidaka Corp. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    );
}
