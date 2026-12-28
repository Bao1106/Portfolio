/* ─────────────────────────────────────────────────────────────────────────────
   Toàn bộ nội dung portfolio (lấy từ CV Võ Quốc Bảo) + phần render.
   Sửa nội dung ở các hằng số bên dưới là trang tự đổi theo.

   Song ngữ: field nào khác nhau giữa 2 ngôn ngữ thì viết { en, vi }, field nào
   là jargon/tên riêng (tên project, tech stack, tag ngắn...) thì để nguyên 1
   chuỗi dùng chung — hàm t() bên dưới tự nhận diện và xử lý cả hai kiểu.
   ───────────────────────────────────────────────────────────────────────────── */

const PROFILE = {
  email: 'baovo110699@gmail.com',
  phone: '0989 387 642',
  phoneRaw: '+84989387642',
  github: 'https://github.com/Bao1106',
  linkedin: 'https://www.linkedin.com/in/qbv1106/',
  references: [
    { name: 'Toan Le', role: 'Mobile Lead, Taggle Pte Ltd' },
    { name: 'Nguyễn Ngô Minh Trí', role: 'Unity Lead, KBG Studio' },
  ],
}

const STATS = [
  { num: 100, label: { en: 'levels built solo (Paw Voyage)', vi: 'level tự làm một mình (Paw Voyage)' } },
  { num: 68, prefix: '−', suffix: '%', label: { en: 'draw calls (Tower Defense)', vi: 'draw calls (Tower Defense)' } },
  { num: 0, suffix: ' B', label: { en: 'alloc per shot (VR)', vi: 'alloc mỗi phát bắn (VR)' } },
]

const EXPERIENCE = [
  {
    role: 'Unity Developer / Software Engineer',
    company: 'Taggle Pte Ltd · Singapore',
    date: '07/2024 – 07/2026',
    points: [
      {
        en: 'Owned 3 motion-based rehabilitation games end-to-end — kiosk, PC and mobile — and supported them on-site at health exhibitions in Singapore and the Philippines',
        vi: 'Own end-to-end 3 game motion-based rehabilitation — kiosk, PC và mobile — và support on-site tại các triển lãm y tế ở Singapore và Philippines',
      },
      {
        en: 'Hybrid tracking: depth sensors (Kinect, Nuitrack) and RGB computer vision (MediaPipe) behind one interface, so each deployment picks its backend without touching gameplay code',
        vi: 'Tracking lai: depth sensor (Kinect, Nuitrack) và computer vision RGB (MediaPipe) sau cùng một interface, mỗi bản deploy chọn backend mà không đụng tới code gameplay',
      },
      {
        en: 'Exercise engine scoring joint angles and range of motion against per-protocol therapy goals, with real-time posture feedback; owned it across the game suite and reviewed other developers\' calculation code',
        vi: 'Engine bài tập chấm góc khớp và range of motion theo mục tiêu trị liệu từng phác đồ, kèm feedback tư thế real-time; own lớp này cho cả bộ game và review code tính toán của các dev khác',
      },
      {
        en: 'Profiled real-time motion analysis on PC and Android kiosks — texture compression for memory, async loading, event-driven logic with cached lookups to keep GC alloc out of the per-frame path',
        vi: 'Profile motion analysis real-time trên PC và kiosk Android — nén texture để giảm memory, async loading, logic event-driven kèm cache lookup để giữ GC alloc ngoài per-frame path',
      },
      {
        en: 'Patient-care app deployed across hospital systems in Singapore and the Philippines; Asset Bundles and REST APIs let modules ship without a full client rebuild',
        vi: 'App chăm sóc bệnh nhân deploy vào hệ thống bệnh viện ở Singapore và Philippines; Asset Bundle và REST API cho phép ship module mà không cần build lại cả client',
      },
      {
        en: 'Responsive UGUI for kiosk screens and patients with limited mobility, inside a 23-person product team',
        vi: 'UGUI responsive cho màn hình kiosk và bệnh nhân hạn chế vận động, trong team sản phẩm 23 người',
      },
    ],
  },
  {
    role: 'Unity Developer',
    company: 'KBG Studio',
    date: '02/2023 – 05/2024',
    points: [
      {
        en: 'Mobile game with multiple mini-games and an in-game economy on blockchain, in a 15-person team',
        vi: 'Game mobile gồm nhiều mini-game và nền kinh tế in-game trên blockchain, trong team 15 người',
      },
      {
        en: 'Developed mini-games and the systems behind them: marketplace, shop, mint and inventory',
        vi: 'Phát triển mini-game và các hệ thống phía sau: marketplace, shop, mint và inventory',
      },
      {
        en: 'Profiled and optimized runtime performance and build size for mobile, and fixed platform-specific issues',
        vi: 'Profile và tối ưu hiệu năng runtime, build size cho mobile, xử lý các lỗi riêng từng platform',
      },
      {
        en: 'Worked daily with artists, designers and QA to deliver releases on schedule',
        vi: 'Phối hợp hằng ngày với artist, designer và QA để release đúng tiến độ',
      },
    ],
  },
  {
    role: 'Unity Developer',
    company: 'Playground., Ltd',
    date: '01/2022 – 02/2023',
    points: [
      {
        en: 'NFT board games (Monopoly, Bingo) for Android and WebGL. Released: Creature Hunter NFT, Bingo NFT',
        vi: 'Board game NFT (Monopoly, Bingo) cho Android và WebGL. Đã release: Creature Hunter NFT, Bingo NFT',
      },
      {
        en: 'Led a 3-person team: task breakdown, technical decisions and code review',
        vi: 'Lead team 3 người: chia task, ra quyết định kỹ thuật và review code',
      },
      {
        en: 'Online multiplayer: rooms are created automatically and the match starts once enough players join',
        vi: 'Multiplayer online: room tự tạo và trận đấu bắt đầu khi đủ người',
      },
      {
        en: 'Delivered final content by the testing deadline, then maintained and extended content after release',
        vi: 'Deliver content cuối đúng deadline test, sau đó maintain và mở rộng content sau release',
      },
    ],
  },
  {
    role: 'Software Developer',
    company: 'Hitachi Vantara Vietnam',
    date: '09/2020 – 09/2021',
    points: [
      { en: 'Developed high-performance desktop applications in C# / WPF', vi: 'Phát triển ứng dụng desktop hiệu năng cao bằng C# / WPF' },
      {
        en: 'Analyzed customer requirements, defined and implemented solutions, and wrote test cases',
        vi: 'Phân tích yêu cầu khách hàng, định nghĩa và triển khai giải pháp, viết test case',
      },
    ],
  },
]

const ICON = {
  cube: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
  globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  vr: '<rect x="2" y="7" width="20" height="10" rx="3"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="12" r="2"/><path d="M10 12h4"/>',
}

const SKILLS = [
  { name: { en: 'Unity Engine', vi: 'Unity Engine' }, icon: ICON.cube, tags: ['2D/3D', 'UGUI', 'URP', 'Asset Bundles', 'Editor Tooling'] },
  { name: { en: 'Platforms', vi: 'Nền tảng' }, icon: ICON.monitor, tags: ['Android (Google Play)', 'iOS (TestFlight)', 'WebGL', 'PC', 'Kiosk'] },
  { name: { en: 'C# & Architecture', vi: 'C# & Architecture' }, icon: ICON.code, tags: ['OOP', 'SOLID', 'Design Patterns', 'async/await', 'A*'] },
  { name: { en: 'Performance', vi: 'Hiệu năng' }, icon: ICON.bolt, tags: ['Unity Profiler', 'Draw Calls', 'Memory', 'GC Alloc'] },
  { name: { en: 'Networking & Data', vi: 'Networking & Data' }, icon: ICON.globe, tags: ['Online Multiplayer', 'WebSocket', 'REST API', 'OAuth', 'Cloud Save', 'JSON'] },
  { name: { en: 'Motion Tracking', vi: 'Motion Tracking' }, icon: ICON.globe, tags: ['MediaPipe', 'Nuitrack', 'Kinect', 'Pose Estimation'] },
  { name: { en: 'XR / VR', vi: 'XR / VR' }, icon: ICON.vr, tags: ['XR Interaction Toolkit', 'OpenXR', 'XR Device Simulator', 'Android/Quest'] },
  { name: { en: 'Tools', vi: 'Công cụ' }, icon: ICON.tool, tags: ['Git', 'Sourcetree', 'Jira', 'Rider', 'Photoshop', 'DOTween', 'Spine'] },
]

/* ── Ảnh minh hoạ cho project KHÔNG có video, dựng bằng CSS thuần ─────────────
   (project có video thì thẻ dùng luôn poster của video — xem screenHtml) */

const healthScreen = () => `
  <div class="health-ui">
    <div class="health-chart">
      ${[34, 52, 40, 68, 58, 82].map((h) => `<div class="health-bar" style="height:${h}px"></div>`).join('')}
    </div>
    <div class="health-cards">
      ${['on', '', 'on', '', ''].map((c) => `<div class="health-row ${c}"></div>`).join('')}
    </div>
  </div>`

const runScreen = () => `
  <div class="run-track">
    <div class="run-dot"></div>
    ${[[20, 8], [120, 20], [70, 74], [10, 60]].map(([l, t], i) => `<div class="run-coin" style="left:${l}px;top:${t}px;animation-delay:${i * 0.4}s"></div>`).join('')}
  </div>`

const nftScreen = () => {
  const on = new Set([0, 3, 6, 8, 12, 14, 16, 18, 21, 24])
  return `<div class="nft-board">${Array.from({ length: 25 }, (_, i) => `<div class="nft-cell ${on.has(i) ? 'on' : ''}"></div>`).join('')}</div>`
}

