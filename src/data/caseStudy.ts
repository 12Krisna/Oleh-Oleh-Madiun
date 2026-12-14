export interface NavItem {
  label: string;
  href: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: "Bluder" | "Brem" | "Pecel" | "Camilan";
  taste: "Manis" | "Gurih" | "Pedas";
  priceRange: string;
  stockStatus: "Tersedia" | "Terbatas";
  weight: string;
  shelfLife: string;
  composition: string;
  storeName: string;
  description: string;
}

export interface StoreItem {
  id: string;
  name: string;
  address: string;
  hours: string;
  specialty: string;
  priceTier: string;
  mapsQuery: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  origin: string;
  quote: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Empathize", href: "#empathize" },
  { label: "Define", href: "#define" },
  { label: "Ideate", href: "#ideate" },
  { label: "Prototype", href: "#prototype" },
  { label: "Test", href: "#test" },
];

export const FIGMA_LINKS = {
  // Tombol "Kunjungi Projek" di Hero
  projectDesignUrl:
    "https://www.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?m=auto&t=MgzF43LBWRHesQ1I-1",

  // 1. Empathize (FigJam Board)
  empathize: {
    embedUrl:
      "https://embed.figma.com/board/47mpVjuDHdbwX7Y0tcTzng/Kelompok-4?node-id=0-1&t=j9E16nySYTad4Sv0-1&embed-host=share",
    externalUrl:
      "https://www.figma.com/board/47mpVjuDHdbwX7Y0tcTzng/Kelompok-4?node-id=0-1&t=j9E16nySYTad4Sv0-1",
  },

  // 3. Ideate (5 Embed sesuai struktur pusakarasa.vercel.app & Gonceng)
  ideate: {
    crazy8s: {
      embedUrl:
        "https://embed.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=576-99&t=dzfDRlRn9TK2lKTh-1&embed-host=share",
      externalUrl:
        "https://www.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=576-99&t=dzfDRlRn9TK2lKTh-1",
    },
    lowFidelity: {
      embedUrl:
        "https://embed.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=83-150&t=PzE9FVXcIIwGWj5d-1&embed-host=share",
      externalUrl:
        "https://www.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=83-150&t=PzE9FVXcIIwGWj5d-1",
    },
    userFlow: {
      embedUrl:
        "https://embed.figma.com/board/DzAjlL9DjjbMC1N3jSt1Rr/Wireflow-Kelompok-4?node-id=42-586&embed-host=share",
      externalUrl:
        "https://www.figma.com/board/DzAjlL9DjjbMC1N3jSt1Rr/Wireflow-Kelompok-4?node-id=42-586",
    },
    informationArchitecture: {
      embedUrl:
        "https://embed.figma.com/board/DzAjlL9DjjbMC1N3jSt1Rr/Wireflow-Kelompok-4?node-id=42-468&embed-host=share",
      externalUrl:
        "https://www.figma.com/board/DzAjlL9DjjbMC1N3jSt1Rr/Wireflow-Kelompok-4?node-id=42-468",
    },
    uiKit: {
      embedUrl:
        "https://embed.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=994-142&t=dzfDRlRn9TK2lKTh-1&embed-host=share",
      externalUrl:
        "https://www.figma.com/design/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=994-142&t=dzfDRlRn9TK2lKTh-1",
    },
  },

  // 4. Prototype (Figma Prototype Embed + Tombol "Buka di Figma (Full Screen)")
  prototype: {
    embedUrl:
      "https://embed.figma.com/proto/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=196-27&starting-point-node-id=196%3A27&t=ellqyyLwVRz4cR4f-1&scaling=min-zoom&content-scaling=fixed&embed-host=share",
    externalUrl:
      "https://www.figma.com/proto/KnQ8Z7jsTHwdJmQ7iNeevt/Kelompok-4?node-id=196-27&starting-point-node-id=196%3A27&t=ellqyyLwVRz4cR4f-1",
  },
};

