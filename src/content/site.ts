import type { SphereItem } from '../components/ui/SphereCarousel';

export type Localized = { vi: string; en: string };

export const profile = {
  name: { vi: 'Đặng Hải Phi', en: 'Dang Hai Phi' },
  shortName: 'Đặng Hải Phi',
  role: {
    vi: 'Kỹ Sư Fullstack & Backend',
    en: 'Fullstack & Backend Engineer',
  },
  tagline: {
    vi: 'Thiết kế hệ thống phân tầng chịu tải cao, trợ lý AI Agentic tại chỗ và bộ kiểm thử tự động chuẩn xác.',
    en: 'Architecting deadlock-free transactional backends, on-premise Agentic RAG pipelines, and deterministic QA suites.',
  },
  location: {
    vi: 'TP. Hồ Chí Minh',
    en: 'Ho Chi Minh City',
  },
  email: 'phidanghai@gmail.com',
  phone: '0843 704 216',
  github: 'https://github.com/phidanghai-spec',
  githubHandle: 'github.com/phidanghai-spec',
  cvUrl: '/CV_Fullstack_Intern_DangHaiPhi.pdf',
  portrait: '/images/portrait.jpg',
};

export const aboutKeywords: (Localized & { icon?: 'graduation' })[] = [
  { vi: "KTPM HUFLIT '27", en: "HUFLIT SE '27", icon: 'graduation' },
  { vi: 'Kiến trúc 3 tầng', en: '3-Tier Architecture' },
  { vi: '13 GoF Patterns', en: '13 GoF Patterns' },
  { vi: 'Không deadlock', en: 'Deadlock-Free' },
  { vi: 'Agentic RAG', en: 'Agentic RAG' },
  { vi: 'FastMCP & HITL', en: 'FastMCP & HITL' },
  { vi: 'Selenium POM', en: 'Selenium POM' },
  { vi: '110 Test Cases', en: '110 Test Cases' },
  { vi: 'Redis 7 & MySQL 8', en: 'Redis 7 & MySQL 8' },
  { vi: 'Flutter Clean Arch', en: 'Flutter Clean Arch' },
  { vi: 'Godot 4.7 GDScript', en: 'Godot 4.7 GDScript' },
  { vi: 'Chính xác & Bền bỉ', en: 'Rigorous & Reliable' },
];

export const marqueeStack: string[] = [
  'TypeScript',
  'Next.js 16',
  'Node.js · Express',
  'Python · LangGraph',
  'C# · .NET 8',
  'Redis 7 · MySQL 8',
  'Flutter · Dart',
  'Selenium · Pytest',
];

