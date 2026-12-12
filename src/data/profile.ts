// ─────────────────────────────────────────────────────────────
//  Toàn bộ nội dung trang nằm ở đây. Sửa file này là đủ.
//  Những chỗ có "TODO" là thông tin mình không suy ra được từ code,
//  bạn điền lại cho đúng nhé.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Lê Bá Khánh",
  shortName: "Khánh",
  alias: "Leebask",
  role: "Fullstack Developer",
  location: "TP. Hồ Chí Minh",
  status: "Đang làm Fullstack Developer tại MWG",
  headline: "Mình xây những hệ thống chạy ngầm phía sau hàng nghìn cửa hàng",
  intro:
    "Từ cảm biến IoT, gateway WebSocket tới SSO và thanh toán cho cả tập đoàn — mình làm trọn vòng: thiết kế service, đẩy dữ liệu realtime qua Kafka/CDC, rồi dựng giao diện để người vận hành nhìn là hiểu.",
  email: "lebakhanh.work@gmail.com",
  socials: [
    {
      label: "LinkedIn",
      handle: "le-khanh-leebask",
      href: "https://www.linkedin.com/in/le-khanh-leebask/",
    },
    {
      label: "GitHub",
      handle: "leebask",
      href: "https://github.com/leebask",
    },
    {
      label: "Facebook",
      handle: "Leebask.K",
      stat: "50K followers",
      href: "https://www.facebook.com/Leebask.K/",
    },
    {
      label: "YouTube",
      handle: "@leebask",
      stat: "5K subscribers",
      href: "https://www.youtube.com/@leebask",
    },
  ],
  // Góc nhỏ cá nhân, hiện ở chân trang
  love: { label: "Chuyện của tụi mình", href: "https://khanhdung.vercel.app/" },
  cv: "", // TODO: link CV (để trống thì ẩn nút)
};

export const about = {
  paragraphs: [
    "Mình là fullstack developer, hơn 4 năm làm ở khối IT của Thế Giới Di Động — chuỗi bán lẻ lớn nhất Việt Nam, nơi một lỗi nhỏ có thể lặp lại ở hàng nghìn siêu thị cùng lúc. Vì thế mình quen nghĩ theo hướng hệ thống: dữ liệu đi từ đâu, hỏng ở đâu, và ai cần biết ngay khi nó hỏng.",
    "Phía backend mình chủ yếu viết Java Spring Boot theo microservice, Go cho những service cần gọn và nhanh, Python cho crawler và xử lý dữ liệu. Phía frontend mình đi từ Webpack + Redux thời đầu tới Vite, TanStack, Zustand và shadcn/ui bây giờ.",
    "Mình cũng hay làm những bài toán chạm tới tiền và nghiệp vụ kế toán — nơi dữ liệu sai một dòng là sai một phiếu chi — nên rất để ý tới tính đúng, khóa nghiệp vụ và log truy vết.",
    "Ngoài code, mình làm content và affiliate marketing trên Facebook (50K followers) và YouTube (5K subscribers). Tự xây kênh giúp mình hiểu người dùng, nội dung và chuyển đổi từ phía creator — điều mình mang vào cả những sản phẩm như nền tảng booking KOL.",
  ],
  stats: [
    { value: "4+", label: "năm làm fullstack tại MWG" },
    { value: "35+", label: "microservice backend đã tham gia" },
    { value: "15+", label: "web app nội bộ đang vận hành" },
    { value: "2×", label: "Nhân viên vượt trội (2024, 2025)" },
  ],
};

export type StackGroup = { title: string; note: string; items: string[] };