/* ── Project ở công ty (phần Projects trong CV) ────────────────────────────── */

const WORK_PROJECTS = [
  {
    id: 'rehab',
    title: 'Multi-Game Rehabilitation Platform',
    meta: 'Taggle Pte Ltd · Unity 3D · MediaPipe / Nuitrack / Kinect · 07/2024 – 07/2026',
    tags: [{ t: 'Motion Tracking' }, { t: { en: 'Healthcare Kiosk', vi: 'Healthcare Kiosk' }, sec: true }, { t: 'PC / Mobile', sec: true }],
    sub: { en: 'Unity Developer · Taggle Pte Ltd · 07/2024 – 07/2026', vi: 'Unity Developer · Taggle Pte Ltd · 07/2024 – 07/2026' },
    media: { video: 'assets/media/rehab-platform-demo.mp4', poster: 'assets/media/rehab-platform-poster.jpg', wide: true },
    body: {
      en: `
      <p>A suite of interactive motion-based games tailored for physical therapy protocols on healthcare kiosks and PC/mobile. Each game targets specific rehabilitation needs through real-time skeletal tracking.</p>
      <h4>Hybrid tracking architecture</h4>
      <ul>
        <li>3D depth sensors (Kinect, Nuitrack) for high-precision spatial analysis</li>
        <li>RGB-based computer vision (MediaPipe) for accessible 2D tracking on mobile devices</li>
      </ul>
      <h4>Exercise logic &amp; feedback</h4>
      <ul>
        <li>Modular engine calculating movement accuracy — joint angles, range of motion — against per-game therapy goals</li>
        <li>Feedback layer that detects and warns about improper posture or environmental obstacles, e.g. a user leaning on external support</li>
      </ul>
      <h4>Performance &amp; UX</h4>
      <ul>
        <li>Unity Profiler to find bottlenecks; texture compression to cut memory footprint</li>
        <li>Async loading and efficient resource management for faster start-up</li>
        <li>Event-driven logic and cached components to minimise GC alloc — kiosks run for long stretches without restarts</li>
        <li>Responsive UGUI built for kiosk screens and patients with limited mobility</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">3</div><div class="label">tracking SDKs</div></div>
        <div class="metric-box"><div class="num">3</div><div class="label">games on-site</div></div>
        <div class="metric-box"><div class="num">2</div><div class="label">countries</div></div>
      </div>
      <div class="hl-box"><p><strong>Why it mattered:</strong> the same exercise logic had to stay accurate on a depth-sensor kiosk and on a phone camera — the tracking layer is swappable, the scoring layer is not.</p></div>
    `,
      vi: `
      <p>Bộ game motion-based cho các phác đồ vật lý trị liệu, chạy trên healthcare kiosk và PC/mobile. Mỗi game nhắm vào một nhu cầu rehabilitation cụ thể bằng skeletal tracking real-time.</p>
      <h4>Kiến trúc tracking lai</h4>
      <ul>
        <li>Depth sensor 3D (Kinect, Nuitrack) cho phân tích không gian độ chính xác cao</li>
        <li>Computer vision dựa trên RGB (MediaPipe) để tracking 2D dễ tiếp cận trên thiết bị mobile</li>
      </ul>
      <h4>Logic bài tập &amp; feedback</h4>
      <ul>
        <li>Engine module tính accuracy động tác — góc khớp, range of motion — so với mục tiêu trị liệu của từng game</li>
        <li>Lớp feedback phát hiện và cảnh báo tư thế sai hoặc vật cản môi trường, ví dụ khi bệnh nhân tựa vào vật hỗ trợ bên ngoài</li>
      </ul>
      <h4>Hiệu năng &amp; UX</h4>
      <ul>
        <li>Dùng Unity Profiler để tìm bottleneck; nén texture để giảm memory footprint</li>
        <li>Async loading và quản lý resource hiệu quả để start-up nhanh hơn</li>
        <li>Logic event-driven và cache component để giảm GC alloc — kiosk chạy liên tục thời gian dài không restart</li>
        <li>UGUI responsive xây riêng cho màn hình kiosk và bệnh nhân hạn chế vận động</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">3</div><div class="label">tracking SDK</div></div>
        <div class="metric-box"><div class="num">3</div><div class="label">game triển lãm on-site</div></div>
        <div class="metric-box"><div class="num">2</div><div class="label">quốc gia</div></div>
      </div>
      <div class="hl-box"><p><strong>Vì sao quan trọng:</strong> cùng một logic bài tập phải chính xác như nhau trên kiosk gắn depth-sensor lẫn trên camera điện thoại — lớp tracking có thể đổi, lớp chấm điểm thì không.</p></div>
    `,
    },
    tech: ['Unity 3D', 'C#', 'MediaPipe', 'Nuitrack', 'Kinect', 'UGUI', 'Unity Profiler'],
  },
  {
    id: 'health',
    title: 'Healthcare Management Ecosystem',
    meta: 'Taggle Pte Ltd · Unity Mobile · Asset Bundles · REST API · 07/2024 – 07/2026',
    screenClass: 'sc-health',
    screen: healthScreen,
    tags: [{ t: { en: 'Mobile App', vi: 'Mobile App' } }, { t: 'Asset Bundles', sec: true }, { t: 'REST API', sec: true }],
    sub: { en: 'Unity Developer / Software Engineer · Taggle Pte Ltd · 07/2024 – 07/2026', vi: 'Unity Developer / Software Engineer · Taggle Pte Ltd · 07/2024 – 07/2026' },
    body: {
      en: `
      <p>A mobile application suite for home-based patient care and medical record management, with a modular architecture that delivers specialised health mini-apps on demand.</p>
      <h4>Modular content delivery</h4>
      <ul>
        <li>Dynamic Asset Bundle system pulling mini-apps from web servers, so each patient only gets the tools their condition needs</li>
        <li>Managed download, caching and lifecycle of modular assets to keep phone storage under control</li>
      </ul>
      <h4>Data &amp; visualization</h4>
      <ul>
        <li>RESTful API integration syncing patient records and medical history with the hospital backend</li>
        <li>Custom charts and progress trackers so patients and doctors can read recovery trends at a glance</li>
      </ul>
      <h4>Performance</h4>
      <ul>
        <li>Refined JSON parsing and data handling for large medical datasets</li>
        <li>Async operations and careful memory management of dynamic resources</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">2</div><div class="label">countries deployed</div></div>
        <div class="metric-box"><div class="num">✓</div><div class="label">hospital systems</div></div>
        <div class="metric-box"><div class="num">✓</div><div class="label">Asset Bundle delivery</div></div>
      </div>
    `,
      vi: `
      <p>Bộ app mobile cho chăm sóc bệnh nhân tại nhà và quản lý hồ sơ y tế, kiến trúc modular giao mini-app y tế theo nhu cầu.</p>
      <h4>Content delivery modular</h4>
      <ul>
        <li>Hệ thống Asset Bundle động kéo mini-app từ web server, mỗi bệnh nhân chỉ nhận đúng tool họ cần</li>
        <li>Quản lý download, cache và lifecycle của asset modular để kiểm soát dung lượng máy</li>
      </ul>
      <h4>Data &amp; visualization</h4>
      <ul>
        <li>Tích hợp RESTful API đồng bộ hồ sơ bệnh nhân và lịch sử khám với backend bệnh viện</li>
        <li>Chart và progress tracker riêng để bệnh nhân và bác sĩ đọc xu hướng hồi phục nhanh</li>
      </ul>
      <h4>Hiệu năng</h4>
      <ul>
        <li>Tối ưu parse JSON và xử lý dữ liệu cho dataset y tế lớn</li>
        <li>Thao tác async và quản lý memory kỹ cho resource động</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">2</div><div class="label">quốc gia triển khai</div></div>
        <div class="metric-box"><div class="num">✓</div><div class="label">hospital systems</div></div>
        <div class="metric-box"><div class="num">✓</div><div class="label">Asset Bundle delivery</div></div>
      </div>
    `,
    },
    tech: ['Unity (Mobile)', 'C#', 'Asset Bundles', 'RESTful API', 'JSON', 'Web Storage'],
  },
  {
    id: 'runnow',
    title: 'RunNow.io',
    meta: 'KBG Studio · Unity 2D/3D · WebSocket · Android / iOS · 02/2023 – 05/2024',
    screenClass: 'sc-run',
    screen: runScreen,
    tags: [{ t: { en: 'Blockchain', vi: 'Blockchain' } }, { t: { en: 'Multiplayer', vi: 'Multiplayer' }, sec: true }, { t: 'Spine', sec: true }],
    sub: { en: 'Unity Developer · KBG Studio · 02/2023 – 05/2024', vi: 'Unity Developer · KBG Studio · 02/2023 – 05/2024' },
    body: {
      en: `
      <p>Blockchain-based multiplayer games inside a larger product with marketplace, shop, mint and inventory systems, built with a 15-person team.</p>
      <h4>Gameplay &amp; networking</h4>
      <ul>
        <li>Real-time client-server synchronization over a WebSocket API</li>
        <li>Visual effects and animations with particle systems; integrated complex Spine animations with the art team</li>
      </ul>
      <h4>Mobile optimization</h4>
      <ul>
        <li>Texture compression, memory management and build size reduction for smooth publishing</li>
        <li>Resolved platform-specific technical issues ahead of store releases</li>
      </ul>
    `,
      vi: `
      <p>Game multiplayer blockchain nằm trong một sản phẩm lớn hơn gồm hệ thống marketplace, shop, mint và inventory, làm cùng team 15 người.</p>
      <h4>Gameplay &amp; networking</h4>
      <ul>
        <li>Đồng bộ client-server real-time qua WebSocket API</li>
        <li>VFX và animation bằng particle system; tích hợp Spine animation phức tạp cùng team art</li>
      </ul>
      <h4>Tối ưu mobile</h4>
      <ul>
        <li>Nén texture, quản lý memory và giảm build size để publish mượt</li>
        <li>Xử lý các vấn đề kỹ thuật riêng từng platform trước khi release lên store</li>
      </ul>
    `,
    },
    tech: ['Unity 2D/3D', 'C#', 'REST / WebSocket', 'Android SDK', 'iOS SDK', 'Spine'],
  },
  {
    id: 'nft',
    title: 'Playground NFT Games',
    meta: 'Playground., Ltd · Unity 2D · Android / WebGL · 01/2022 – 02/2023',
    screenClass: 'sc-nft',
    screen: nftScreen,
    tags: [{ t: { en: 'NFT Board Game', vi: 'NFT Board Game' } }, { t: { en: 'Multiplayer', vi: 'Multiplayer' }, sec: true }, { t: 'Android / WebGL', sec: true }],
    sub: { en: 'Unity Developer · Playground., Ltd · 01/2022 – 02/2023', vi: 'Unity Developer · Playground., Ltd · 01/2022 – 02/2023' },
    body: {
      en: `
      <p>NFT board games — Monopoly and Bingo — shipped for Android and WebGL. Released titles: Creature Hunter NFT and Bingo NFT.</p>
      <h4>What I built</h4>
      <ul>
        <li>Led a 3-person team: task breakdown, technical decisions and code review</li>
        <li>Online multiplayer over a client-server socket API: rooms are created automatically and the match starts once enough players join</li>
        <li>Player controls and game mechanics in C#; 2D assets and Spine animations integrated into the UI/UX</li>
        <li>Maintained and extended content creation; delivered final content by the testing deadline</li>
      </ul>
    `,
      vi: `
      <p>Game board NFT — Monopoly và Bingo — ship cho Android và WebGL. Đã release: Creature Hunter NFT và Bingo NFT.</p>
      <h4>Những gì đã làm</h4>
      <ul>
        <li>Lead team 3 người: chia task, ra quyết định kỹ thuật và review code</li>
        <li>Multiplayer online qua client-server socket API: room tự tạo và trận đấu bắt đầu khi đủ người</li>
        <li>Player control và gameplay mechanic bằng C#; tích hợp asset 2D và Spine animation vào UI/UX</li>
        <li>Maintain và mở rộng content creation; deliver content cuối đúng deadline test</li>
      </ul>
    `,
    },
    tech: ['Unity 2D', 'Android', 'WebGL', 'Blockchain', 'REST / WebSocket', 'Spine'],
  },
]