export const stackItems: SphereItem[] = [
  {
    src: '/logos/cards/typescript.svg',
    alt: 'TypeScript & Next.js 16',
    title: 'TypeScript & Next.js 16',
    subtitle: 'React 19 · Tailwind CSS v4 · App Router',
  },
  {
    src: '/logos/cards/nodejs.svg',
    alt: 'Node.js & Express',
    title: 'Node.js & Express',
    subtitle: '50+ RESTful APIs · Socket.io Cluster',
  },
  {
    src: '/logos/cards/mysql.svg',
    alt: 'MySQL 8 & Prisma ORM',
    title: 'MySQL 8 & Prisma ORM',
    subtitle: 'Canonical Locks · Keyset Pagination (790×)',
  },
  {
    src: '/logos/cards/redis.svg',
    alt: 'Redis 7 & Lua',
    title: 'Redis 7 & Lua',
    subtitle: 'L2 Cache-Aside · Sliding Window Rate Limit',
  },
  {
    src: '/logos/cards/python.svg',
    alt: 'Python & Django 4.2',
    title: 'Python & Django 4.2',
    subtitle: '13 GoF Patterns · Repository Architecture',
  },
  {
    src: '/logos/cards/langgraph.svg',
    alt: 'LangGraph & FastMCP',
    title: 'LangGraph & FastMCP',
    subtitle: '8-Stage Adaptive CRAG · SQLite HITL',
  },
  {
    src: '/logos/cards/chromadb.svg',
    alt: 'ChromaDB & FlashRank',
    title: 'ChromaDB & FlashRank',
    subtitle: 'Hybrid BM25 + Vector · Semantic Cache',
  },
  {
    src: '/logos/cards/csharp.svg',
    alt: 'C# & .NET 8',
    title: 'C# & .NET 8',
    subtitle: 'ASP.NET MVC · MSTest · MySqlConnector',
  },
  {
    src: '/logos/cards/selenium.svg',
    alt: 'Selenium WebDriver',
    title: 'Selenium WebDriver',
    subtitle: 'Dual-Session POM · ExtentReports · EPPlus',
  },
  {
    src: '/logos/cards/flutter.svg',
    alt: 'Flutter & Dart',
    title: 'Flutter & Dart',
    subtitle: '100% Offline 4-Layer Clean Architecture',
  },
  {
    src: '/logos/cards/godot.svg',
    alt: 'Godot 4.7 & GDScript',
    title: 'Godot 4.7 & GDScript 2.0',
    subtitle: '11 Autoload Singletons · 60 FPS Web Export',
  },
  {
    src: '/logos/cards/docker.svg',
    alt: 'Docker & GitHub Actions',
    title: 'Docker & GitHub Actions',
    subtitle: 'Nginx Load Balancer · Trajectory Eval CI Gates',
  },
];

export type Project = {
  id: string;
  name: string;
  year: string;
  role: Localized;
  summary: Localized;
  stack: string[];
  demo?: string;
  demoLabel?: Localized;
  code: string;
  cover: string;
  coverAlt: Localized;
};

