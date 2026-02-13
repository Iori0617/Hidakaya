import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-primary to-[#ff6b3d] text-white overflow-hidden">
            {/* Background Pattern (Optional subtle texture) */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffd700 1px, transparent 1px)", backgroundSize: "20px 20px" }}></div>

            <div className="container relative px-4 md:px-6 z-10">
                <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px] items-center">
                    <div className="flex flex-col justify-center space-y-4">
                        <div className="space-y-2">
                            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none drop-shadow-md">
                                いつもの味、<br />
                                <span className="text-accent text-5xl sm:text-7xl block mt-2" style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.3)" }}>熱烈中華食堂</span>
                            </h1>
                            <p className="max-w-[600px] text-white/90 md:text-xl font-medium drop-shadow">
                                中華そば 390円（税込）。<br />
                                飽きのこない味と、驚きの安さで、<br />
                                あなたの日常に彩りを添えます。
                            </p>
                        </div>
                        <div className="flex flex-col gap-3 min-[400px]:flex-row pt-4">
                            <Link href="/menu">
                                <Button size="lg" className="w-full min-[400px]:w-auto bg-accent text-accent-foreground hover:bg-accent/90 border-2 border-white/20 shadow-lg font-bold text-lg">
                                    メニューを見る <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </Link>
                            <Link href="/store">
                                <Button size="lg" variant="outline" className="w-full min-[400px]:w-auto bg-white/10 text-white border-white hover:bg-white/20 hover:text-white backdrop-blur-sm font-bold">
                                    近くの店舗を探す
                                </Button>
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center justify-center relative">
                        {/* Hero Image */}
                        <div className="relative mx-auto aspect-square lg:aspect-video w-full h-full max-w-[600px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/30 transform hover:scale-[1.02] transition-transform duration-500">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/images/hero_ramen.jpg"
                                alt="Delicious Chuka Soba"
                                className="object-cover w-full h-full"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                        </div>
                        {/* Decorative elements */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/40 rounded-full blur-3xl"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
