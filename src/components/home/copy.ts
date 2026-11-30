/* All words on the home section, English and Arabic.
   Names, rooms and times are sample data for the demo. */
export type Lang = "en" | "ar";
export type RoomState = "free" | "soon" | "busy";
export type Device = "phone" | "ipad" | "kiosk" | "console";
export type Access = "nfc" | "rfid" | "face";

export const STATE_COLOR: Record<RoomState, string> = { free: "#14a08f", soon: "#D0B26C", busy: "#c2333b" };

const en = {
  eyebrow: "Diwan Delta · the door panel for Diwan",
  parts: [
    { t: "Front glass", s: "with the camera window" },
    { t: "Display", s: "10.1-inch IPS, 1280 × 800" },
    { t: "Light ring", s: "RGB, round the full edge" },
    { t: "Antennas", s: "NFC 13.56 MHz, RFID 125 kHz" },
    { t: "Main board", s: "RK3568, 2 GB, 32 GB" },
    { t: "Rear housing", s: "VESA 75, speakers, every port" },
  ],
  partsTitle: "Six layers. One panel.",
  scrollHint: "Scroll to turn it round and take it apart",
  connectedEyebrow: "Connected",
  connectedTitle: "One booking. Every screen knows.",
  connectedBody: "The door panel, the phone app, the iPad, the lobby kiosk and the admin console all read from the same Diwan server, so a change on one shows on all of them at once.",
  title: "Diwan Delta",
  tagline: "The door, the room and every screen around it, in step. On your own servers.",
  ctaPrimary: "Order for your building",
  ctaSecondary: "Explore every side",
  stateLabel: "Room state",
  states: { free: "Free", soon: "Starting soon", busy: "In use" } as Record<RoomState, string>,
  auto: "Playing",
  paused: "Paused",
  server: "Diwan server",
  serverSub: "in your building",
  room: "Majlis 2 · Level 3",
  devices: { phone: "Phone app", ipad: "iPad", kiosk: "Lobby kiosk", console: "Admin console" } as Record<Device, string>,
  toasts: {
    free: { phone: "Majlis 2 is free now", ipad: "Book 10:00 to 11:00", kiosk: "3 rooms free on Level 3", console: "Panel L3-02 online" },
    soon: { phone: "Your meeting starts in 5 min", ipad: "Starting at 09:30", kiosk: "Majlis 2 from 09:30", console: "Reminder sent" },
    busy: { phone: "Checked in · Majlis 2", ipad: "Extend to 11:00?", kiosk: "Majlis 2 in use", console: "Check-in by NFC card" },
  } as Record<RoomState, Record<Device, string>>,
  events: {
    free: "Room released from the panel",
    soon: "Reminder sent to the organiser's phone",
    busy: "Checked in with a staff card",
  } as Record<RoomState, string>,
  feed: "Live",
  // places
  placesEyebrow: "In the building",
  placesTitle: "Every room, read from the corridor.",
  placesBody: "One panel at every door, all on the same Diwan server. Tap a light to see the room behind it.",
  scenes: { corridor: "Corridor", interior: "Inside the room" },
  hotspots: {
    corridor: [
      { x: 85, y: 39, state: "busy", title: "Mirbat", line: "In use until 10:30", sub: "Next: Level 3 review, 11:00" },
      { x: 34, y: 41, state: "soon", title: "Qurum", line: "Starts at 09:30", sub: "Short stays only until then" },
      { x: 17.8, y: 43, state: "free", title: "Bahla", line: "Free until 12:00", sub: "Walk in and book at the door" },
      { x: 60, y: 62, state: "busy", title: "Meeting in progress", line: "Private stays private", sub: "The panel shows only \"Private meeting\"" },
    ],
    interior: [
      { x: 85, y: 30, state: "busy", title: "The panel outside", line: "Maroon: this room is taken", sub: "Seen from the corridor and the table" },
      { x: 45.5, y: 84, state: "free", title: "Phone app", line: "Booked from a phone", sub: "Reminder 10 minutes before" },
      { x: 61, y: 86, state: "soon", title: "iPad", line: "Extend or end early", sub: "The panel updates at once" },
      { x: 30.5, y: 80, state: "free", title: "Laptop", line: "Book from the desktop app", sub: "Same rooms, same rules" },
    ],
  } as Record<"corridor" | "interior", { x: number; y: number; state: RoomState; title: string; line: string; sub: string }[]>,
  // access
  accessEyebrow: "Access",
  accessTitle: "Three ways in. One tap, one badge, or a look.",
  accessBody: "Every check-in is written to the audit log on your own server.",
  access: {
    nfc: {
      tab: "NFC card",
      title: "Tap the staff card you already carry.",
      body: "A 13.56 MHz reader sits behind the lower bezel. Hold a card near it and the meeting checks in. With the Delta app.",
      specs: ["13.56 MHz", "ISO/IEC 14443 A/B", "ISO 15693", "MIFARE Classic", "JIS X 6319-4"],
      status: "Checked in · card ending 4471",
    },
    rfid: {
      tab: "RFID badge",
      title: "Older proximity badges still work.",
      body: "A second reader takes 125 kHz badges, so buildings with older access cards need nothing new. With the Delta app.",
      specs: ["125 kHz", "EM4100", "Same lower bezel", "No extra hardware"],
      status: "Checked in · badge 0F-2A-91",
    },
    face: {
      tab: "Face check-in",
      title: "Check in with a look. Only if you switch it on.",
      body: "The built-in 5 MP camera can check people in by face, as an option with the Delta app. It is off by default. When your security team turns it on, matching runs on your own Diwan server and no image leaves the building.",
      specs: ["5 MP camera", "Off by default", "Matched on your server", "No images stored on the panel"],
      status: "Matched on your server",
    },
  } as Record<Access, { tab: string; title: string; body: string; specs: string[]; status: string }>,
  illustrative: "Sample data. Scenes are product renderings.",
};