export const projects: Project[] = [
  {
    id: 'techstore',
    name: 'TechStore.vn',
    year: '2026',
    role: { vi: 'Đồ án Tốt nghiệp · Fullstack', en: 'Graduation Project · Fullstack' },
    summary: {
      vi: 'Hệ thống thương mại điện tử phân tán chạy sau Nginx 2-node, Redis 7 Lua và MySQL 8. Áp dụng Canonical Lock Ordering triệt tiêu 96 deadlock về 0 tại 100 VUs, tối ưu phân trang keyset nhanh hơn 790 lần cùng trợ lý RAG TechBot.',
      en: 'Distributed electronics e-commerce running behind a 2-node Nginx cluster, Redis 7 Lua, and MySQL 8. Eliminated 96 flash-sale deadlocks to 0 at 100 VUs, sped up keyset pagination 790×, and embedded a Claude RAG TechBot.',
    },
    stack: ['Next.js 16', 'Express', 'Prisma', 'MySQL 8', 'Redis 7', 'Nginx'],
    demo: 'https://frontend-ruby-phi-14.vercel.app/',
    demoLabel: { vi: 'Xem demo', en: 'Live demo' },
    code: 'https://github.com/phidanghai-spec/TechStore',
    cover: '/images/projects/techstore.png',
    coverAlt: {
      vi: 'Giao diện cửa hàng và bộ lọc sản phẩm của TechStore.vn',
      en: 'TechStore.vn storefront catalog and product filter interface',
    },
  },
  {
    id: 'local-agentic-rag',
    name: 'Local Agentic RAG',
    year: '2026',
    role: { vi: 'Kỹ sư Hệ thống AI', en: 'AI Systems Engineer' },
    summary: {
      vi: 'Trợ lý AI doanh nghiệp chạy 100% nội bộ trên LangGraph Adaptive CRAG và FastMCP cho phần cứng CPU phổ thông. Tích hợp PIIProxy, Semantic Cache, SQLite HITL và đạt 53/53 test CI (RAGAS recall 1.00).',
      en: '100% on-premise LangGraph Adaptive CRAG and FastMCP assistant tuned for local CPU hardware. Features PIIProxy, Semantic Cache, SQLite HITL approval, and 53/53 passing CI trajectory evals (RAGAS recall 1.00).',
    },
    stack: ['Python', 'LangGraph', 'FastMCP', 'ChromaDB', 'FastAPI', 'Next.js'],
    demo: 'https://github.com/phidanghai-spec/local-agentic-rag#readme',
    demoLabel: { vi: 'Kiến trúc', en: 'Architecture' },
    code: 'https://github.com/phidanghai-spec/local-agentic-rag',
    cover: '/images/projects/agentic-rag.png',
    coverAlt: {
      vi: 'Sơ đồ pipeline 8 tầng Adaptive CRAG và chỉ số RAGAS của Local Agentic RAG',
      en: '8-stage Adaptive CRAG pipeline diagram and RAGAS benchmarks for Local Agentic RAG',
    },
  },
  {
    id: 'cineverse',
    name: 'CineVerse Platform',
    year: '2026',
    role: { vi: 'Kiến trúc sư Phần mềm', en: 'Software Architect' },
    summary: {
      vi: 'Nền tảng đặt vé rạp chiếu phim Django 4.2 áp dụng thực chiến 13 GoF Design Patterns cùng kiến trúc Service/Repository phân tầng. Đạt 92/92 unit test và 80% độ phủ toàn hệ thống.',
      en: 'Django 4.2 cinema ticketing platform engineered with 13 GoF Design Patterns and strict Service/Repository layering. Achieved 92/92 passing unit tests and 80% empirical system coverage.',
    },
    stack: ['Python', 'Django 4.2', '13 GoF Patterns', 'Repository', 'MySQL'],
    demo: 'https://github.com/phidanghai-spec/Cinema-Management-System#readme',
    demoLabel: { vi: 'Kiến trúc', en: 'Architecture' },
    code: 'https://github.com/phidanghai-spec/Cinema-Management-System',
    cover: '/images/projects/cineverse.png',
    coverAlt: {
      vi: 'Giao diện danh sách phim đang chiếu và bộ lọc rạp CineVerse',
      en: 'CineVerse movie catalog and cinema booking interface',
    },
  },
  {
    id: 'dolibarr-qa',
    name: 'Dolibarr ERP QA',
    year: '2026',
    role: { vi: 'Thực tập sinh QA Automation', en: 'QA Automation Intern' },
    summary: {
      vi: 'Bộ kiểm thử tự động đa tầng (UI Selenium, MariaDB MySqlConnector, REST API) cho Dolibarr ERP 22.0.4. Thực thi 110 test cases đạt tỷ lệ pass 96.8% cùng cơ chế dọn DB DRY-RUN an toàn.',
      en: 'Multi-layer QA automation suite (Selenium UI, MariaDB MySqlConnector, REST API) for Dolibarr ERP 22.0.4. Executes 110 verified test cases with 96.8% deterministic pass rate and safe DRY-RUN cleanup.',
    },
    stack: ['C# .NET 8', 'Selenium', 'MSTest', 'MySqlConnector', 'EPPlus'],
    demo: 'https://github.com/phidanghai-spec/Dolibarr_ERP_Testing#readme',
    demoLabel: { vi: 'Báo cáo QA', en: 'QA Report' },
    code: 'https://github.com/phidanghai-spec/Dolibarr_ERP_Testing',
    cover: '/images/projects/dolibarr-qa.png',
    coverAlt: {
      vi: 'Kết quả kiểm thử tự động 110 test cases trên hệ thống Dolibarr ERP 22.0.4',
      en: 'Dolibarr ERP 22.0.4 automated QA verification telemetry across 110 test cases',
    },
  },
  {
    id: 'nhac-nho',
    name: 'Nhắc Nhở v2.1',
    year: '2026',
    role: { vi: 'Kỹ sư Di động', en: 'Mobile Engineer' },
    summary: {
      vi: 'Ứng dụng Flutter 100% offline tự động neo lịch sinh hoạt theo giờ thức dậy, cá nhân hóa thực đơn Việt 4 chiều và nhắc uống thuốc bằng giọng nói trên kiến trúc Clean Architecture 4 tầng.',
      en: '100% offline Flutter assistant anchoring schedules to real wake times, personalizing 4D Vietnamese nutrition, and delivering 3-state voice medication reminders under 4-layer Clean Architecture.',
    },
    stack: ['Flutter', 'Dart', 'Clean Architecture', 'fl_chart', 'AVAudioPlayer'],
    demo: 'https://github.com/phidanghai-spec/nhac_nho#readme',
    demoLabel: { vi: 'Tổng quan', en: 'Overview' },
    code: 'https://github.com/phidanghai-spec/nhac_nho',
    cover: '/images/projects/nhac-nho.png',
    coverAlt: {
      vi: 'Màn hình Light và Dark mode của ứng dụng Flutter Nhắc Nhở',
      en: 'Light and Dark mode screenshots of the Nhắc Nhở Flutter mobile app',
    },
  },
  {
    id: 'chibi-farmer',
    name: 'Chibi Farmer',
    year: '2026',
    role: { vi: 'Lập trình Hệ thống Game', en: 'Game Systems Dev' },
    summary: {
      vi: 'Game nông trại và du lịch sinh thái 2.5D xây dựng trên Godot 4.7 với 100% GDScript 2.0 định kiểu tĩnh, 11 Autoload Singleton, AStarGrid2D và bot playtest 200 bước đạt 60 FPS trên Web (26 MB).',
      en: '2.5D cozy farming and eco-tourism game built in Godot 4.7 using 100% static-typed GDScript 2.0, 11 Autoload Singletons, AStarGrid2D, and a 200-step playtest bot running at 60 FPS on Web (26 MB).',
    },
    stack: ['Godot 4.7', 'GDScript 2.0', '11 Autoloads', 'gdUnit4', 'Vercel'],
    demo: 'https://chibi-farmer.vercel.app/',
    demoLabel: { vi: 'Chơi thử', en: 'Play Web' },
    code: 'https://github.com/phidanghai-spec/Chibifarmer-',
    cover: '/images/projects/chibi-farmer.png',
    coverAlt: {
      vi: 'Giao diện gameplay nông trại và du lịch sinh thái 2.5D của Chibi Farmer',
      en: 'Chibi Farmer 2.5D cozy farm and riverside eco-tourism gameplay screenshot',
    },
  },
  {
    id: 'datvexe',
    name: 'DatVeXe & QA Suite',
    year: '2026',
    role: { vi: 'Fullstack & QA Automation', en: 'Fullstack & QA Dev' },
    summary: {
      vi: 'Hệ thống đặt vé xe khách ASP.NET MVC 5 + SQL Server tích hợp bộ kiểm thử .NET 8 Selenium Page Object Model chạy song song Dual-Session Chrome và tự động xuất kết quả Excel kèm ảnh lỗi.',
      en: 'ASP.NET MVC 5 + SQL Server bus ticketing platform paired with a .NET 8 Selenium POM suite running Dual-Session parallel Chrome windows with automatic Excel and screenshot write-back.',
    },
    stack: ['ASP.NET MVC 5', 'SQL Server', '.NET 8', 'Selenium POM', 'EPPlus'],
    demo: 'https://github.com/phidanghai-spec/DatVeXe_7#readme',
    demoLabel: { vi: 'Chi tiết', en: 'Details' },
    code: 'https://github.com/phidanghai-spec/DatVeXe_7',
    cover: '/images/projects/datvexe.png',
    coverAlt: {
      vi: 'Báo cáo thực thi bộ kiểm thử tự động NUnit và Selenium POM cho DatVeXe',
      en: 'NUnit and Selenium POM automated test suite execution view for DatVeXe',
    },
  },
];