export const HERO_CONTENT = {
  title: "Oleh-Oleh Madiun",
  subtitle:
    "Platform katalog web yang merangkum informasi pusat oleh-oleh khas Madiun beserta detail produk, kisaran harga, ketahanan simpan, dan lokasi toko secara ringkas.",
  primaryCta: { label: "Coba Prototype", href: "#prototype" },
  secondaryCta: { label: "Kunjungi Projek", href: "#ideate" },
};

export const OVERVIEW_CONTENT = {
  headline: "Cepat Dicari, Lengkap Informasinya.",
  description:
    "Oleh-Oleh Madiun dirancang untuk memangkas waktu pencarian buah tangan khas Madiun. Pengunjung langsung mendapat kepastian alamat toko, jam operasional, daftar harga ekonomis, hingga detail masa simpan produk dalam satu katalog terstruktur.",
  stats: [
    { label: "Timeline", value: "4 Minggu" },
    { label: "Tools", value: "Figma, FigJam & Next.js" },
  ],
  whyTitle: "Kenapa",
  whyBrand: "Oleh-Oleh Madiun?",
  whyParagraphs: [
    "Rancangan ini berangkat dari pengalaman nyata para pencari oleh-oleh di Madiun yang kerap menemui ketidaksesuaian informasi di internet—mulai dari titik lokasi dan jam buka toko yang tidak akurat hingga ketiadaan detail harga serta daya tahan produk.",
    "Melalui struktur empat menu inti (Beranda, Tentang, Toko, dan Produk), website ini menyajikan katalog yang mudah dipindai sehingga wisatawan maupun warga lokal dapat menentukan pilihan belanja sesuai kebutuhan dan anggaran sebelum berangkat ke toko.",
  ],
  designGoals: [
    {
      title: "Filter Praktis & Terarah",
      description:
        "Mempermudah penyaringan oleh-oleh menurut kategori produk, karakter rasa, dan kisaran harga ramah di kantong.",
      icon: "compass" as const,
    },
    {
      title: "Detail Produk & Toko Akurat",
      description:
        "Menampilkan komposisi, berat kemasan, masa kedaluwarsa, status stok, serta jam buka dan tautan peta toko secara terbuka.",
      icon: "catalog" as const,
    },
    {
      title: "Tampilan Hangat & Nyaman",
      description:
        "Mengusung kontras warna oranye amber dan navy gelap agar informasi penting terbaca jelas oleh pengguna lintas usia.",
      icon: "palette" as const,
    },
  ],
};

export const EMPATHIZE_CONTENT = {
  title: "1. Empathize",
  subtitle:
    "Untuk menggali kebiasaan dan hambatan saat berburu buah tangan khas Madiun, tim kami mewawancarai dan mengamati langsung tiga narasumber dari kalangan wisatawan dan pembeli lokal: Kak Khaisya Zahra A, Ibu Sundari, serta Kak Gendis Cesa Faliha.",
  affinityColumns: [
    {
      persona: "Kak Khaisya Zahra A",
      context: "Narasumber Wawancara & Observasi",
      notes: [
        "Kesulitan menemukan satu daftar terpadu yang memuat alamat, jam buka, dan rute peta toko oleh-oleh di Madiun.",
        "Menginginkan filter rasa serta kisaran harga agar cepat mencocokkan buah tangan dengan anggaran.",
        "Mengharapkan tampilan katalog yang ringkas dan tidak bertele-tele saat diakses dari ponsel.",
      ],
    },
    {
      persona: "Ibu Sundari",
      context: "Narasumber Wawancara & Observasi",
      notes: [
        "Membutuhkan kejelasan komposisi bahan dan masa simpan produk sebelum membeli untuk dibawa bepergian.",
        "Khawatir jam operasional toko di peta digital berbeda dengan kondisi buka di lapangan.",
        "Lebih nyaman dengan informasi harga yang langsung tertera tanpa harus menunggu balasan chat admin.",
      ],
    },
    {
      persona: "Kak Gendis Cesa Faliha",
      context: "Narasumber Wawancara & Observasi",
      notes: [
        "Membandingkan berat kemasan, varian isi, dan harga produk antar toko pusat oleh-oleh terlebih dahulu.",
        "Memerlukan penanda ketersediaan stok agar tidak kehabisan saat datang ke lokasi.",
        "Memperhatikan ulasan pembeli lain sebagai pertimbangan kualitas dan keramahan pelayanan toko.",
      ],
    },
  ],
  methodology: [
    {
      label: "Wawancara Kualitatif",
      detail:
        "Menggali pengalaman belanja langsung bersama tiga narasumber yang mencari oleh-oleh khas Madiun.",
    },
    {
      label: "Observasi Pencarian",
      detail:
        "Mengamati langkah narasumber saat menelusuri lokasi toko, mengecek harga, dan memastikan varian produk secara daring.",
    },
  ],
  insights: [
    {
      label: "Data Toko & Peta Belum Sinkron",
      detail:
        "Alamat, kontak, serta jam operasional toko kerap tersebar di beberapa platform dan tidak selalu mencerminkan kondisi terkini.",
    },
    {
      label: "Minimnya Detail Kelayakan Produk",
      detail:
        "Calon pembeli ragu menentukan pilihan karena komposisi, bobot kemasan, dan estimasi masa simpan jarang dicantumkan sejak awal.",
    },
    {
      label: "Belum Ada Penyaringan Sesuai Budget",
      detail:
        "Pengguna memerlukan pemilahan cepat berdasarkan kategori (bluder, brem, pecel), profil rasa, serta batas harga ekonomis.",
    },
    {
      label: "Ketersediaan Stok Tidak Terlihat",
      detail:
        "Tanpa indikator stok dan harga di katalog, pembeli terpaksa bertanya berulang kali dan berisiko datang saat barang kosong.",
    },
  ],
};