const ar: typeof en = {
  eyebrow: "ديوان دلتا · شاشة الباب لديوان",
  parts: [
    { t: "الزجاج الأمامي", s: "مع نافذة الكاميرا" },
    { t: "الشاشة", s: "IPS ‏١٠٫١ بوصات، ١٢٨٠ × ٨٠٠" },
    { t: "الحلقة الضوئية", s: "RGB حول الحافة كلها" },
    { t: "الهوائيات", s: "NFC ‏13.56 ميغاهرتز، RFID ‏125 كيلوهرتز" },
    { t: "اللوحة الرئيسية", s: "RK3568، ٢ و٣٢ جيجابايت" },
    { t: "الغطاء الخلفي", s: "VESA 75، والسماعات، وكل المنافذ" },
  ],
  partsTitle: "ست طبقات، شاشة واحدة.",
  scrollHint: "مرّر لتدويرها ثم تفكيكها",
  connectedEyebrow: "متصلة",
  connectedTitle: "حجز واحد، وكل شاشة تعرف.",
  connectedBody: "شاشة الباب وتطبيق الهاتف والآيباد وشاشة الاستقبال ولوحة الإدارة تقرأ كلها من خادم ديوان نفسه، فأي تغيير على إحداها يظهر على الجميع فورًا.",
  title: "ديوان دلتا",
  tagline: "الباب والقاعة وكل شاشة حولهما، في انسجام واحد. على خوادمكم.",
  ctaPrimary: "اطلبها لمبناكم",
  ctaSecondary: "استكشف كل جانب",
  stateLabel: "حالة القاعة",
  states: { free: "متاحة", soon: "تبدأ قريبًا", busy: "مشغولة" },
  auto: "تشغيل",
  paused: "متوقف",
  server: "خادم ديوان",
  serverSub: "داخل مبناكم",
  room: "مجلس ٢ · الطابق ٣",
  devices: { phone: "تطبيق الهاتف", ipad: "آيباد", kiosk: "شاشة الاستقبال", console: "لوحة الإدارة" },
  toasts: {
    free: { phone: "مجلس ٢ متاح الآن", ipad: "احجز من ١٠:٠٠ إلى ١١:٠٠", kiosk: "٣ قاعات متاحة في الطابق ٣", console: "الشاشة L3-02 متصلة" },
    soon: { phone: "اجتماعك يبدأ بعد ٥ دقائق", ipad: "يبدأ الساعة ٠٩:٣٠", kiosk: "مجلس ٢ من ٠٩:٣٠", console: "أُرسل التذكير" },
    busy: { phone: "تم تسجيل الحضور · مجلس ٢", ipad: "التمديد حتى ١١:٠٠؟", kiosk: "مجلس ٢ مشغول", console: "حضور ببطاقة NFC" },
  },
  events: {
    free: "أُتيحت القاعة من شاشة الباب",
    soon: "أُرسل تذكير إلى هاتف المنظّم",
    busy: "تم تسجيل الحضور ببطاقة الموظف",
  },
  feed: "مباشر",
  placesEyebrow: "في المبنى",
  placesTitle: "اقرأ كل قاعة من الممر.",
  placesBody: "شاشة عند كل باب، وكلها على خادم ديوان نفسه. المس أي ضوء لترى القاعة خلفه.",
  scenes: { corridor: "الممر", interior: "داخل القاعة" },
  hotspots: {
    corridor: [
      { x: 85, y: 39, state: "busy", title: "مرباط", line: "مشغولة حتى ١٠:٣٠", sub: "التالي: مراجعة الطابق ٣، الساعة ١١:٠٠" },
      { x: 34, y: 41, state: "soon", title: "القرم", line: "تبدأ الساعة ٠٩:٣٠", sub: "إقامة قصيرة فقط حتى ذلك الحين" },
      { x: 17.8, y: 43, state: "free", title: "بهلاء", line: "متاحة حتى ١٢:٠٠", sub: "ادخل واحجز عند الباب" },
      { x: 60, y: 62, state: "busy", title: "اجتماع جارٍ", line: "الخصوصية محفوظة", sub: "تعرض الشاشة عبارة «اجتماع خاص» فقط" },
    ],
    interior: [
      { x: 85, y: 30, state: "busy", title: "الشاشة في الخارج", line: "العنابي: القاعة محجوزة", sub: "تُرى من الممر ومن الطاولة" },
      { x: 45.5, y: 84, state: "free", title: "تطبيق الهاتف", line: "حُجزت من الهاتف", sub: "تذكير قبل ١٠ دقائق" },
      { x: 61, y: 86, state: "soon", title: "آيباد", line: "مدّد أو أنهِ مبكرًا", sub: "تتحدث الشاشة فورًا" },
      { x: 30.5, y: 80, state: "free", title: "الحاسوب", line: "احجز من تطبيق الحاسوب", sub: "القاعات نفسها والقواعد نفسها" },
    ],
  },
  accessEyebrow: "الدخول",
  accessTitle: "ثلاث طرق للدخول: لمسة، أو بطاقة، أو نظرة.",
  accessBody: "كل تسجيل حضور يُكتب في سجل التدقيق على خادمكم.",
  access: {
    nfc: {
      tab: "بطاقة NFC",
      title: "المس ببطاقة الموظف التي تحملها.",
      body: "قارئ بتردد ١٣٫٥٦ ميغاهرتز خلف الإطار السفلي. قرّب البطاقة فيُسجَّل حضور الاجتماع. مع تطبيق دلتا.",
      specs: ["13.56 MHz", "ISO/IEC 14443 A/B", "ISO 15693", "MIFARE Classic", "JIS X 6319-4"],
      status: "تم تسجيل الحضور · بطاقة تنتهي بـ 4471",
    },
    rfid: {
      tab: "بطاقة RFID",
      title: "بطاقات القرب القديمة تعمل أيضًا.",
      body: "قارئ ثانٍ يقبل بطاقات ١٢٥ كيلوهرتز، فلا تحتاج المباني ذات البطاقات القديمة إلى شيء جديد. مع تطبيق دلتا.",
      specs: ["125 kHz", "EM4100", "الإطار السفلي نفسه", "دون عتاد إضافي"],
      status: "تم تسجيل الحضور · بطاقة 0F-2A-91",
    },
    face: {
      tab: "التعرّف على الوجه",
      title: "سجّل حضورك بنظرة. فقط إن فعّلتموها.",
      body: "يمكن للكاميرا المدمجة بدقة ٥ ميغابكسل تسجيل الحضور بالوجه، خيارًا مع تطبيق دلتا. وهي مطفأة افتراضيًا. وحين يفعّلها فريق الأمن لديكم، تتم المطابقة على خادم ديوان لديكم ولا تغادر أي صورة المبنى.",
      specs: ["كاميرا 5 ميغابكسل", "مطفأة افتراضيًا", "المطابقة على خادمكم", "لا تُحفظ صور على الشاشة"],
      status: "تمت المطابقة على خادمكم",
    },
  },
  illustrative: "بيانات توضيحية. والمشاهد صور توضيحية للمنتج.",
};

export const COPY = { en, ar };
export type Copy = typeof en;
