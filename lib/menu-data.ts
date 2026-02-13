export type MenuItem = {
    id: string;
    name: string;
    price: number;
    description?: string;
    image?: string;
    category: "ramen" | "set" | "single" | "drink" | "appetizer";
    isPopular?: boolean;
    isNew?: boolean;
};

export const menuItems: MenuItem[] = [
    // Ramen
    {
        id: "r1",
        name: "中華そば",
        price: 390,
        description: "日高屋の代名詞。飽きのこない昔ながらの味。",
        image: "/images/hero_ramen.jpg",
        category: "ramen",
        isPopular: true,
    },
    {
        id: "r2",
        name: "野菜たっぷりタンメン",
        price: 570,
        description: "1日分の野菜が摂れる！ヘルシーでボリューム満点。",
        image: "/images/hero_ramen.jpg", // Placeholder
        category: "ramen",
        isPopular: true,
    },
    {
        id: "r3",
        name: "味噌ラーメン",
        price: 580,
        description: "コクのある味噌スープが麺に絡む一品。",
        image: "/images/hero_ramen.jpg", // Placeholder
        category: "ramen",
    },
    {
        id: "r4",
        name: "とんこつラーメン",
        price: 480,
        description: "クリーミーな豚骨スープがクセになる。",
        image: "/images/hero_ramen.jpg", // Placeholder
        category: "ramen",
    },
    {
        id: "r5",
        name: "汁なしラーメン（油そば）",
        price: 600,
        description: "特製ダレを絡めて豪快に。",
        image: "/images/hero_ramen.jpg", // Placeholder
        category: "ramen",
    },

    // Set Meals
    {
        id: "s1",
        name: "肉野菜炒め定食",
        price: 780,
        description: "シャキシャキ野菜と肉の相性が抜群。",
        image: "/images/hero_ramen.jpg", // Placeholder
        category: "set",
        isPopular: true,
    },
    {
        id: "s2",
        name: "唐揚げ定食",
        price: 760,
        description: "ジューシーな唐揚げでご飯が進む。",
        image: "/images/hero_ramen.jpg", // Placeholder
        category: "set",
    },
    {
        id: "s3",
        name: "ニラレバ炒め定食",
        price: 740,
        description: "スタミナ満点！レバーが苦手な人でも食べやすい。",
        image: "/images/hero_ramen.jpg", // Placeholder
        category: "set",
    },

    // Single / Appetizer
    {
        id: "a1",
        name: "餃子（6個）",
        price: 270,
        description: "皮はモチモチ、中身はジューシー。ビールのお供に最適。",
        image: "/images/hero_ramen.jpg", // Placeholder
        category: "single",
        isPopular: true,
    },
    {
        id: "a2",
        name: "チャーハン",
        price: 490,
        description: "強火で炒めたパラパラチャーハン。",
        image: "/images/hero_ramen.jpg", // Placeholder
        category: "single",
        isPopular: true,
    },
    {
        id: "a3",
        name: "枝豆",
        price: 210,
        description: "とりあえずの一品。",
        category: "appetizer",
    },
    {
        id: "a4",
        name: "皮付きポテトフライ",
        price: 250,
        description: "ホクホクの食感。",
        category: "appetizer",
    },

    // Drink
    {
        id: "d1",
        name: "生ビール（中ジョッキ）",
        price: 340,
        description: "キリン一番搾り。",
        category: "drink",
    },
    {
        id: "d2",
        name: "ハイボール",
        price: 320,
        description: "スッキリ爽快。",
        category: "drink",
    },
];