export const DEFINE_CONTENT = {
  title: "2. Define",
  subtitle:
    "Dari rangkuman wawancara tiga narasumber tersebut, disusun rumusan masalah inti beserta pertanyaan peluang untuk menentukan arah fitur prioritas.",
  problemStatement:
    "\"Pencari oleh-oleh khas Madiun masih kesulitan mendapatkan referensi toko dan katalog produk yang tepercaya dalam satu tempat—karena informasi lokasi dan jam buka sering tidak sinkron, sementara detail harga, stok, komposisi, serta masa simpan produk belum tersedia—sehingga mereka harus melakukan pengecekan ganda sebelum berbelanja.\"",
  hmwItems: [
    "Bagaimana menyajikan titik lokasi dan jam buka toko yang jelas agar pembeli yakin sebelum berangkat?",
    "Bagaimana menampilkan status ketersediaan stok dan harga produk secara transparan tanpa menunggu konfirmasi manual?",
    "Bagaimana menginformasikan komposisi bahan, bobot kemasan, dan daya tahan simpan secara ringkas di halaman produk?",
    "Bagaimana membantu pengguna memilih buah tangan sesuai selera rasa dan anggaran lewat penyaringan katalog yang rapi?",
  ],
  priorityIntro:
    "Mengacu pada pemetaan dampak dan kemudahan implementasi (High Impact, Low Effort), fokus pengerjaan diprioritaskan pada empat solusi utama berikut.",
  topPriorities: [
    {
      label: "Profil Toko & Tautan Peta Langsung",
      detail: "Mencantumkan jam operasional, alamat lengkap, serta tombol buka Google Maps pada tiap toko.",
    },
    {
      label: "Harga Terbuka & Status Stok",
      detail: "Menyematkan kisaran harga dan label ketersediaan ('Tersedia' atau 'Terbatas') langsung di kartu katalog.",
    },
    {
      label: "Informasi Komposisi, Berat & Masa Simpan",
      detail: "Melengkapi halaman produk dengan rincian bahan, ukuran kemasan, dan batas aman konsumsi untuk perjalanan.",
    },
    {
      label: "Filter Kategori, Rasa & Anggaran",
      detail: "Menyediakan tombol saring cepat agar pembeli langsung menemukan produk manis, gurih, atau pedas sesuai budget.",
    },
  ],
};