export const experience = [
  {
    company: 'HUFLIT · Engineering Journey',
    role: {
      vi: 'Sinh viên Kỹ thuật Phần mềm & Thực tập sinh QA Automation',
      en: 'Software Engineering Student & QA Automation Intern',
    },
    period: {
      vi: '2023 — 2027 · GPA 3.0 / 4.0',
      en: '2023 — 2027 · GPA 3.0 / 4.0',
    },
    location: {
      vi: 'TP. Hồ Chí Minh',
      en: 'Ho Chi Minh City',
    },
    detail: {
      vi: 'Thành viên CLB Tin học HUFIC. Rèn luyện từ nền tảng OOP & 13 GoF Patterns đến kiểm thử ERP doanh nghiệp, hệ thống phân tán và AI Agentic nội bộ.',
      en: 'Active member of HUFIC IT Club. Progressed from OOP & 13 GoF Patterns to enterprise ERP QA automation, high-concurrency backends, and on-premise Agentic AI.',
    },
    milestones: [
      {
        key: 'oop-patterns',
        label: { vi: 'Nền tảng OOP & 13 GoF Patterns', en: 'OOP & 13 GoF Patterns' },
        body: {
          vi: 'Chuẩn hóa kiến trúc 3 tầng (Controller – Service – Repository) qua CineVerse Django (92/92 unit tests, 80% coverage) và DatVeXe ASP.NET MVC + Dual-Session Selenium POM.',
          en: 'Mastered 3-Tier Layered Architecture (Controller – Service – Repository) via CineVerse Django (92/92 unit tests, 80% coverage) and DatVeXe ASP.NET MVC + Dual-Session POM.',
        },
      },
      {
        key: 'dolibarr-erp-qa',
        label: { vi: 'Thực tập QA Automation ERP', en: 'Enterprise ERP QA Internship' },
        body: {
          vi: 'Xây dựng bộ kiểm thử UI, MariaDB và REST API gồm 110 test cases cho Dolibarr ERP v22.0.4 đạt tỷ lệ pass 96.8%, không dùng Thread.Sleep và hỗ trợ dọn DB DRY-RUN.',
          en: 'Built a 110-case multi-layer UI, MariaDB, and REST API automation suite for Dolibarr ERP v22.0.4 (96.8% deterministic pass rate, zero Thread.Sleep, safe DRY-RUN cleanup).',
        },
      },
      {
        key: 'distributed-ai',
        label: { vi: 'Hệ thống Chịu tải & Agentic AI', en: 'Distributed Systems & Agentic AI' },
        body: {
          vi: 'Triển khai TechStore Nginx 2-node + Redis 7 (0 deadlock @ 100 VUs, keyset 790×), Local Agentic RAG v2.0 (53/53 CI evals) cùng Nhắc Nhở Flutter và Chibi Farmer Godot 4.7.',
          en: 'Shipped TechStore Nginx 2-node + Redis 7 (0 deadlocks @ 100 VUs, 790× keyset), Local Agentic RAG v2.0 (53/53 CI evals), Nhắc Nhở Flutter, and Chibi Farmer Godot 4.7.',
        },
      },
    ],
  },
];

export const engineeringStats: { value: number; suffix: string; label: Localized; detail: Localized }[] = [
  {
    value: 50,
    suffix: '+',
    label: { vi: 'RESTful APIs', en: 'RESTful APIs' },
    detail: { vi: 'Chuẩn hóa & Kiểm thử', en: 'Production Endpoints' },
  },
  {
    value: 110,
    suffix: '',
    label: { vi: 'Dolibarr QA Cases', en: 'Dolibarr QA Cases' },
    detail: { vi: '96.8% Pass · UI/DB/API', en: '96.8% Pass · UI/DB/API' },
  },
  {
    value: 92,
    suffix: '',
    label: { vi: 'CineVerse Unit Tests', en: 'CineVerse Unit Tests' },
    detail: { vi: '13 GoF Patterns · 80% Cov', en: '13 GoF Patterns · 80% Cov' },
  },
  {
    value: 53,
    suffix: '',
    label: { vi: 'RAG Trajectory Tests', en: 'RAG Trajectory Tests' },
    detail: { vi: 'CI Gate · 1.00 Recall', en: 'CI Gate · 1.00 Recall' },
  },
];