export const stack: StackGroup[] = [
  {
    title: "Frontend",
    note: "SPA quản trị, dashboard realtime, editor",
    items: [
      "React",
      "TypeScript",
      "Vite",
      "TanStack Query / Router / Table",
      "Zustand",
      "Redux Toolkit",
      "Micro Frontend",
      "Vitest",
      "Tailwind",
      "shadcn/ui",
      "Ant Design",
      "MUI",
      "Chakra UI",
      "Framer Motion",
      "Lexical",
      "Monaco",
    ],
  },
  {
    title: "Backend",
    note: "Microservice, API, tích hợp",
    items: [
      "Java",
      "Spring Boot",
      "Gradle",
      "Go",
      "Node.js",
      "Python",
      "REST / OpenAPI",
      "Gin",
      "WebSocket",
      "NATS",
      "Prometheus",
      "Eureka",
      "Saga / CQRS",
    ],
  },
  {
    title: "Data & Streaming",
    note: "Đồng bộ dữ liệu, cảnh báo sớm",
    items: [
      "Kafka",
      "Debezium CDC",
      "Apache Flink",
      "Airflow",
      "PostgreSQL",
      "SQL Server",
      "Redis",
      "Couchbase",
      "Hazelcast",
      "RocksDB",
      "MinIO",
      "MQTT",
      "Firebase",
    ],
  },
  {
    title: "Identity & Infra",
    note: "SSO, phân quyền, triển khai",
    items: [
      "Keycloak",
      "OIDC / OAuth2",
      "TOTP / OTP",
      "Cerbos",
      "Docker",
      "GitLab",
      "Jenkins CI/CD",
      "Nginx",
      "Graylog",
      "LiveKit",
      "WebRTC",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  category:
    | "Monitoring"
    | "Realtime"
    | "Finance"
    | "IoT"
    | "Identity"
    | "Product"
    | "Freelance";
  summary: string;
  highlights: string[];
  stack: string[];
  link?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "ews",
    title: "EWS — Early Warning System",
    kicker: "Cảnh báo sớm cho toàn chuỗi siêu thị",
    category: "Monitoring",
    summary:
      "Hệ thống phát hiện bất thường ở cửa hàng (mở/đóng cửa sai giờ, thiết bị mất kết nối…) và đẩy cảnh báo tới đội giám sát trong vài giây.",
    highlights: [
      "9 job Flink CDC + 13 DAG Airflow xử lý luồng dữ liệu",
      "Kafka topic riêng cho từng loại sự kiện, backend Spring Boot",
      "Hai frontend: trang cấu hình và trang giám sát cho ca trực",
    ],
    stack: ["Spring Boot", "Kafka", "Flink CDC", "Airflow", "React"],
    featured: true,
  },
  {
    slug: "gochat",
    title: "Go Realtime Gateway",
    kicker: "Hạ tầng WebSocket dùng chung",
    category: "Realtime",
    summary:
      "Core WebSocket viết bằng Go, đứng sau reverse proxy và cụm NATS, đẩy sự kiện realtime tới hàng nghìn client. Một lõi, nhiều bản build cho từng nghiệp vụ.",
    highlights: [
      "Reverse proxy → nhiều node chat → NATS cluster, scale ngang không cần sticky",
      "Dùng cho cảnh báo chống trộm, thông báo ERA, đăng nhập SSO bằng QR",
      "Nhận sự kiện từ Kafka, cache Hazelcast, metrics Prometheus + pprof",
    ],
    stack: ["Go", "Gin", "gorilla/websocket", "NATS", "Kafka", "Prometheus"],
    featured: true,
  },
  {
    slug: "evn",
    title: "Thanh toán tiền điện",
    kicker: "Từ giấy báo EVN tới phiếu chi trên ERP",
    category: "Finance",
    summary:
      "Tự động hóa toàn bộ vòng thanh toán tiền điện cho hàng nghìn siêu thị: cào hóa đơn và giấy báo từ điện lực 5 miền, đối soát, rồi tạo yêu cầu thanh toán, quyết toán và book chi phí thẳng xuống ERP kế toán.",
    highlights: [
      "Crawler Python đa luồng, tự giải captcha, đọc hạn thanh toán và số tài khoản từ PDF",
      "Tạo phiếu YCTT (OU), quyết toán (OT), book chi phí, gắn lệnh chi qua API ERP",
      "Khóa nghiệp vụ chống trùng, trạng thái UNKNOWN khi ERP timeout để không chi hai lần",
      "Cảnh báo hạn thanh toán và sai lệch tài khoản ngân hàng, phân quyền theo role Keycloak",
    ],
    stack: ["Spring Boot", "PostgreSQL", "Python", "React", "Redux-Saga", "Keycloak"],
    featured: true,
  },
  {
    slug: "rms",
    title: "RMS — Retail Monitoring",
    kicker: "Màn hình trực của đội an ninh",
    category: "Monitoring",
    summary:
      "Theo dõi sự cố, cảnh báo và trạng thái thiết bị trên nhiều cửa hàng, có xem camera và luồng nghiệm thu, nhận thông báo qua WebSocket.",
    highlights: [
      "Thông báo realtime qua WebSocket",
      "Xem camera trực tiếp bằng WebRTC",
      "Kiến trúc theo feature, đăng nhập SSO",
    ],
    stack: ["React", "Redux Toolkit", "Ant Design", "WebSocket", "WebRTC"],
    featured: true,
  },
  {
    slug: "iot",
    title: "Nền tảng IoT & E-ink",
    kicker: "Bảng giá điện tử, điều hòa, cảm biến",
    category: "IoT",
    summary:
      "Bộ công cụ quản lý thiết bị trong cửa hàng: nhãn giá e-ink, điều khiển điều hòa, loa, máy in, nhiệt độ/độ ẩm và luật tự động hóa.",
    highlights: [
      "Ink Frame Creator: thiết kế template e-ink với live preview + Monaco",
      "Service telemetry & extractor cho dữ liệu thiết bị",
      "Dashboard biểu đồ, lịch chạy, rule template",
    ],
    stack: ["React", "TypeScript", "Zustand", "Spring Boot", "Konva"],
  },
  {
    slug: "sso",
    title: "SSO tập trung với Keycloak",
    kicker: "Một tài khoản cho mọi ứng dụng",
    category: "Identity",
    summary:
      "Triển khai và mở rộng Keycloak cho hệ thống nội bộ: theme đăng nhập riêng, OTP, đồng bộ user từ hệ thống nhân sự, công cụ quản trị phân quyền.",
    highlights: [
      "Extension Java chèn bước OTP vào luồng đăng nhập",
      "Đồng bộ user gần realtime qua Kafka CDC + API fallback",
      "Tool Go phân quyền hàng loạt trên nhiều realm",
    ],
    stack: ["Keycloak", "Java", "Kafka", "Go", "React"],
  },
  {
    slug: "livestream",
    title: "Livestream API",
    kicker: "Backend live bán hàng",
    category: "Product",
    summary:
      "Backend Go theo kiểu modular monolith: phòng live, token LiveKit, webhook có chống trùng, đếm người xem bằng Redis, phát sự kiện qua Pub/Sub.",
    highlights: [
      "Module giao tiếp qua interface, đổi media server chỉ cần thêm adapter",
      "Xác thực Keycloak (JWKS) + JWT nội bộ",
      "Migration nhúng vào binary bằng goose",
    ],
    stack: ["Go", "LiveKit", "Redis", "PostgreSQL", "OpenAPI"],
  },
  {
    slug: "kol-booking",
    title: "Nền tảng booking KOL",
    kicker: "Freelance · 2023 — Nay",
    category: "Freelance",
    summary:
      "Nền tảng giúp nhãn hàng tìm và đặt lịch hợp tác với KOL/KOC.", // TODO: chi tiết nếu muốn
    highlights: [],
    stack: [], // TODO: công nghệ đã dùng
  },
  {
    slug: "fintech",
    title: "Sản phẩm Fintech",
    kicker: "Freelance · 2023 — Nay",
    category: "Freelance",
    summary: "Phát triển fullstack cho một sản phẩm tài chính số của khách hàng.", // TODO: chi tiết nếu muốn
    highlights: [],
    stack: [],
  },
];

export const experience = [
  {
    period: "04/2022 — Nay",
    company: "Công ty CP Đầu tư Thế Giới Di Động (MWG)",
    role: "Fullstack Developer",
    badges: ["Nhân viên vượt trội 2024", "Vượt trội 2025"],
    points: [
      "Phát triển hệ thống giám sát & cảnh báo sớm cho chuỗi cửa hàng (EWS, RMS).",
      "Xây nền tảng IoT: e-ink, điều hòa, telemetry, cùng các công cụ cấu hình cho vận hành.",
      "Triển khai SSO Keycloak, đồng bộ người dùng bằng CDC, phân quyền với Cerbos.",
      "Viết và bảo trì microservice Spring Boot, pipeline Kafka / Flink / Airflow.",
      "Xây gateway WebSocket bằng Go (NATS, Kafka) dùng chung cho cảnh báo, thông báo và đăng nhập QR.",
      "Tự động hóa thanh toán tiền điện: crawler EVN, đối soát và tạo phiếu thanh toán/quyết toán trên ERP.",
    ],
  },
  {
    period: "2023 — Nay",
    company: "Dự án tự do",
    role: "Freelance Fullstack Developer",
    badges: [],
    points: [
      "Xây dựng nền tảng booking KOL: kết nối nhãn hàng với KOL/KOC.", // TODO: bổ sung chi tiết
      "Phát triển sản phẩm fintech cho khách hàng.", // TODO: bổ sung chi tiết
    ],
  },
];

export const education = {
  period: "2018 — 2023",
  school: "Học viện Công nghệ Bưu chính Viễn thông (PTIT)",
  degree: "Kỹ sư Kỹ thuật phần mềm",
};

export const sections = [
  { id: "about", label: "Giới thiệu" },
  { id: "experience", label: "Kinh nghiệm" },
  { id: "work", label: "Dự án" },
  { id: "stack", label: "Kỹ năng" },
  { id: "contact", label: "Liên hệ" },
];