export const IDEATE_CONTENT = {
  title: "3. Ideate",
  subtitle:
    "Eksplorasi gagasan visual dan struktur sistem—mulai dari sketsa cepat delapan panel, kerangka low-fidelity, alur pengguna, arsitektur informasi, hingga panduan UI.",
  crazy8s: [
    { step: "01", title: "Hero Sambutan Amber", note: "Tampilan pembuka oranye dengan ajakan langsung mencari oleh-oleh." },
    { step: "02", title: "Navigasi 4 Menu Inti", note: "Beranda, Tentang, Toko, dan Produk selalu mudah dijangkau di bagian atas." },
    { step: "03", title: "Sorotan Tentang Kami", note: "Pernyataan nilai di sisi kiri dan poin manfaat praktis di sisi kanan." },
    { step: "04", title: "Ikon Produk Khas", note: "Penanda visual Bluder Cokro, Pecel Madiun, dan Brem sebagai identitas lokal." },
    { step: "05", title: "Daftar Toko & Peta", note: "Kartu toko menampilkan alamat, jam operasional, dan akses rute peta." },
    { step: "06", title: "Kartu Produk Informatif", note: "Menampilkan harga, badge stok, berat, komposisi, dan masa simpan." },
    { step: "07", title: "Panel Filter Rasa", note: "Penyaring cepat kategori produk serta profil rasa (Manis, Gurih, Pedas)." },
    { step: "08", title: "Karusel Ulasan & Footer", note: "Bagian Customer Review's dan footer navy berisi tautan navigasi cepat." },
  ],
  userFlow: [
    { step: "Beranda", detail: "Membaca pengantar katalog lalu menekan 'Mulai Cari Oleh-Oleh'" },
    { step: "Tentang", detail: "Mengetahui cakupan layanan dan jenis buah tangan unggulan Madiun" },
    { step: "Produk", detail: "Menyaring produk berdasarkan kategori atau rasa serta mengecek stok" },
    { step: "Detail Info", detail: "Meninjau komposisi, berat kemasan, masa simpan, dan kisaran harga" },
    { step: "Toko & Peta", detail: "Memeriksa jam buka toko tujuan lalu membuka arah lokasi di peta" },
  ],
  iaColumns: [
    {
      menu: "Beranda",
      items: ["Banner Sambutan Madiun", "CTA Mulai Cari Oleh-Oleh", "Ringkasan Layanan", "Customer Review's"],
    },
    {
      menu: "Tentang",
      items: ["Gambaran Platform", "3 Poin Manfaat Utama", "Produk Khas (Bluder, Pecel, Brem)"],
    },
    {
      menu: "Toko",
      items: ["Direktori Pusat Oleh-Oleh", "Jam Operasional & Alamat", "Tautan Peta Lokasi Toko"],
    },
    {
      menu: "Produk",
      items: ["Filter Kategori & Rasa", "Label Status Stok & Harga", "Detail Komposisi & Masa Simpan"],
    },
  ],
  designTokens: {
    colors: [
      { name: "Amber Utama", hex: "#F59300", role: "Hero banner, logo bulat, dan tombol aksi utama" },
      { name: "Kuning Emas", hex: "#F5C518", role: "Garis aksen pembatas dan indikator tab aktif" },
      { name: "Navy Gelap", hex: "#121C2B", role: "Footer, blok sorotan gelap, dan teks kontras tinggi" },
      { name: "Putih & Krem", hex: "#FDF6E9", role: "Permukaan latar terang agar detail produk nyaman dibaca" },
    ],
  },
};