/* ── Project cá nhân (phần Portfolio trong CV) ─────────────────────────────── */

const PERSONAL_PROJECTS = [
  {
    id: 'vr',
    title: 'VR Shooting Range',
    meta: 'Solo · Unity 2022.3 (URP 14) · XR Interaction Toolkit / OpenXR · 08/2026 – 09/2026',
    tags: [{ t: { en: 'VR / XR', vi: 'VR / XR' } }, { t: { en: 'Zero to Demo in 3 Days', vi: 'Zero đến Demo trong 3 ngày' }, sec: true }, { t: '0 B / shot', sec: true }],
    sub: { en: 'Solo Developer · Unity 2022.3 (URP 14), XR Interaction Toolkit 2.6.5, OpenXR · 08/2026 – 09/2026', vi: 'Solo Developer · Unity 2022.3 (URP 14), XR Interaction Toolkit 2.6.5, OpenXR · 08/2026 – 09/2026' },
    link: { label: { en: 'View on GitHub', vi: 'Xem trên GitHub' }, href: 'https://github.com/Bao1106/DemoVR' },
    media: { video: 'assets/media/vr-shooting-demo.mp4', poster: 'assets/media/vr-shooting-poster.jpg', wide: true },
    body: {
      en: `
      <p>A self-directed introduction to VR, built in 3 days on the XR Device Simulator — no headset on hand. Android/Quest pipeline configured and verified across 3 builds.</p>
      <h4>VR interaction &amp; locomotion</h4>
      <ul>
        <li>Grabbable hitscan weapon on XRI/OpenXR: <code>XRGrabInteractable</code> with a tuned attach pose, fire ray along a barrel axis derived from grip → muzzle, haptic impulse routed to whichever interactor pulled the trigger</li>
        <li>Teleport locomotion fenced behind the firing line via a dedicated interaction layer, plus snap turn and a tunnelling vignette</li>
        <li>World-space HUD and a wrist-mounted panel that reveals on wrist rotation</li>
      </ul>
      <h4>System architecture</h4>
      <ul>
        <li>Decoupled MVC + static Event Bus (Observer) with a single Singleton owning round rules</li>
        <li>An <code>IShootable</code> interface keeps the weapon independent of any target class — adding feedback (audio, haptics, VFX) is one new listener, never an edit to code that already works</li>
      </ul>
      <h4>Performance optimization</h4>
      <ul>
        <li>Cut build assets 30% (32.6 → 22.7 MB; APK 45.6 → 41.0 MB) via ASTC 6x6 with resolution caps, particle-shader consolidation, and trimming unused post-processing textures</li>
        <li>0 B allocation per shot (from 860 B) by pooling shell casings and impact VFX — measured with <code>GC.GetTotalMemory</code> around the call, 200 shots per path</li>
        <li>Diagnosed 8 particle materials silently skipped by Unity's URP converter from a shader-name mismatch, which were breaking SRP Batcher compatibility</li>
      </ul>
      <h4>Editor tooling</h4>
      <ul>
        <li>Five editor commands regenerate the whole scene from the raw asset pack — URP material conversion, weapon prefab assembly with third-party script stripping, procedural range layout with static-batching flags, and pooled effect prefabs</li>
        <li>No part of the scene was assembled by hand</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">3</div><div class="label">days, zero to demo</div></div>
        <div class="metric-box"><div class="num">0 B</div><div class="label">alloc / shot</div></div>
        <div class="metric-box"><div class="num">−30%</div><div class="label">build assets</div></div>
      </div>
      <div class="hl-box"><p><strong>Key takeaway:</strong> the pattern that keeps repeating across projects — motion tracking, blockchain, now VR — is shipping in unfamiliar tech fast by keeping the architecture (interfaces, event bus, pooling) the same and only swapping the input/rendering layer underneath it.</p></div>
    `,
      vi: `
      <p>Bước vào VR tự học, làm trong 3 ngày trên XR Device Simulator — chưa có headset trong tay. Pipeline Android/Quest đã setup và verify qua 3 lần build.</p>
      <h4>VR interaction &amp; locomotion</h4>
      <ul>
        <li>Súng hitscan grabbable trên XRI/OpenXR: <code>XRGrabInteractable</code> với attach pose đã tune, fire ray theo trục nòng súng tính từ grip → muzzle, haptic impulse route về đúng interactor đang bóp cò</li>
        <li>Teleport locomotion bị chặn sau firing line bằng một interaction layer riêng, cộng snap turn và tunnelling vignette</li>
        <li>HUD world-space và panel đeo cổ tay hiện ra khi xoay cổ tay</li>
      </ul>
      <h4>Kiến trúc hệ thống</h4>
      <ul>
        <li>MVC decoupled + static Event Bus (Observer) với một Singleton duy nhất quản lý round rules</li>
        <li>Interface <code>IShootable</code> giữ khẩu súng độc lập với mọi target class — thêm feedback (audio, haptics, VFX) chỉ là một listener mới, không bao giờ phải sửa code đang chạy tốt</li>
      </ul>
      <h4>Tối ưu hiệu năng</h4>
      <ul>
        <li>Giảm 30% build asset (32.6 → 22.7 MB; APK 45.6 → 41.0 MB) bằng ASTC 6x6 kèm giới hạn resolution, gộp particle-shader, và cắt texture post-processing không dùng tới</li>
        <li>0 B allocation mỗi phát bắn (từ 860 B) bằng cách pool vỏ đạn và impact VFX — đo bằng <code>GC.GetTotalMemory</code> quanh lệnh gọi, 200 phát bắn mỗi path</li>
        <li>Phát hiện 8 particle material bị URP converter của Unity âm thầm bỏ qua do lệch tên shader, khiến chúng phá compatibility với SRP Batcher</li>
      </ul>
      <h4>Editor tooling</h4>
      <ul>
        <li>5 lệnh editor tự dựng lại toàn bộ scene từ asset pack thô — convert material URP, ráp weapon prefab kèm strip script third-party, dựng layout range bằng thuật toán với flag static-batching, và pooled effect prefab</li>
        <li>Không phần nào của scene được ráp tay</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">3</div><div class="label">ngày, zero đến demo</div></div>
        <div class="metric-box"><div class="num">0 B</div><div class="label">alloc / phát bắn</div></div>
        <div class="metric-box"><div class="num">−30%</div><div class="label">build assets</div></div>
      </div>
      <div class="hl-box"><p><strong>Điều rút ra:</strong> pattern lặp lại qua các project — motion tracking, blockchain, rồi đến VR — là ship được công nghệ lạ nhanh bằng cách giữ nguyên kiến trúc (interface, event bus, pooling) và chỉ đổi lớp input/rendering bên dưới.</p></div>
    `,
    },
    tech: ['Unity 2022.3', 'URP 14', 'C#', 'XR Interaction Toolkit', 'OpenXR', 'Android/Quest'],
  },
  {
    id: 'paw',
    title: 'Paw Voyage: Pet Sort',
    meta: 'Solo · Unity 6 (URP) · Portrait Mobile · 07/2026 – Present',
    screenClass: 'sc-paw',
    tags: [{ t: { en: 'Mobile Puzzle', vi: 'Mobile Puzzle' } }, { t: { en: '100 Levels', vi: '100 Level' }, sec: true }, { t: 'Google Play', sec: true }],
    sub: {
      en: 'Solo Developer · Unity 6 (URP) · Portrait Mobile · 07/2026 – Present · Live on Google Play',
      vi: 'Solo Developer · Unity 6 (URP) · Portrait Mobile · 07/2026 – Present · Đã phát hành trên Google Play',
    },
    link: { label: { en: 'Get it on Google Play', vi: 'Tải trên Google Play' }, href: 'https://play.google.com/store/apps/details?id=com.tdk.pawvoyage.petsort' },
    media: { video: 'assets/media/paw-voyage-demo.mp4?v=2', poster: 'assets/media/paw-voyage-poster.jpg?v=2' },
    body: {
      en: `
      <p>A sorting puzzle (Bus-Sort style) designed and built solo, from core loop to meta progression. The video is a shortened session: the Sea Chart, buying food in the shop and checking the bag, then level 67, a 3-star win and the star landing on the map. It shows the current development build, whose new art and map are not on the store yet.</p>
      <h4>Game &amp; meta</h4>
      <ul>
        <li>100 levels across 2 zones, a sea map that scrolls from level to level with stars and chest rewards, boosters, pet hunger and thirst with food and water items, a shop and bag, onboarding, UI, VFX and audio</li>
      </ul>
      <h4>Deterministic level pipeline</h4>
      <ul>
        <li>Each level is generated from its index; an offline solver searches placement seeds</li>
        <li>A simulator gates every level from 16 on at a ≥95% clear rate for a careful player, so a new level takes minutes and can never ship unsolvable or soft-locked</li>
      </ul>
      <h4>Architecture &amp; testing</h4>
      <ul>
        <li>Layered assemblies (Model / View / Controller) with a service registry</li>
        <li>540+ EditMode tests, including a headless simulation that plays all 100 levels; scripted bots record playthrough videos like the one above</li>
      </ul>
      <h4>Account &amp; cloud save</h4>
      <ul>
        <li>Google and Apple sign-in (web OAuth) with whole-save cloud sync over a REST backend, offline handling, a conflict-choice screen and account deletion</li>
        <li>Sign-in fallback for Android devices without a Custom Tabs browser</li>
      </ul>
      <h4>Simulated water</h4>
      <ul>
        <li>Waves are solved on the GPU each frame on a small grid (173×253 cells, about 730 KB) instead of drawn as effects</li>
        <li>Hulls, oars, pet hops and boosters push the water, so wakes and ripples come out of the simulation, which sleeps when the sea is calm</li>
      </ul>
      <h4>Game feel</h4>
      <ul>
        <li>Hand-tuned juice on a small easing and spring library: boat dock-and-depart timing, pet hops and idle life, stars that hop onto the map after a win, chests that burst open</li>
        <li>A jetty warning as slots run out, win and fail beats with layered audio, booster effects readable on a small screen, and haptics with a settings toggle</li>
      </ul>
      <h4>Graphics tiers</h4>
      <ul>
        <li>Mobile Low/High render tiers picked by device at boot, with post-processing on High only and a live switch in Settings</li>
      </ul>
      <h4>Release pipeline</h4>
      <ul>
        <li>Took the Android build from closed testing to a public release solo: signed builds, Play Console setup, store listing, data safety declaration, and fixes from closed-testing feedback</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">100</div><div class="label">levels</div></div>
        <div class="metric-box"><div class="num">≥95%</div><div class="label">clear-rate gate</div></div>
        <div class="metric-box"><div class="num">100/100</div><div class="label">levels simulated per change</div></div>
      </div>
    `,
      vi: `
      <p>Puzzle sắp xếp (kiểu Bus-Sort) tự thiết kế và làm một mình, từ core loop đến meta progression. Video là một phiên chơi đã rút gọn: Sea Chart, mua đồ ăn trong shop và xem túi đồ, rồi level 67, thắng 3 sao và ngôi sao đáp xuống bản đồ. Đây là bản đang phát triển, hình ảnh và bản đồ mới chưa lên store.</p>
      <h4>Game &amp; meta</h4>
      <ul>
        <li>100 level chia 2 zone, bản đồ biển cuộn từ level này sang level khác, kèm sao và chest reward, booster, pet đói và khát với đồ ăn và nước, shop và túi đồ, onboarding, UI, VFX và audio</li>
      </ul>
      <h4>Pipeline level deterministic</h4>
      <ul>
        <li>Mỗi level được sinh từ chỉ số của nó; một solver chạy offline tìm seed xếp bàn</li>
        <li>Simulator chặn mọi level từ 16 trở đi ở ngưỡng clear ≥95% với người chơi cẩn thận, nên level mới ra đời trong vài phút và không bao giờ ship được bàn unsolvable hay soft-locked</li>
      </ul>
      <h4>Kiến trúc &amp; test</h4>
      <ul>
        <li>Assembly chia lớp (Model / View / Controller) với service registry</li>
        <li>Hơn 540 test EditMode, trong đó có simulation chạy headless qua cả 100 level; bot có kịch bản quay video playthrough như video ở trên</li>
      </ul>
      <h4>Tài khoản &amp; cloud save</h4>
      <ul>
        <li>Đăng nhập Google và Apple (web OAuth), đồng bộ cả save lên cloud qua REST backend, xử lý offline, màn chọn khi xung đột và xóa tài khoản</li>
        <li>Có sign-in fallback cho máy Android không có trình duyệt hỗ trợ Custom Tabs</li>
      </ul>
      <h4>Water simulation</h4>
      <ul>
        <li>Sóng được tính trên GPU mỗi frame trên một grid nhỏ (173×253 ô, khoảng 730 KB), không phải hiệu ứng vẽ sẵn</li>
        <li>Thân thuyền, mái chèo, cú nhảy của pet và booster đẩy nước, nên vệt sóng và gợn nước tự sinh ra từ simulation; biển lặng thì simulation tạm nghỉ</li>
      </ul>
      <h4>Game feel</h4>
      <ul>
        <li>Juice chỉnh tay trên một thư viện easing và spring nhỏ: nhịp thuyền cập bến và rời bến, pet nhảy và cử động lúc idle, sao nhảy lên bản đồ sau khi thắng, rương bung mở</li>
        <li>Cầu tàu cảnh báo khi sắp hết slot, đoạn thắng và thua có audio nhiều lớp, hiệu ứng booster vẫn rõ trên màn hình nhỏ, haptics bật tắt được trong Settings</li>
      </ul>
      <h4>Graphics tiers</h4>
      <ul>
        <li>Hai render tier Mobile Low/High tự chọn theo máy lúc boot, post-processing chỉ có ở High, đổi được ngay trong Settings</li>
      </ul>
      <h4>Release pipeline</h4>
      <ul>
        <li>Một mình đưa bản Android từ closed testing lên bản phát hành công khai: signed build, setup Play Console, store listing, khai báo data safety và sửa lỗi theo feedback từ closed testing</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">100</div><div class="label">level</div></div>
        <div class="metric-box"><div class="num">≥95%</div><div class="label">ngưỡng clear</div></div>
        <div class="metric-box"><div class="num">100/100</div><div class="label">level simulate mỗi thay đổi</div></div>
      </div>
    `,
    },
    tech: ['Unity 6', 'URP', 'C#', 'Level Solver', 'Automated Playtest', 'OAuth', 'Cloud Save'],
  },
  {
    id: 'tea',
    title: 'Rain Tea Stall (Trà Mưa)',
    meta: 'Solo · Unity 6 (URP 2D) · DOTween · WebGL · 10/2026 – 12/2026',
    screen: () => '<img class="pr-thumb" src="assets/media/rain-tea-stall-title.jpg" alt="" loading="lazy" decoding="async" />',
    tags: [{ t: 'Narrative Game' }, { t: 'EN / VI', sec: true }, { t: 'WebGL · itch.io', sec: true }],
    sub: {
      en: 'Solo Developer · Unity 6 (URP 2D), C#, DOTween, WebGL · 10/2026 – 12/2026 · Live on itch.io',
      vi: 'Solo Developer · Unity 6 (URP 2D), C#, DOTween, WebGL · 10/2026 – 12/2026 · Đã phát hành trên itch.io',
    },
    link: { label: { en: 'Play on itch.io', vi: 'Chơi trên itch.io' }, href: 'https://yesodb06.itch.io/rain-tea-stall' },
    body: {
      en: `
      <img class="modal-video wide" src="assets/media/rain-tea-stall-pour.jpg" width="1280" height="720" alt="Pouring a glass of tea at the stall on a rainy night" />
      <p>Designed and built solo: a cozy tea-brewing story set over one rainy night in Saigon. Players read clues in the dialogue, brew one of 792 possible recipes, and the tea and the reply they pick change how each guest's story ends. Fully playable in English and Vietnamese.</p>
      <h4>Data-driven dialogue</h4>
      <ul>
        <li>660+ bilingual rows in CSV, chosen by a seeded selector that matches conditions: recipe, tea score, reply and earlier guests</li>
        <li>The selector prefers the most specific line and avoids lines seen in earlier plays</li>
      </ul>
      <h4>Architecture &amp; testing</h4>
      <ul>
        <li>MVC with all game rules in a separate C# assembly with no scene or UI code, and an event-driven state machine</li>
        <li>420+ EditMode tests, including scoring checks over every recipe, plus a data validator that catches broken dialogue conditions and missing art</li>
      </ul>
      <h4>Design decisions</h4>
      <ul>
        <li><strong>Conditions instead of a branching tree:</strong> with 792 possible cups, each line states when it fits and a general line covers the rest, so a special case is just one more CSV row.</li>
        <li><strong>Events instead of coroutines:</strong> timed steps go through a single method, so tests can play a whole visit instantly, without waiting.</li>
        <li><strong>CSV instead of one ScriptableObject per line:</strong> both languages sit side by side and a script can check them without opening Unity. The cost is no type safety, so I wrote a validator.</li>
      </ul>
      <h4>WebGL release</h4>
      <ul>
        <li>Autosave in the browser after each guest, and audio unlocked on the first click</li>
        <li>A fixed 16:9 canvas in any window and a rotate prompt on phones</li>
      </ul>
      <h4>Art &amp; music</h4>
      <ul>
        <li>Pictures made with Gemini, music made with Suno</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">792</div><div class="label">possible recipes</div></div>
        <div class="metric-box"><div class="num">660+</div><div class="label">bilingual dialogue rows</div></div>
        <div class="metric-box"><div class="num">420+</div><div class="label">EditMode tests</div></div>
      </div>
    `,
      vi: `
      <img class="modal-video wide" src="assets/media/rain-tea-stall-pour.jpg" width="1280" height="720" alt="Rót trà ở quán trong đêm mưa" />
      <p>Tự thiết kế và làm một mình: một câu chuyện pha trà ấm áp trong một đêm mưa Sài Gòn. Người chơi đọc gợi ý trong lời thoại, pha một trong 792 công thức, rồi ly trà và câu trả lời mình chọn sẽ thay đổi cái kết của từng vị khách. Chơi trọn vẹn bằng cả tiếng Anh và tiếng Việt.</p>
      <h4>Dialogue data-driven</h4>
      <ul>
        <li>660+ dòng thoại song ngữ trong CSV, được chọn bằng một selector có seed, khớp theo điều kiện: công thức, điểm trà, câu trả lời và các khách trước đó</li>
        <li>Selector ưu tiên câu khớp cụ thể nhất và tránh những câu đã gặp ở lần chơi trước</li>
      </ul>
      <h4>Kiến trúc &amp; test</h4>
      <ul>
        <li>MVC với toàn bộ luật chơi nằm trong một assembly C# riêng, không dính code scene hay UI, cùng state machine event-driven</li>
        <li>420+ EditMode test, gồm cả kiểm tra điểm trên mọi công thức, kèm data validator bắt điều kiện thoại bị hỏng và art bị thiếu</li>
      </ul>
      <h4>Lý do chọn thiết kế</h4>
      <ul>
        <li><strong>Điều kiện thay vì cây thoại rẽ nhánh:</strong> có tới 792 ly trà khác nhau, nên mỗi câu thoại tự ghi điều kiện xuất hiện, trường hợp nào không có câu riêng thì dùng câu chung. Muốn thêm một trường hợp đặc biệt chỉ cần thêm một dòng CSV.</li>
        <li><strong>Event thay vì coroutine:</strong> mọi bước có hẹn giờ đều đi qua một hàm duy nhất, nên test chạy hết một lượt khách ngay lập tức, không phải chờ.</li>
        <li><strong>CSV thay vì mỗi câu một ScriptableObject:</strong> hai ngôn ngữ nằm cạnh nhau và script kiểm tra được mà không cần mở Unity. Đổi lại, CSV không có type safety, nên mình viết thêm một validator.</li>
      </ul>
      <h4>Release WebGL</h4>
      <ul>
        <li>Autosave trong trình duyệt sau mỗi khách, audio được mở khoá ở lần click đầu tiên</li>
        <li>Canvas cố định 16:9 trong mọi kích thước cửa sổ và lời nhắc xoay máy trên điện thoại</li>
      </ul>
      <h4>Hình &amp; nhạc</h4>
      <ul>
        <li>Hình làm bằng Gemini, nhạc làm bằng Suno</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">792</div><div class="label">công thức</div></div>
        <div class="metric-box"><div class="num">660+</div><div class="label">dòng thoại song ngữ</div></div>
        <div class="metric-box"><div class="num">420+</div><div class="label">EditMode test</div></div>
      </div>
    `,
    },
    tech: ['Unity 6', 'URP 2D', 'C#', 'DOTween', 'WebGL', 'MVC', 'EditMode Tests'],
  },
  {
    id: 'tower',
    title: 'Tower Defense (3D Sci-Fi)',
    meta: 'Solo · Unity 2022 (URP) · DOTween · 05/2026 – Present',
    tags: [{ t: { en: '3D Sci-Fi', vi: '3D Sci-Fi' } }, { t: 'Morale System', sec: true }, { t: 'MVC + Event Bus', sec: true }],
    sub: { en: 'Solo Developer · Unity 2022 (URP) · DOTween · 05/2026 – Present', vi: 'Solo Developer · Unity 2022 (URP) · DOTween · 05/2026 – Present' },
    link: { label: { en: 'View on GitHub', vi: 'Xem trên GitHub' }, href: 'https://github.com/Bao1106/TowerDefense/tree/develop' },
    media: { video: 'assets/media/tower-defense-demo.mp4', poster: 'assets/media/tower-defense-poster.jpg', wide: true },
    body: {
      en: `
      <p>A 3D sci-fi lane defense in the style of Arknights, built around a morale system, with decoupled architecture, procedural maze generation and measured performance work.</p>
      <h4>Morale system (core mechanic)</h4>
      <ul>
        <li><strong>Inspired by Darkest Dungeon's stress:</strong> enemies that leak past a blocker add stress to the operators covering that lane; at 100 an operator breaks and stops fighting</li>
        <li><strong>Rescue:</strong> tap a broken operator and the calmest neighbour who can pay spends skill points to bring them back; ranged operators can be rescued from two cells away</li>
        <li><strong>Consequences:</strong> each operator death costs 3 lives; Horde packs, Heralds and the boss amplify leaks</li>
        <li><strong>Readable at a glance:</strong> morale badges over 3D models and on deploy cards, a BROKEN pop with sound, a rescue arc and a one-time tutorial hint</li>
        <li><strong>Tuned by playtest:</strong> an in-editor pressure probe reports leaks, stress, breaks and lives per wave; the load model was calibrated against bot runs, then human playtests on Hard went from 0/5 wins to 3/3 after the stress-clock and rescue rework</li>
      </ul>
      <h4>System architecture</h4>
      <ul>
        <li><strong>MVC + static Event Bus</strong> for cross-system communication</li>
        <li><strong>Strategy:</strong> operator behaviours and gate assignment across 4 modes</li>
        <li><strong>Flyweight:</strong> shared unit configs via ScriptableObject</li>
        <li><strong>Object Pool:</strong> entities, VFX and SFX reused instead of instantiated</li>
        <li><strong>State Machine:</strong> Arknights-style 2-phase deploy — drag-to-place, then direction select</li>
      </ul>
      <h4>Graphics &amp; rendering (URP)</h4>
      <ul>
        <li>Toon shading and outlines with Toon Shaders Pro (Asset Store); an editor converter gives every model a toon twin of its material without editing the art packs</li>
        <li>A custom always-on-top shader so HP bars and morale badges draw over 3D models</li>
      </ul>
      <h4>Algorithms &amp; procedural generation</h4>
      <ul>
        <li>Procedural maze generation with an iterative Recursive Backtracker</li>
        <li>A* pathfinding with Manhattan heuristic</li>
        <li>Multi-gate system with section-based placement, cross-gate path isolation and 6 configurable map layouts</li>
      </ul>
      <h4>Performance optimization</h4>
      <ul>
        <li>Build size 255 → 102 MB via shader variant stripping and ASTC 6x6 compression</li>
        <li>Draw calls 2792 → 887 batches with Static Batching</li>
        <li>Pooling plus an async wave loop (async/await + CancellationToken + PauseAwareDelay) keep allocation out of the frame loop</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">−60%</div><div class="label">build size</div></div>
        <div class="metric-box"><div class="num">−68%</div><div class="label">draw calls</div></div>
        <div class="metric-box"><div class="num">6</div><div class="label">map layouts</div></div>
      </div>
    `,
      vi: `
      <p>Tower defense 3D sci-fi theo lối Arknights, xoay quanh hệ thống morale, với kiến trúc decoupled, sinh maze procedural và tối ưu hiệu năng có đo đạc.</p>
      <h4>Hệ thống morale (cơ chế lõi)</h4>
      <ul>
        <li><strong>Lấy cảm hứng từ stress của Darkest Dungeon:</strong> địch lọt qua lính chặn sẽ cộng stress cho các operator đang giữ lane đó; chạm 100 thì operator suy sụp và ngừng chiến đấu</li>
        <li><strong>Rescue:</strong> bấm vào operator đang suy sụp, đồng đội đứng kề bình tĩnh nhất và đủ skill point sẽ bỏ điểm ra cứu; operator đánh xa được cứu từ cách 2 ô</li>
        <li><strong>Hệ quả:</strong> mỗi operator chết mất 3 mạng; bầy Horde, Herald và boss khuếch đại lượt lọt</li>
        <li><strong>Nhìn là hiểu:</strong> huy hiệu morale trên model 3D và trên thẻ deploy, hiệu ứng BROKEN có âm thanh, đường cong cứu viện và hint tutorial một lần</li>
        <li><strong>Cân bằng bằng playtest:</strong> pressure probe trong Editor báo lượt lọt, stress, số lần suy sụp và mạng theo từng wave; load model được hiệu chỉnh bằng bot, rồi playtest người ở Hard đi từ thắng 0/5 lên 3/3 sau khi làm lại đồng hồ stress và Rescue</li>
      </ul>
      <h4>Kiến trúc hệ thống</h4>
      <ul>
        <li><strong>MVC + static Event Bus</strong> cho giao tiếp giữa các hệ thống</li>
        <li><strong>Strategy:</strong> hành vi operator và gán gate trên 4 mode</li>
        <li><strong>Flyweight:</strong> config unit dùng chung qua ScriptableObject</li>
        <li><strong>Object Pool:</strong> entity, VFX và SFX tái dùng thay vì instantiate mới</li>
        <li><strong>State Machine:</strong> deploy 2 pha kiểu Arknights — drag-to-place rồi chọn hướng</li>
      </ul>
      <h4>Graphics &amp; rendering (URP)</h4>
      <ul>
        <li>Toon shading và outline bằng Toon Shaders Pro (Asset Store); converter trong Editor tạo bản toon cho material của mọi model mà không sửa asset pack gốc</li>
        <li>Shader always-on-top tự viết để HP bar và huy hiệu morale luôn vẽ đè lên model 3D</li>
      </ul>
      <h4>Thuật toán &amp; procedural generation</h4>
      <ul>
        <li>Sinh maze procedural bằng Recursive Backtracker lặp</li>
        <li>Pathfinding A* với heuristic Manhattan</li>
        <li>Hệ thống multi-gate với đặt vị trí theo section, cô lập path giữa các gate và 6 layout map cấu hình được</li>
      </ul>
      <h4>Tối ưu hiệu năng</h4>
      <ul>
        <li>Build size 255 → 102 MB nhờ strip shader variant và nén ASTC 6x6</li>
        <li>Draw call 2792 → 887 batch nhờ Static Batching</li>
        <li>Pooling cộng async wave loop (async/await + CancellationToken + PauseAwareDelay) giữ allocation ngoài frame loop</li>
      </ul>
      <div class="metric-row">
        <div class="metric-box"><div class="num">−60%</div><div class="label">build size</div></div>
        <div class="metric-box"><div class="num">−68%</div><div class="label">draw calls</div></div>
        <div class="metric-box"><div class="num">6</div><div class="label">layout map</div></div>
      </div>
    `,
    },
    tech: ['Unity 2022', 'URP', 'C#', 'DOTween', 'Shader Graph', 'A*', 'Object Pooling'],
  },
  {
    id: 'pose',
    title: 'Motion Tracking & Pose Estimation',
    meta: 'Demo · MediaPipe · Real-time skeletal analysis',
    tags: [{ t: 'MediaPipe' }, { t: { en: 'Balance', vi: 'Balance' }, sec: true }, { t: { en: 'Reach', vi: 'Reach' }, sec: true }],
    sub: { en: 'Personal demo · MediaPipe · Unity', vi: 'Demo cá nhân · MediaPipe · Unity' },
    media: { video: 'assets/media/motion-tracking-demo.mp4', poster: 'assets/media/motion-tracking-poster.jpg', wide: true },
    body: {
      en: `
      <p>A demo of real-time skeletal analysis, built while working on rehabilitation games — the exercise scoring runs entirely on an RGB camera feed. Clip below: a Hip Abduction exercise, live skeleton overlay bottom-right tracking form in real time.</p>
      <h4>Demos</h4>
      <ul>
        <li>Mediapipe Pose Tracking — <strong>Balance</strong>: holding a stable posture, warning on drift and on leaning against support</li>
        <li>Mediapipe Pose Tracking — <strong>Reach</strong>: reach distance and range of motion scored per repetition</li>
      </ul>
    `,
      vi: `
      <p>Demo skeletal analysis real-time, làm trong lúc phát triển game rehabilitation — chấm điểm bài tập chạy hoàn toàn trên camera RGB. Clip dưới: bài tập Hip Abduction, overlay khung xương góc dưới phải tracking form theo thời gian thực.</p>
      <h4>Demo</h4>
      <ul>
        <li>Mediapipe Pose Tracking — <strong>Balance</strong>: giữ tư thế ổn định, cảnh báo khi lệch hoặc tựa vào vật hỗ trợ</li>
        <li>Mediapipe Pose Tracking — <strong>Reach</strong>: chấm điểm khoảng với tay và range of motion theo từng lần lặp</li>
      </ul>
    `,
    },
    tech: ['MediaPipe', 'Unity', 'C#', 'Pose Estimation'],
  },
]