export const PROTOTYPE_PRODUCTS: ProductItem[] = [
  {
    id: "bluder-cokro",
    name: "Bluder Cokro Klasik",
    category: "Bluder",
    taste: "Manis",
    priceRange: "Rp 12.000 - Rp 15.000 / pcs",
    stockStatus: "Tersedia",
    weight: "85 gram / pcs",
    shelfLife: "4 - 5 hari suhu ruang",
    composition: "Tepung terigu, telur, mentega, gula, ragi, isian cokelat/keju",
    storeName: "Omah Oleh-Oleh Nusantara Madiun",
    description: "Roti bluder bertekstur lembut khas Madiun dengan varian original, cokelat, dan keju.",
  },
  {
    id: "brem-suling",
    name: "Brem Suling Gading",
    category: "Brem",
    taste: "Manis",
    priceRange: "Rp 18.000 - Rp 25.000 / pak",
    stockStatus: "Tersedia",
    weight: "200 gram / kotak",
    shelfLife: "6 bulan dalam kemasan rapat",
    composition: "Sari fermentasi ketan putih pilihan dan gula alami",
    storeName: "Toko Oleh-Oleh Rasa Amanah",
    description: "Sari ketan padat khas Madiun bercita rasa manis-asam menyegarkan dan tahan lama untuk perjalanan.",
  },
  {
    id: "sambel-pecel",
    name: "Sambel Pecel Mbak Naning",
    category: "Pecel",
    taste: "Pedas",
    priceRange: "Rp 20.000 - Rp 32.000 / kemasan",
    stockStatus: "Terbatas",
    weight: "250 gram / kemasan",
    shelfLife: "3 bulan suhu ruang",
    composition: "Kacang tanah sangrai, cabai, gula merah, bawang putih, daun jeruk, kencur",
    storeName: "Omah Oleh-Oleh Nusantara Madiun",
    description: "Bumbu kacang sangrai aromatik dengan tingkat kepedasan sedang hingga pedas.",
  },
  {
    id: "lempeng-puli",
    name: "Kerupuk Puli & Madumongso",
    category: "Camilan",
    taste: "Gurih",
    priceRange: "Rp 15.000 - Rp 28.000 / bungkus",
    stockStatus: "Tersedia",
    weight: "220 gram / bungkus",
    shelfLife: "1 - 2 bulan kemasan kedap",
    composition: "Nasi puli berbumbu bawang, ketan hitam fermentasi, gula kelapa",
    storeName: "Toko Oleh-Oleh Rasa Amanah",
    description: "Paket camilan tradisional ekonomis untuk pelengkap buah tangan keluarga.",
  },
];

export const PROTOTYPE_STORES: StoreItem[] = [
  {
    id: "omah-nusantara",
    name: "Omah Oleh-Oleh Nusantara Madiun",
    address: "Jl. Pahlawan No.10-12, Madiun Lor, Kota Madiun",
    hours: "08:00 - 17:00",
    specialty: "Bluder Cokro, Sambel Pecel Mbak Naning, dan Brem Suling Gading",
    priceTier: "Mulai Rp 12.000",
    mapsQuery: "https://www.google.com/maps/search/?api=1&query=Jl.+Pahlawan+No.10-12+Madiun+Lor+Kota+Madiun",
  },
  {
    id: "rasa-amanah",
    name: "Toko Oleh-Oleh Rasa Amanah",
    address: "Jl. Trunojoyo No.20, Pandean, Taman, Kota Madiun",
    hours: "08:00 - 17:00",
    specialty: "Brem Suling Gading, paket camilan ekonomis, dan sambel pecel",
    priceTier: "Mulai Rp 15.000",
    mapsQuery: "https://www.google.com/maps/search/?api=1&query=Jl.+Trunojoyo+No.20+Pandean+Taman+Kota+Madiun",
  },
];

export const PROTOTYPE_REVIEWS: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Rina Wulandari",
    origin: "Pengunjung dari Surabaya",
    quote:
      "Tempat belanja oleh-oleh paling lengkap di Madiun! Pilihannya banyak dari brem, bluder, sampai pecel, harganya ramah di kantong, dan pelayanannya sangat ramah.",
  },
  {
    id: "rev-2",
    author: "Dimas Pratama",
    origin: "Mahasiswa Perantau",
    quote:
      "Informasi stok, masa simpan, dan kisaran harganya sangat membantu sebelum berangkat ke stasiun. Mudah memilih paket oleh-oleh yang sesuai anggaran.",
  },
  {
    id: "rev-3",
    author: "Siti Rahayu",
    origin: "Wisatawan Keluarga",
    quote:
      "Semua oleh-oleh wajib Madiun sudah terdata rapi beserta alamat dan jam buka tokonya. Tidak perlu bingung mencari lokasi toko brem dan bluder lagi.",
  },
];