/* ─────────────────────────────────────────────────────────────────────────────
   i18n: chữ khung (không nằm trong data ở trên) + trạng thái ngôn ngữ hiện tại
   ───────────────────────────────────────────────────────────────────────────── */

const I18N = {
  heroBadge: { en: 'Available for opportunities', vi: 'Đang mở cho cơ hội mới' },
  heroRole: { en: 'Mobile Game Developer (Unity) · 4+ Years', vi: 'Mobile Game Developer (Unity) · 4+ năm' },
  heroTagline: {
    en: 'Shipping mobile games with Unity, from core loop to store release. Most projects below have a gameplay video.',
    vi: 'Làm game mobile bằng Unity, từ core loop đến lúc lên store. Hầu hết project bên dưới đều có video gameplay.',
  },
  versionSwitch: { en: '🎮 View the 3D build (Unity WebGL) →', vi: '🎮 Xem bản 3D (Unity WebGL) →' },
  showcaseLink: { en: '🎬 Personal showcase video (6:52) →', vi: '🎬 Video giới thiệu 2 game cá nhân (6:52) →' },
  secAbout: { en: 'About', vi: 'Giới thiệu' },
  secExperience: { en: 'Experience', vi: 'Kinh nghiệm' },
  secSkills: { en: 'Skills', vi: 'Kỹ năng' },
  secVideos: { en: 'Gameplay Videos', vi: 'Video gameplay' },
  secMore: { en: 'More Projects', vi: 'Dự án khác' },
  aboutWhatTitle: { en: 'What I do', vi: 'Tôi làm gì' },
  aboutWhatBody: {
    en: 'Unity game developer with 4+ years shipping mobile games and 5+ years of professional C#. Builds and releases for Android (Google Play) and iOS (TestFlight), as well as WebGL, PC and kiosk. Solo-built and released a Bus-Sort puzzle on Google Play: 100 levels, an offline level solver and bake pipeline that keeps every level solvable, bot playtesting, and Google/Apple sign-in with cloud save. Built online multiplayer with automatic rooms and matchmaking for NFT board games. Picks up new technology fast: skeletal tracking for clinical rehab games, blockchain game systems, VR.',
    vi: 'Unity game developer với 4+ năm ship game mobile và 5+ năm làm C# chuyên nghiệp. Build và release cho Android (Google Play) và iOS (TestFlight), cùng WebGL, PC và kiosk. Tự làm một mình và phát hành một game puzzle Bus-Sort trên Google Play: 100 level, solver và pipeline bake level chạy offline đảm bảo level nào cũng giải được, bot tự playtest, đăng nhập Google/Apple kèm cloud save. Làm multiplayer online với room tự tạo và ghép trận cho board game NFT. Nắm công nghệ mới nhanh: skeletal tracking cho game phục hồi chức năng, hệ thống game blockchain, VR.',
  },
  aboutCoreTitle: { en: 'Core strengths', vi: 'Thế mạnh' },
  aboutCoreList: [
    { en: 'End-to-end mobile game development (core loop → meta → store)', vi: 'Phát triển game mobile end-to-end (core loop → meta → store)' },
    { en: 'Level tooling: solver, bake pipeline, automated playtest', vi: 'Tooling level: solver, pipeline bake, playtest tự động' },
    { en: 'Clean architecture: SOLID, patterns, layered assemblies', vi: 'Kiến trúc sạch: SOLID, design pattern, assembly chia lớp' },
    { en: 'Performance: draw calls, memory, GC alloc', vi: 'Hiệu năng: draw calls, memory, GC alloc' },
    { en: 'Online multiplayer, REST, OAuth sign-in, cloud save', vi: 'Multiplayer online, REST, đăng nhập OAuth, cloud save' },
    { en: 'Real-time skeletal tracking &amp; VR interaction', vi: 'Skeletal tracking real-time &amp; tương tác VR' },
  ],
  aboutEduTitle: { en: 'Education', vi: 'Học vấn' },
  aboutEduMajor: { en: 'Communications and Computer Networks', vi: 'Truyền thông và Mạng máy tính' },
  aboutEduSchool: { en: 'Bachelor\'s Degree · University of Information Technology — HCM', vi: 'Cử nhân · Đại học Công nghệ Thông tin (UIT) — TP.HCM' },
  aboutLangTitle: { en: 'Languages &amp; ways of working', vi: 'Ngôn ngữ &amp; cách làm việc' },
  aboutLangList: [
    { en: 'Fluent English for day-to-day team collaboration', vi: 'Tiếng Anh thành thạo, giao tiếp hằng ngày với team quốc tế' },
    { en: 'Design log: every gameplay/balance call written down with its reasoning', vi: 'Design log: mọi quyết định gameplay/balance đều ghi lại kèm lý do' },
    { en: 'Comfortable owning a feature from spec to store build', vi: 'Thoải mái own một feature từ spec đến bản build lên store' },
  ],
  ctaTitle: { en: "Let's build something together", vi: 'Cùng làm điều gì đó hay ho' },
  ctaBody: {
    en: "Interested in collaborating or have a project in mind? I'm open to new opportunities.",
    vi: 'Quan tâm hợp tác hay có sẵn ý tưởng dự án? Mình luôn sẵn sàng đón nhận cơ hội mới.',
  },
  ctaButton: { en: 'Get in touch', vi: 'Liên hệ ngay' },
  modalClose: { en: 'Close', vi: 'Đóng' },
  modalPlaceholder: { en: 'Project', vi: 'Dự án' },
  tlDetails: { en: 'Details', vi: 'Chi tiết' },
  cardViewDetails: { en: 'View details of', vi: 'Xem chi tiết' },
  watchDemo: { en: '▶ Watch gameplay demo', vi: '▶ Xem video gameplay' },
  askAbout: { en: 'Ask me about this project', vi: 'Liên hệ hỏi về dự án này' },
  demoOnRequest: { en: 'Demo on request', vi: 'Demo theo yêu cầu' },
  demoOnRequestTitle: { en: 'Get in touch to see a demo', vi: 'Liên hệ để xem demo' },
  videoFallback: { en: "Your browser can't play this video — ", vi: 'Trình duyệt không phát được video — ' },
  videoDownload: { en: 'download it', vi: 'tải xuống' },
  refsPrefix: { en: 'References available upon request — ', vi: 'Thông tin người tham chiếu có khi cần — ' },
  langToggleLabel: { en: 'Switch to Vietnamese', vi: 'Chuyển sang tiếng Anh' },
  themeToggleToLight: { en: 'Switch to light mode', vi: 'Chuyển sang light mode' },
  themeToggleToDark: { en: 'Switch to dark mode', vi: 'Chuyển sang dark mode' },
}