export const TEST_CONTENT = {
  title: "5. Test",
  subtitle:
    "Pengujian kegunaan dijalankan untuk memastikan pengunjung mudah menelusuri direktori toko, menyaring produk sesuai selera dan anggaran, memeriksa detail kelayakan produk, serta membuka arah lokasi.",
  exampleTask:
    "\"Anda ingin membeli Brem khas Madiun dengan harga terjangkau, mengecek komposisi, berat kemasan, serta masa simpannya untuk perjalanan jauh, lalu memastikan jam buka dan lokasi tokonya.\"",
  tester: {
    name: "Responden Pengujian",
    role: "Mahasiswa, 21 Tahun",
    quote: "\"Terbiasa mencari info oleh-oleh daerah secara online sebelum pulang atau bepergian\"",
  },
  methods: [
    { label: "Metode", value: "Qualitative Usability Testing" },
    { label: "Teknik", value: "Skenario tugas terstruktur + tanya jawab singkat" },
    { label: "Cakupan", value: "Navigasi Beranda, Toko, Filter Produk, Detail Info, dan Peta" },
  ],
  taskResults: [
    {
      task: "Menjelajahi Beranda & Daftar Toko",
      status: "Berhasil",
      note: "Alur menu Beranda ke Toko langsung terbaca.",
    },
    {
      task: "Menyaring Produk (Kategori & Rasa)",
      status: "Berhasil",
      note: "Filter kategori dan rasa membantu pemilahan cepat.",
    },
    {
      task: "Mengecek Komposisi & Masa Simpan",
      status: "Berhasil",
      note: "Rincian bahan dan ketahanan simpan mudah ditemukan.",
    },
    {
      task: "Memeriksa Berat & Status Stok",
      status: "Berhasil",
      note: "Pengguna sempat mencermati letak opsi varian kemasan.",
    },
    {
      task: "Membuka Alamat & Peta Toko",
      status: "Berhasil",
      note: "Jam operasional dan tautan Google Maps konsisten.",
    },
  ],
  feedback: [
    {
      question: "Q1 (Skala 1-5): Seberapa mudah menemukan informasi toko serta detail produk oleh-oleh?",
      answer:
        "\"Sudah cukup mudah (4.5/5), karena halaman Toko dan Produk dipisah jelas sehingga kisaran harga dan infonya langsung kelihatan.\"",
    },
    {
      question: "Q2: Bagian mana yang terasa masih perlu diperkuat?",
      answer:
        "\"Pemisah antara informasi komposisi, berat kemasan, dan masa simpan pada detail produk sebaiknya dibuat lebih menonjol saat pertama kali dibuka.\"",
    },
  ],
  improvements: {
    before:
      "Pilihan informasi komposisi, masa simpan, dan berat kemasan kurang menonjol kontrasnya ketika kartu detail produk baru dibuka.",
    after:
      "Memperjelas hierarki visual label komposisi, bobot, masa simpan, serta badge status stok dan tombol arah peta toko agar langsung tertangkap mata.",
  },
  conclusion:
    "Secara keseluruhan, prototipe katalog web Oleh-Oleh Madiun mampu membantu pengguna menelusuri toko dan produk buah tangan khas Madiun secara lengkap dan terstruktur. Ke depan, integrasi ulasan pelanggan terverifikasi dan pembaruan stok langsung dari pengelola toko dapat memperkaya keandalan informasi.",
};

export const CREATOR_PROFILE = {
  name: "Krisna Wahyu Indra Kusuma",
  nim: "254311029",
  identifier: "UI/UX Designer • Portofolio Oleh-Oleh Madiun",
  initials: "KW",
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/krisna-wahyu-indra-kusuma-0944ba381",
      kind: "linkedin" as const,
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/krisnawahyu020?fqnt=MXZwdXAyZTFubnJvbQ==",
      kind: "instagram" as const,
    },
    {
      label: "GitHub",
      href: "https://github.com/12Krisna",
      kind: "github" as const,
    },
  ],
};