const LANG_KEY = 'lang'
const THEME_KEY = 'theme'
let LANG = 'en'

// v có thể là chuỗi thường (jargon/tên riêng, dùng chung 2 ngôn ngữ) hoặc { en, vi }.
// Truyền thẳng vào mọi nơi hiện chữ thay vì đọc field gốc trực tiếp.
const t = (v) => {
  if (v == null) return ''
  if (typeof v === 'object' && ('en' in v || 'vi' in v)) return v[LANG] ?? v.en ?? v.vi ?? ''
  return v
}

/* ─────────────────────────────────────────────────────────────────────────────
   Render
   ───────────────────────────────────────────────────────────────────────────── */

const el = (id) => document.getElementById(id)
const svg = (paths, size = 15) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}">${paths}</svg>`

// meta luôn kết thúc bằng một khoảng ngày ("07/2024 – 07/2026" / "07/2026 – Present").
// Tách nó ra khỏi phần chữ để đặt riêng một hàng — nhét chung dòng thì hay bị bẻ giữa cụm ngày.
const DATE_RE = /\s·\s(\d{2}\/\d{4}\s[–-]\s(?:\d{2}\/\d{4}|Present))$/
const metaHtml = (meta) => {
  const m = meta.match(DATE_RE)
  if (!m) return `<div class="pr-meta">${meta}</div>`
  return `<div class="pr-meta">
    <span class="pr-meta-info">${meta.slice(0, m.index)}</span>
    <span class="pr-meta-date">${m[1]}</span>
  </div>`
}

function renderStats() {
  el('stats').innerHTML = STATS.map(
    (s) => `<div class="stat"><div class="stat-num" data-target="${s.num}" data-prefix="${s.prefix || ''}" data-suffix="${s.suffix || ''}">${s.prefix || ''}${s.num}${s.suffix || ''}</div><div class="stat-label">${t(s.label)}</div></div>`
  ).join('')
}

function renderContact() {
  el('contact').innerHTML = [
    { href: `mailto:${PROFILE.email}`, label: 'Email', title: PROFILE.email, icon: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>' },
    { href: `tel:${PROFILE.phoneRaw}`, label: PROFILE.phone, icon: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>' },
    { href: PROFILE.github, label: 'GitHub', ext: true, icon: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>' },
    { href: PROFILE.linkedin, label: 'LinkedIn', ext: true, icon: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>' },
  ]
    .map((c) => `<a class="contact-chip" href="${c.href}"${c.title ? ` title="${c.title}"` : ''}${c.ext ? ' target="_blank" rel="noreferrer"' : ''}>${svg(c.icon)}${c.label}</a>`)
    .join('')
}

function renderRefs() {
  el('refs').textContent = t(I18N.refsPrefix) + PROFILE.references.map((r) => `${r.name} (${r.role})`).join(' · ')
}

// aboutCoreList/aboutLangList là MẢNG {en,vi} nên không đi qua applyStaticI18n()
// (hàm đó chỉ xử lý 1 chuỗi cho 1 node) — render riêng ra <li> ở đây.
function renderAboutLists() {
  el('aboutCoreList').innerHTML = I18N.aboutCoreList.map((item) => `<li>${t(item)}</li>`).join('')
  el('aboutLangList').innerHTML = I18N.aboutLangList.map((item) => `<li>${t(item)}</li>`).join('')
}

function renderTimeline() {
  el('timeline').innerHTML = EXPERIENCE.map(
    (e) => `
    <div class="tl-item">
      <div class="tl-node"></div>
      <button class="tl-card" type="button" aria-expanded="false">
        <div class="tl-head">
          <div>
            <div class="tl-role">${e.role}</div>
            <div class="tl-comp">${e.company}</div>
          </div>
          <div class="tl-date">${e.date}</div>
        </div>
        <div class="tl-toggle"><span>${t(I18N.tlDetails)}</span>${svg('<polyline points="6 9 12 15 18 9"/>', 12)}</div>
        <div class="tl-desc"><ul>${e.points.map((p) => `<li>${t(p)}</li>`).join('')}</ul></div>
      </button>
    </div>`
  ).join('')
}

// Toggle mở/đóng dùng event delegation trên #timeline (node cha không đổi khi
// renderTimeline() chạy lại) nên chỉ cần gắn một lần, không phải gắn lại mỗi lần đổi ngôn ngữ.
el('timeline').addEventListener('click', (ev) => {
  const card = ev.target.closest('.tl-card')
  if (!card) return
  const open = card.classList.toggle('expanded')
  card.setAttribute('aria-expanded', String(open))
})

function renderSkills() {
  el('skills').innerHTML = SKILLS.map(
    (s) => `
    <div class="sk-item">
      <div class="sk-head">
        <span class="sk-name">${svg(s.icon, 16)}${t(s.name)}</span>
      </div>
      <div class="sk-tags">${s.tags.map((tag) => `<span class="sk-tag">${tag}</span>`).join('')}</div>
    </div>`
  ).join('')
}

// Project cards
const ALL_PROJECTS = [...WORK_PROJECTS, ...PERSONAL_PROJECTS]

// Portfolio chủ yếu để xem gameplay: project có video lên đầu, theo thứ tự này
const VIDEO_ORDER = ['paw', 'tower', 'vr', 'rehab', 'pose']

// Có video thì thẻ hiện khung hình thật (poster) thay cho hình vẽ CSS
const screenHtml = (p) =>
  p.media
    ? `<img class="pr-thumb${p.media.wide ? '' : ' tall'}" src="${p.media.poster}" alt="" loading="lazy" decoding="async" />`
    : p.screen()

const cardHtml = (p) => `
  <button class="pr-card" type="button" data-project="${p.id}" aria-label="${t(I18N.cardViewDetails)} ${p.title}">
    <div class="pr-inner">
      <div class="pr-screen ${p.screenClass || ''}">
        ${screenHtml(p)}
        <div class="pr-overlay"><div class="pr-play">${svg('<path d="M8 5v14l11-7z"/>', 20).replace('fill="none"', 'fill="white"')}</div></div>
      </div>
      <div class="pr-info">
        <h3>${p.title}</h3>
        ${metaHtml(p.meta)}
        <div class="pr-tags">${p.tags.map((tag) => `<span class="pr-tag${tag.sec ? ' sec' : ''}">${t(tag.t)}</span>`).join('')}</div>
      </div>
    </div>
  </button>`

function renderProjectCards() {
  el('videoProjects').innerHTML = VIDEO_ORDER.map((id) => ALL_PROJECTS.find((p) => p.id === id)).map(cardHtml).join('')
  el('moreProjects').innerHTML = ALL_PROJECTS.filter((p) => !p.media).map(cardHtml).join('')
}

/* ── Hiệu ứng nghiêng thẻ theo chuột ──────────────────────────────────────── */
// Listener trực tiếp trên từng .pr-card (không delegation) nên phải gắn lại
// mỗi lần renderProjectCards() thay mới các node này.
function wireCardTilt() {
  document.querySelectorAll('.pr-card').forEach((card) => {
    const inner = card.querySelector('.pr-inner')
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect()
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -12
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 12
      inner.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`
    })
    card.addEventListener('mouseleave', () => { inner.style.transform = '' })
  })
}

/* ── Modal ────────────────────────────────────────────────────────────────── */

const overlay = el('modalOv')
let lastFocus = null

function openModal(id, { skipPush = false } = {}) {
  const p = ALL_PROJECTS.find((x) => x.id === id)
  if (!p) return
  if (!skipPush) pushProjectRoute(id)
  lastFocus = document.activeElement
  el('mTitle').textContent = p.title
  el('mSub').textContent = t(p.sub)
  // preload="none": video chỉ tải khi mở modal của nó (cuối hàm tự play), không tải lúc vào trang
  const video = p.media
    ? `<video class="modal-video${p.media.wide ? ' wide' : ''}" controls playsinline preload="none" poster="${p.media.poster}">
         <source src="${p.media.video}" type="video/mp4" />
         ${t(I18N.videoFallback)}<a href="${p.media.video}">${t(I18N.videoDownload)}</a>.
       </video>`
    : ''

  el('mBody').innerHTML = video + t(p.body) + `<h4>Tech stack</h4><div class="sk-tags">${p.tech.map((tag) => `<span class="sk-tag">${tag}</span>`).join('')}</div>`

  // Không có link repo thì hiện lý do cụ thể (linkNote) thay vì im lặng bỏ qua —
  // "Demo on request" chỉ còn là phao cuối khi không có cả media, link lẫn lời giải thích nào.
  el('mFoot').innerHTML =
    (p.media ? `<button class="btn" data-play-demo type="button">${t(I18N.watchDemo)}</button>` : '') +
    (p.link
      ? `<a class="btn" href="${p.link.href}" target="_blank" rel="noreferrer">${t(p.link.label)}</a>`
      : p.linkNote
        ? `<span class="btn" aria-disabled="true">${t(p.linkNote)}</span>`
        : !p.media
          ? `<span class="btn" aria-disabled="true" title="${t(I18N.demoOnRequestTitle)}">${t(I18N.demoOnRequest)}</span>`
          : '') +
    `<a href="mailto:${PROFILE.email}?subject=${encodeURIComponent(p.title)}" class="btn pri">${t(I18N.askAbout)}</a>`
  overlay.classList.add('active')
  // #mBody là node dùng lại giữa các lần mở, giữ vị trí cuộn của project trước — đưa về đầu
  // (sau khi overlay đã hiện, lúc display:none thì set scrollTop không ăn) để thấy video
  el('mBody').scrollTop = 0
  document.body.style.overflow = 'hidden'
  el('mClose').focus()

  // Mở thẻ là phát video luôn. Bấm thẻ là user gesture nên phát có tiếng được; vào thẳng
  // bằng link #/p/... (không có gesture) thì trình duyệt chặn, lùi về phát không tiếng.
  const v = el('mBody').querySelector('video')
  v?.play().catch(() => {
    v.muted = true
    v.play().catch(() => {})
  })
}

function closeModal({ skipPush = false } = {}) {
  overlay.querySelector('video')?.pause() // đóng modal thì tắt tiếng luôn
  overlay.classList.remove('active')
  document.body.style.overflow = ''
  lastFocus?.focus()
  if (!skipPush) clearProjectRoute()
}

/* ── Hash routing: mỗi project một URL riêng, gửi thẳng được, Back đóng modal ── */

function pushProjectRoute(id) {
  history.pushState(null, '', '#/p/' + id)
}

function clearProjectRoute() {
  history.pushState(null, '', location.pathname + location.search)
}

function syncFromUrl() {
  const m = location.hash.match(/^#\/p\/([\w-]+)$/)
  if (m && ALL_PROJECTS.some((p) => p.id === m[1])) {
    openModal(m[1], { skipPush: true })
  } else {
    closeModal({ skipPush: true })
  }
}

window.addEventListener('popstate', syncFromUrl)

// Nút trong footer: cuộn tới video rồi phát
el('mFoot').addEventListener('click', (ev) => {
  if (!ev.target.closest('[data-play-demo]')) return
  const v = el('mBody').querySelector('video')
  if (!v) return
  v.scrollIntoView({ behavior: 'smooth', block: 'center' })
  v.play()
})

document.addEventListener('click', (ev) => {
  const card = ev.target.closest('[data-project]')
  if (card) openModal(card.dataset.project)
})
overlay.addEventListener('click', (ev) => { if (ev.target === overlay) closeModal() })
el('mClose').addEventListener('click', closeModal)
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && overlay.classList.contains('active')) closeModal() })

/* ── Áp chữ khung tĩnh (data-i18n trong index.html) ───────────────────────── */

function applyStaticI18n() {
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n
    if (I18N[key] !== undefined) node.innerHTML = t(I18N[key])
  })
  document.querySelectorAll('[data-i18n-attr]').forEach((node) => {
    // format: "attr:key" — vd data-i18n-attr="aria-label:modalClose"
    node.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':')
      if (I18N[key] !== undefined) node.setAttribute(attr, t(I18N[key]))
    })
  })
  el('mTitle').textContent = t(I18N.modalPlaceholder)

  // steps() của hiệu ứng gõ chữ phải khớp độ dài chuỗi hiện tại, nếu không
  // chữ tiếng Việt (dài/ngắn khác tiếng Anh) sẽ gõ hụt hoặc thừa khoảng trắng.
  const tw = document.querySelector('.typewriter')
  if (tw) tw.style.setProperty('--tw-steps', tw.textContent.length)
}

/* ── Theme: dark (mặc định) / light, nhớ lựa chọn qua localStorage ─────────── */

function safeStorage(fn, fallback) {
  try { return fn() } catch { return fallback }
}

function applyTheme(theme) {
  if (theme === 'light') document.documentElement.setAttribute('data-theme', 'light')
  else document.documentElement.removeAttribute('data-theme')
  const btn = el('themeToggle')
  if (!btn) return
  btn.textContent = theme === 'light' ? '☀️' : '🌙'
  // Nhãn mô tả HÀNH ĐỘNG nút sẽ làm (đổi sang theme kia), không phải theme hiện tại
  btn.setAttribute('aria-label', t(theme === 'light' ? I18N.themeToggleToDark : I18N.themeToggleToLight))
  btn.setAttribute('aria-pressed', String(theme === 'light'))
}

function initTheme() {
  const saved = safeStorage(() => localStorage.getItem(THEME_KEY), null)
  applyTheme(saved === 'light' ? 'light' : 'dark')
  el('themeToggle')?.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light'
    safeStorage(() => localStorage.setItem(THEME_KEY, next))
    applyTheme(next)
  })
}

/* ── Ngôn ngữ: EN (mặc định) / VI, đổi thì render lại toàn bộ nội dung động ── */

function renderAll() {
  renderStats()
  renderContact()
  renderRefs()
  renderTimeline()
  renderSkills()
  renderProjectCards()
  wireCardTilt()
  applyStaticI18n()
  renderAboutLists()
}

function applyLang(lang) {
  LANG = lang === 'vi' ? 'vi' : 'en'
  document.documentElement.lang = LANG
  const wasRevealed = !!document.querySelector('.reveal.visible')
  renderAll()
  // Nếu section đã hiện ra rồi (người dùng đang cuộn giữa trang) thì áp lại
  // trạng thái "đã hiện" ngay, không để nó reset về ẩn rồi phải cuộn lại mới thấy.
  if (wasRevealed) reveals.forEach(activate)
  const btn = el('langToggle')
  if (btn) {
    btn.textContent = LANG === 'vi' ? 'EN' : 'VI'
    btn.setAttribute('aria-label', t(I18N.langToggleLabel))
  }
}

function initLang() {
  const saved = safeStorage(() => localStorage.getItem(LANG_KEY), null)
  applyLang(saved === 'vi' ? 'vi' : 'en')
  el('langToggle')?.addEventListener('click', () => {
    const next = LANG === 'vi' ? 'en' : 'vi'
    safeStorage(() => localStorage.setItem(LANG_KEY, next))
    applyLang(next)
  })
}

/* ── Scroll reveal + đếm số + thanh skill ─────────────────────────────────── */

const countUp = (node) => {
  const target = +node.dataset.target
  const prefix = node.dataset.prefix || ''
  const suffix = node.dataset.suffix || ''
  const t0 = performance.now()
  const tick = (now) => {
    const p = Math.min((now - t0) / 900, 1)
    node.textContent = prefix + Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix // ease-out
    if (p < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

const activate = (node) => {
  node.classList.add('visible')
  node.querySelectorAll('.stat-num').forEach(countUp)
}

const reveals = [...document.querySelectorAll('.reveal')]
reveals.forEach((n) => n.classList.add('armed'))

const io = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return
    activate(entry.target)
    obs.unobserve(entry.target) // chỉ chạy 1 lần, cuộn lên cuộn xuống không nhảy lại
  })
}, { threshold: 0.12 })

reveals.forEach((n) => io.observe(n))

// Phao cứu sinh: observer không bắn (tab mở ở nền, trình duyệt chặn...) thì hiện hết ra,
// thà mất hiệu ứng còn hơn recruiter nhìn thấy trang trống.
setTimeout(() => {
  if (!document.querySelector('.reveal.visible')) reveals.forEach(activate)
}, 2500)
document.querySelectorAll('.hero .stat-num').forEach(countUp)

/* ── Khởi động: theme trước (tránh flash), rồi nội dung + ngôn ngữ, rồi hash ── */
initTheme()
initLang()
syncFromUrl() // vào thẳng bằng link có sẵn hash — script này đã chạy sau khi DOM dựng xong

/* ── Bụi sáng nền ─────────────────────────────────────────────────────────── */

const canvas = el('particles')
const ctx = canvas.getContext('2d')
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
let W = 0
let H = 0
let dots = []

function seed() {
  W = canvas.width = innerWidth
  H = canvas.height = innerHeight
  const count = Math.round(Math.min(70, (W * H) / 26000)) // màn nhỏ thì ít hạt lại
  dots = Array.from({ length: count }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 1.5 + 0.5,
    dx: (Math.random() - 0.5) * 0.4,
    dy: (Math.random() - 0.5) * 0.4,
  }))
}
seed()
addEventListener('resize', seed)

function drawDots() {
  ctx.clearRect(0, 0, W, H)
  ctx.fillStyle = 'rgba(160, 163, 177, 0.5)'
  for (const p of dots) {
    p.x += p.dx; p.y += p.dy
    if (p.x < 0 || p.x > W) p.dx *= -1
    if (p.y < 0 || p.y > H) p.dy *= -1
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
    ctx.fill()
  }
  requestAnimationFrame(drawDots)
}

if (reduceMotion) {
  // vẫn vẽ 1 khung tĩnh cho có không khí, nhưng không chạy vòng lặp
  ctx.fillStyle = 'rgba(160, 163, 177, 0.5)'
  dots.forEach((p) => { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill() })
} else {
  drawDots()
}
