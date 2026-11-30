/* Diwan for iPhone: sign in and book a meeting room in four guided steps. English and Arabic. Demo data only. */
(function () {
  "use strict";

  // ------------------------------------------------------------------ words
  const T = {
    en: {
      app: "Diwan", tagline: "Book a meeting room in under a minute.",
      f1: "Find a free room", f1s: "See what is free right now, by size and equipment",
      f2: "Book in four steps", f2s: "When, who, which room, confirm",
      f3: "Check in at the door", f3s: "Show your code or tap your badge",
      signin: "Sign in", signin_sub: "Use your service number. Your data stays on your organisation's servers.",
      service: "Service number", passcode: "Passcode", faceid: "Sign in with Face ID", faceid_scan: "Looking for your face…", faceid_ok: "Signed in",
      org_account: "Use organisation account instead", demo_note: "Demo build. Any details work.",
      morning: "Good morning", afternoon: "Good afternoon", evening: "Good evening", welcome_back: "Welcome back",
      book_room: "Book a meeting room", book_room_sub: "4 quick steps · under a minute",
      now30: "Now · 30 min", now60: "Now · 1 hour", now_sub: "Smallest free room",
      next_meeting: "Your next meeting", no_meeting: "No meetings booked yet", no_meeting_sub: "Tap Book a meeting room to start.",
      free_now: "Free right now", seats: "seats", floor: "Level", until: "until", free_all_day: "free all day",
      tab_home: "Home", tab_book: "Book", tab_bookings: "Bookings", tab_profile: "Profile",
      step: "Step {a} of {b}", next: "Continue", back: "Back", cancel: "Cancel", done: "Done",
      when_t: "When do you need it?", when_s: "Pick a day, a start time and how long.",
      day: "Day", start: "Start time", duration: "How long", today: "Today", tomorrow: "Tomorrow",
      who_t: "Who and what?", who_s: "How many people, and what the room needs to have.",
      people: "People attending", needs: "The room needs",
      screen: "Screen", screen_s: "Share a laptop", video: "Video call", video_s: "Camera and speakers", board: "Whiteboard", board_s: "Write and sketch",
      secure: "Secure room", secure_s: "For classified briefings", access: "Step-free access", access_s: "Wheelchair friendly", phone: "Conference phone", phone_s: "Dial in by phone",
      rooms_t: "Pick a room", rooms_s: "{n} rooms are free and fit your meeting. The best match is first.",
      best: "Best match", fits: "Fits {n}", none_t: "No room fits", none_s: "Try a shorter time, fewer needs or another day.",
      review_t: "Check and confirm", review_s: "Nothing is booked until you confirm.",
      room: "Room", date: "Date", time: "Time", title: "Meeting title", title_ph: "Optional, for example Weekly brief",
      hospitality: "Hospitality", coffee: "Omani coffee and dates", water: "Water", invite: "Send invites to attendees",
      confirm: "Confirm booking", booked_t: "Room booked", booked_s: "Show this code at the door, or tap your badge, within 10 minutes of the start.",
      checkin_code: "Check-in code", directions: "Show me the way", add_cal: "Add to Calendar", added_cal: "Added to Calendar",
      bookings_t: "My bookings", upcoming: "Upcoming", past: "Past",
      checkin: "Check in", checked_in: "Checked in", extend: "+15 min", extended: "Extended by 15 minutes", cancel_b: "Cancel booking",
      cancel_q: "Cancel this booking? The room goes back to everyone else.", cancelled: "Booking cancelled", keep: "Keep booking",
      status_confirmed: "Confirmed", status_in: "Checked in", status_done: "Ended", status_cancelled: "Cancelled",
      profile_t: "Profile", language: "Language", numerals: "Numbers", western: "123", eastern: "١٢٣",
      notifications: "Reminders before meetings", signout: "Sign out", about: "About Diwan", about_s: "Workplace booking that runs on your own servers.",
      way_t: "Directions", way_s: "Take the lift to {f}. The room is on your {side}.", left: "left", right: "right", you: "You are here", lift: "Lift",
      min: "min", h: "h", rank: "Maj.", name: "Salim Al-Busaidi", unit: "Headquarters · Muscat",
      guide_t: "Book a room in Diwan", guide_s: "Follow along on the phone. Every step is the real app.",
      g1: "Sign in", g1s: "Theqa, civil ID card or PKI", g2: "Start a booking", g2s: "One big button on Home",
      g3: "Choose when", g3s: "Day, time and length", g4: "Who and what", g4s: "People and equipment",
      g5: "Pick a room", g5s: "Best match first", g6: "Confirm", g6s: "Title, coffee and dates, invites", g7: "Walk in", g7s: "Check-in code and directions",
      right_now: "Right now", nothing_now: "Nothing booked right now", nothing_now_s: "Book a room or a desk below.", next_up: "Next", live: "Now",
      today_list: "Today", all: "All", find_room: "Find a room", find_desk: "Find a desk", scan_qr: "Scan QR", rooms_free: "Rooms free now", available: "Available",
      tab_rooms: "Rooms", tab_desks: "Desks", tab_alerts: "Alerts",
      desks_t: "Desks", desks_s: "Pick a floor to see the plan and book a desk.", hq: "Headquarters", annex: "Annex", desks_free: "{n} desks free", desks_of: "{a} of {b} desks",
      your_desk: "Your desk today", no_desk: "No desk booked today", no_desk_s: "Pick a floor below.", desk: "Desk", zone: "Zone {z}",
      d_free: "Free", d_taken: "Taken", d_yours: "Yours", morning_slot: "Morning", afternoon_slot: "Afternoon", all_day: "All day",
      book_desk: "Book desk {d}", desk_booked: "Desk {d} is yours", desk_taken: "A colleague has this desk", one_desk: "You already have a desk then",
      find_t: "Find a room", filters: "Filters", rooms_found: "{n} rooms free", capacity: "Minimum seats", clear: "Clear", show_n: "Show {n} rooms",
      attendees: "Attendees", private: "Private", private_s: "Door panels show \"Private meeting\"", repeat: "Repeat", r_none: "Once", r_daily: "Weekdays", r_weekly: "Weekly",
      book: "Book", book_x: "Book {r}", save: "Save changes", edit_t: "Edit booking", needs_approval: "Rooms this size need approval. You will get an alert.",
      checked_at: "Checked in at {t}", orig: "originally until {t}", extend_by: "Extend by", edit: "Edit booking",
      m_checked: "Checked in. Enjoy your meeting.", m_extended: "Meeting extended.", m_saved: "Booking updated.", m_booked: "Booked.",
      pending: "Pending", sent_approval: "Sent for approval", status_pending: "Awaiting approval", taken_slot: "That time is taken. Try another start.",
      alerts_t: "Alerts", no_alerts: "No alerts", no_alerts_s: "Reminders, approvals and check-ins appear here.",
      a_confirmed: "{r} booked: {d}, {t}", a_pending: "{r} is waiting for approval", a_reminder: "{r} starts soon. Check in at the door.",
      a_desk: "Desk {r} is yours: {d}", a_cancelled: "Cancelled: {r}, {d}", a_checked: "Checked in to {r}", a_extended: "{r} extended until {t}",
      scan_t: "Scan to check in", scan_s: "Point your camera at the code beside the door or on the desk.", scan_sim: "Simulate a scan", scan_none: "No booking here to check in right now",
      close: "Close", private_title: "Private meeting", people_n: "people", profile_open: "Profile",
      auth_t: "Sign in", auth_s: "Choose how you want to sign in. Your details stay on Diwan's own servers.",
      civil_t: "Tap your civil ID", civil_s: "Hold your Oman civil ID card to the top of your iPhone. NFC reads it in a second.",
      theqa_t: "Theqa · Mobile ID", theqa_s: "Oman's national digital identity", theqa_qr: "Scan QR", theqa_push: "Push request",
      svc_t: "Service number and Face ID", or_with: "Or continue with", apple: "Continue with Apple", google: "Continue with Google", phone_t: "Continue with phone number",
      nfc_ready: "Ready to scan", nfc_hold: "Hold your civil ID card near the top of your iPhone.", nfc_reading: "Reading card…", nfc_ok: "Civil ID verified", nfc_cancel: "Cancel",
      qr_t: "Sign in with Theqa", qr_s: "Scan this code with the Theqa app on your phone.", qr_step1: "Open the Theqa app on your phone", qr_step2: "Tap Scan QR and point it at this code", qr_step3: "Check the number matches, then enter your Theqa PIN",
      match: "Match number", expires: "New code in {s}", waiting: "Waiting for approval in Theqa…", approved: "Approved in Theqa", i_approved: "I approved it in Theqa",
      push_t: "Theqa push request", push_s: "Enter your civil ID number. We send a sign-in request to Theqa on your phone.", civil_no: "Civil ID number", civil_ph: "Enter the 8 digits on your card", civil_hint: "The number is on the front of your civil ID card.",
      send_req: "Send request", push_wait: "Request sent. Open Theqa to approve.", notif_app: "THEQA", notif_now: "now", notif_body: "Sign-in request from Diwan. Number {m}. Tap to review.",
      approve_q: "Approve sign-in to Diwan?", approve_s: "Headquarters · Muscat. Check the number is {m}.", approve: "Approve", deny: "Deny", denied: "Request denied",
      apple_t: "Sign in to Diwan with your Apple Account", apple_cont: "Continue", google_t: "Choose an account", google_s: "to continue to Diwan", use_other: "Use another account",
      phone_s: "We text you a 6-digit code.", phone_no: "Mobile number", send_code: "Send code", code_t: "Enter the code", code_s: "Sent to {p}", from_msgs: "From Messages", verify: "Verify",
      access_t: "Access granted", access_s: "Welcome, {n}", via: "Signed in with {m}", role: "Role", role_v: "Staff · Headquarters", perms: "You can",
      p1: "Book rooms and desks", p2: "Check in with QR, civil ID or the door panel", p3: "Invite visitors", p4: "Approve rooms of 20+ seats (managers only)", continue_: "Continue",
      m_civil: "your civil ID card", m_theqa_qr: "Theqa QR code", m_theqa_push: "a Theqa push request", m_apple: "Apple", m_google: "Google", m_phone: "your phone number", m_svc: "service number and Face ID",
      scan_door: "Scan at the door", or_code: "Or enter this code on the door panel", get_started: "Get started", welcome_sub: "Rooms, desks and visitors for staff at Headquarters · Muscat.",
      welcome_note: "Sign in with Theqa, your civil ID card or PKI.", booked_x: "{r} is yours", booked_sub: "We sent the invites. Coffee, dates and water will be ready.", booked_sub2: "We sent the invites.", pending_sub: "A manager approves rooms this size. You will get an alert.",
      type_sablah: "Sablah", type_majlis: "Majlis", type_board: "Boardroom", type_briefing: "Briefing room", type_focus: "Focus room",
      seats: "seats", table1: "table", tables: "tables", sqm: "m²", importance: "Importance", p_routine: "Routine", p_important: "Important", p_critical: "Critical",
      private_row: "Private meeting", private_desc: "Title and attendees are hidden everywhere, including the door panel.", restricted: "Restricted",
      redacted_hint: "Only you and the attendees can see the details. Confirm it is you to see them.", reveal: "Reveal with Face ID", rd_only: "visible to attendees only",
      busy_private: "Private meeting · until {t}", busy_until: "Busy until {t}", in_use_now: "In use now",
      theqa_name: "THEQA", theqa_sub: "National single sign-on", new_: "NEW", theqa_desc: "Oman's national digital identity. Approve the sign-in on your phone with a QR code or a push request.",
      secured: "Secured by your national digital identity", theqa_btn: "Sign in with THEQA", trouble: "Having trouble using THEQA?", pki_link: "Sign in with PKI instead",
      theqa_how: "How do you want to approve?", push_short: "Enter your civil ID number, approve on your phone.",
      pki_t: "Sign in with PKI", pki_s: "Use the national certificate on your civil ID card or your mobile SIM.", pki_card: "Civil ID card", pki_card_s: "The certificate on your card chip. Tap the card to your iPhone (NFC).",
      pki_sim: "Mobile PKI (SIM)", pki_sim_s: "The certificate on your SIM. Approve with your PKI PIN.", pki_note: "PKI is Oman's earlier national e-authentication, kept as a fallback while Theqa rolls out.",
      pki_phone: "Mobile number", pki_send: "Send to my SIM", sim_t: "Mobile PKI", sim_q: "Diwan is asking you to sign in. Enter your PKI PIN.", sim_ok: "OK",
      m_pki_card: "PKI on your civil ID card", m_pki_sim: "Mobile PKI",
      restart: "Start again", lang_switch: "العربية",
    },
    ar: {
      app: "ديوان", tagline: "احجز قاعة اجتماعات في أقل من دقيقة.",
      f1: "اعثر على قاعة متاحة", f1s: "اعرف المتاح الآن حسب الحجم والتجهيزات",
      f2: "احجز في أربع خطوات", f2s: "متى، ومن، وأي قاعة، ثم التأكيد",
      f3: "سجّل حضورك عند الباب", f3s: "اعرض الرمز أو مرّر بطاقتك",
      signin: "تسجيل الدخول", signin_sub: "استخدم رقمك العسكري. بياناتك تبقى على خوادم مؤسستك.",
      service: "الرقم العسكري", passcode: "رمز الدخول", faceid: "الدخول عبر بصمة الوجه", faceid_scan: "جارٍ التعرف على وجهك…", faceid_ok: "تم الدخول",
      org_account: "استخدم حساب المؤسسة بدلًا من ذلك", demo_note: "نسخة تجريبية. أي بيانات تعمل.",
      morning: "صباح الخير", afternoon: "مساء الخير", evening: "مساء الخير", welcome_back: "حيّاك الله",
      book_room: "احجز قاعة اجتماعات", book_room_sub: "٤ خطوات سريعة · أقل من دقيقة",
      now30: "الآن · ٣٠ دقيقة", now60: "الآن · ساعة", now_sub: "أصغر قاعة متاحة",
      next_meeting: "اجتماعك القادم", no_meeting: "لا توجد اجتماعات محجوزة", no_meeting_sub: "اضغط «احجز قاعة اجتماعات» للبدء.",
      free_now: "متاحة الآن", seats: "مقاعد", floor: "الطابق", until: "حتى", free_all_day: "متاحة طوال اليوم",
      tab_home: "الرئيسية", tab_book: "احجز", tab_bookings: "حجوزاتي", tab_profile: "حسابي",
      step: "الخطوة {a} من {b}", next: "متابعة", back: "رجوع", cancel: "إلغاء", done: "تم",
      when_t: "متى تحتاجها؟", when_s: "اختر اليوم ووقت البدء والمدة.",
      day: "اليوم", start: "وقت البدء", duration: "المدة", today: "اليوم", tomorrow: "غدًا",
      who_t: "من سيحضر، وماذا تحتاج؟", who_s: "عدد الحضور، وما يجب أن تتوفر عليه القاعة.",
      people: "عدد الحضور", needs: "تحتاج القاعة إلى",
      screen: "شاشة", screen_s: "لعرض الحاسوب", video: "اتصال مرئي", video_s: "كاميرا وسماعات", board: "سبورة", board_s: "للكتابة والرسم",
      secure: "قاعة مؤمّنة", secure_s: "للإيجازات السرية", access: "دخول بلا درج", access_s: "مناسبة للكراسي المتحركة", phone: "هاتف مؤتمرات", phone_s: "للانضمام عبر الهاتف",
      rooms_t: "اختر القاعة", rooms_s: "{n} قاعات متاحة ومناسبة لاجتماعك. الأنسب أولًا.",
      best: "الأنسب", fits: "تتسع لـ {n}", none_t: "لا توجد قاعة مناسبة", none_s: "جرّب وقتًا أقصر، أو احتياجات أقل، أو يومًا آخر.",
      review_t: "راجع وأكّد", review_s: "لا يتم الحجز حتى تضغط تأكيد.",
      room: "القاعة", date: "التاريخ", time: "الوقت", title: "عنوان الاجتماع", title_ph: "اختياري، مثل: الإيجاز الأسبوعي",
      hospitality: "الضيافة", coffee: "قهوة عمانية وتمر", water: "مياه", invite: "إرسال دعوات للحضور",
      confirm: "تأكيد الحجز", booked_t: "تم حجز القاعة", booked_s: "اعرض هذا الرمز عند الباب، أو مرّر بطاقتك، خلال ١٠ دقائق من البداية.",
      checkin_code: "رمز الحضور", directions: "أرني الطريق", add_cal: "أضف إلى التقويم", added_cal: "أُضيف إلى التقويم",
      bookings_t: "حجوزاتي", upcoming: "القادمة", past: "السابقة",
      checkin: "سجّل الحضور", checked_in: "تم تسجيل الحضور", extend: "+١٥ د", extended: "تم التمديد ١٥ دقيقة", cancel_b: "إلغاء الحجز",
      cancel_q: "هل تريد إلغاء هذا الحجز؟ ستعود القاعة متاحة للجميع.", cancelled: "تم إلغاء الحجز", keep: "الإبقاء على الحجز",
      status_confirmed: "مؤكد", status_in: "تم الحضور", status_done: "انتهى", status_cancelled: "ملغى",
      profile_t: "حسابي", language: "اللغة", numerals: "الأرقام", western: "123", eastern: "١٢٣",
      notifications: "تذكير قبل الاجتماعات", signout: "تسجيل الخروج", about: "عن ديوان", about_s: "حجز مساحات العمل يعمل على خوادمك أنت.",
      way_t: "الاتجاهات", way_s: "خذ المصعد إلى {f}. القاعة على {side}.", left: "يسارك", right: "يمينك", you: "أنت هنا", lift: "المصعد",
      min: "د", h: "س", rank: "الرائد", name: "سالم البوسعيدي", unit: "القيادة · مسقط",
      guide_t: "احجز قاعة في ديوان", guide_s: "تابع على الهاتف. كل خطوة هي التطبيق الحقيقي.",
      g1: "تسجيل الدخول", g1s: "ثقة أو البطاقة الشخصية أو PKI", g2: "ابدأ الحجز", g2s: "زر واحد كبير في الرئيسية",
      g3: "اختر الموعد", g3s: "اليوم والوقت والمدة", g4: "الحضور والتجهيزات", g4s: "العدد وما تحتاجه القاعة",
      g5: "اختر القاعة", g5s: "الأنسب أولًا", g6: "أكّد", g6s: "العنوان، والقهوة والتمر، والدعوات", g7: "ادخل", g7s: "رمز الحضور والاتجاهات",
      right_now: "الآن", nothing_now: "لا يوجد حجز الآن", nothing_now_s: "احجز قاعة أو مكتبًا من الأسفل.", next_up: "التالي", live: "الآن",
      today_list: "اليوم", all: "الكل", find_room: "ابحث عن قاعة", find_desk: "ابحث عن مكتب", scan_qr: "مسح الرمز", rooms_free: "قاعات متاحة الآن", available: "متاحة",
      tab_rooms: "القاعات", tab_desks: "المكاتب", tab_alerts: "التنبيهات",
      desks_t: "المكاتب", desks_s: "اختر طابقًا لترى المخطط وتحجز مكتبًا.", hq: "المقر الرئيسي", annex: "الملحق", desks_free: "{n} مكاتب متاحة", desks_of: "{a} من {b} مكتبًا",
      your_desk: "مكتبك اليوم", no_desk: "لم تحجز مكتبًا اليوم", no_desk_s: "اختر طابقًا من الأسفل.", desk: "مكتب", zone: "المنطقة {z}",
      d_free: "متاح", d_taken: "محجوز", d_yours: "مكتبك", morning_slot: "صباحًا", afternoon_slot: "مساءً", all_day: "طوال اليوم",
      book_desk: "احجز المكتب {d}", desk_booked: "المكتب {d} لك", desk_taken: "هذا المكتب محجوز لزميل", one_desk: "لديك مكتب محجوز في هذا الوقت",
      find_t: "ابحث عن قاعة", filters: "التصفية", rooms_found: "{n} قاعات متاحة", capacity: "أقل عدد مقاعد", clear: "مسح", show_n: "اعرض {n} قاعات",
      attendees: "الحضور", private: "خاص", private_s: "تعرض شاشات الأبواب «اجتماع خاص»", repeat: "التكرار", r_none: "مرة واحدة", r_daily: "أيام العمل", r_weekly: "أسبوعيًا",
      book: "احجز", book_x: "احجز {r}", save: "حفظ التعديلات", edit_t: "تعديل الحجز", needs_approval: "القاعات بهذا الحجم تحتاج موافقة. سيصلك تنبيه.",
      checked_at: "سُجّل الحضور الساعة {t}", orig: "كان ينتهي {t}", extend_by: "مدّد بمقدار", edit: "تعديل الحجز",
      m_checked: "تم تسجيل الحضور. اجتماعًا موفقًا.", m_extended: "تم تمديد الاجتماع.", m_saved: "تم تحديث الحجز.", m_booked: "تم الحجز.",
      pending: "بانتظار الموافقة", sent_approval: "أُرسل للموافقة", status_pending: "بانتظار الموافقة", taken_slot: "هذا الوقت محجوز. جرّب وقتًا آخر.",
      alerts_t: "التنبيهات", no_alerts: "لا توجد تنبيهات", no_alerts_s: "تظهر هنا التذكيرات والموافقات وتسجيلات الحضور.",
      a_confirmed: "تم حجز {r}: {d}، {t}", a_pending: "{r} بانتظار الموافقة", a_reminder: "يبدأ {r} قريبًا. سجّل حضورك عند الباب.",
      a_desk: "المكتب {r} لك: {d}", a_cancelled: "أُلغي: {r}، {d}", a_checked: "تم تسجيل الحضور في {r}", a_extended: "مُدّد {r} حتى {t}",
      scan_t: "امسح لتسجيل الحضور", scan_s: "وجّه الكاميرا نحو الرمز بجانب الباب أو على المكتب.", scan_sim: "محاكاة المسح", scan_none: "لا يوجد حجز هنا لتسجيل الحضور الآن",
      close: "إغلاق", private_title: "اجتماع خاص", people_n: "أشخاص", profile_open: "حسابي",
      auth_t: "تسجيل الدخول", auth_s: "اختر طريقة الدخول. بياناتك تبقى على خوادم ديوان.",
      civil_t: "مرّر بطاقتك الشخصية", civil_s: "ضع بطاقتك الشخصية العُمانية أعلى هاتفك. تقرأها تقنية NFC في ثانية.",
      theqa_t: "ثقة · الهوية الرقمية", theqa_s: "الهوية الرقمية الوطنية لسلطنة عُمان", theqa_qr: "مسح رمز QR", theqa_push: "طلب عبر الإشعار",
      svc_t: "الرقم العسكري وبصمة الوجه", or_with: "أو تابع باستخدام", apple: "المتابعة عبر Apple", google: "المتابعة عبر Google", phone_t: "المتابعة برقم الهاتف",
      nfc_ready: "جاهز للمسح", nfc_hold: "قرّب بطاقتك الشخصية من أعلى هاتفك.", nfc_reading: "جارٍ قراءة البطاقة…", nfc_ok: "تم التحقق من البطاقة", nfc_cancel: "إلغاء",
      qr_t: "الدخول عبر ثقة", qr_s: "امسح هذا الرمز بتطبيق ثقة على هاتفك.", qr_step1: "افتح تطبيق ثقة على هاتفك", qr_step2: "اضغط «مسح QR» ووجّهه نحو هذا الرمز", qr_step3: "تأكد من تطابق الرقم، ثم أدخل رمز ثقة السري",
      match: "رقم المطابقة", expires: "رمز جديد خلال {s}", waiting: "بانتظار الموافقة في ثقة…", approved: "تمت الموافقة في ثقة", i_approved: "وافقت عليه في ثقة",
      push_t: "طلب دخول عبر ثقة", push_s: "أدخل رقمك المدني، وسنرسل طلب دخول إلى تطبيق ثقة على هاتفك.", civil_no: "الرقم المدني", civil_ph: "أدخل الأرقام الثمانية على بطاقتك", civil_hint: "الرقم مكتوب على وجه بطاقتك الشخصية.",
      send_req: "إرسال الطلب", push_wait: "أُرسل الطلب. افتح ثقة للموافقة.", notif_app: "ثقة", notif_now: "الآن", notif_body: "طلب دخول من ديوان. الرقم {m}. اضغط للمراجعة.",
      approve_q: "الموافقة على الدخول إلى ديوان؟", approve_s: "المقر الرئيسي · مسقط. تأكد أن الرقم {m}.", approve: "موافقة", deny: "رفض", denied: "رُفض الطلب",
      apple_t: "سجّل الدخول إلى ديوان بحساب Apple", apple_cont: "متابعة", google_t: "اختر حسابًا", google_s: "للمتابعة إلى ديوان", use_other: "استخدام حساب آخر",
      phone_s: "سنرسل إليك رمزًا من ٦ أرقام.", phone_no: "رقم الهاتف", send_code: "أرسل الرمز", code_t: "أدخل الرمز", code_s: "أُرسل إلى {p}", from_msgs: "من الرسائل", verify: "تحقق",
      access_t: "تم منح الصلاحية", access_s: "أهلًا، {n}", via: "سجلت الدخول عبر {m}", role: "الدور", role_v: "موظف · المقر الرئيسي", perms: "يمكنك",
      p1: "حجز القاعات والمكاتب", p2: "تسجيل الحضور عبر QR أو البطاقة أو شاشة الباب", p3: "دعوة الزوار", p4: "الموافقة على قاعات ٢٠ مقعدًا فأكثر (للمديرين فقط)", continue_: "متابعة",
      m_civil: "بطاقتك الشخصية", m_theqa_qr: "رمز ثقة", m_theqa_push: "طلب ثقة", m_apple: "Apple", m_google: "Google", m_phone: "رقم هاتفك", m_svc: "الرقم العسكري وبصمة الوجه",
      scan_door: "امسح عند الباب", or_code: "أو أدخل هذا الرمز في شاشة الباب", get_started: "ابدأ", welcome_sub: "القاعات والمكاتب والزوار لموظفي المقر الرئيسي · مسقط.",
      welcome_note: "ادخل عبر ثقة أو بطاقتك الشخصية أو PKI.", booked_x: "قاعة {r} محجوزة لك", booked_sub: "أرسلنا الدعوات. القهوة العمانية والتمر والماء ستكون جاهزة.", booked_sub2: "أرسلنا الدعوات.", pending_sub: "يوافق المدير على القاعات بهذا الحجم. سيصلك تنبيه.",
      type_sablah: "سبلة", type_majlis: "مجلس", type_board: "قاعة اجتماعات", type_briefing: "قاعة إيجاز", type_focus: "حجرة صغيرة",
      seats: "مقاعد", table1: "طاولة", tables: "طاولات", sqm: "م²", importance: "الأهمية", p_routine: "اعتيادي", p_important: "مهم", p_critical: "عاجل وهام",
      private_row: "اجتماع خاص", private_desc: "يُخفى العنوان والحضور في كل مكان، حتى على شاشة الباب.", restricted: "مقيّد",
      redacted_hint: "التفاصيل يراها الحضور فقط. أكّد هويتك لعرضها.", reveal: "اعرض ببصمة الوجه", rd_only: "مرئي للحضور فقط",
      busy_private: "اجتماع خاص · حتى {t}", busy_until: "مشغولة حتى {t}", in_use_now: "مشغولة الآن",
      theqa_name: "ثقة", theqa_sub: "الدخول الوطني الموحّد", new_: "جديد", theqa_desc: "الهوية الرقمية الوطنية لسلطنة عُمان. وافق على الدخول من هاتفك برمز QR أو بطلب إشعار.",
      secured: "محمي بهويتك الرقمية الوطنية", theqa_btn: "الدخول عبر ثقة", trouble: "تواجه مشكلة مع ثقة؟", pki_link: "ادخل عبر PKI بدلًا من ذلك",
      theqa_how: "كيف تريد الموافقة؟", push_short: "أدخل رقمك المدني ووافق من هاتفك.",
      pki_t: "الدخول عبر PKI", pki_s: "استخدم الشهادة الوطنية على بطاقتك الشخصية أو شريحة هاتفك.", pki_card: "البطاقة الشخصية", pki_card_s: "الشهادة على شريحة البطاقة. قرّب البطاقة من هاتفك (NFC).",
      pki_sim: "PKI عبر الهاتف (الشريحة)", pki_sim_s: "الشهادة على شريحة هاتفك. وافق برمز PKI السري.", pki_note: "PKI هو نظام التوثيق الإلكتروني الوطني السابق في عُمان، ويبقى بديلًا حتى يكتمل انتشار ثقة.",
      pki_phone: "رقم الهاتف", pki_send: "أرسل إلى شريحتي", sim_t: "PKI عبر الهاتف", sim_q: "يطلب ديوان تسجيل دخولك. أدخل رمز PKI السري.", sim_ok: "موافق",
      m_pki_card: "PKI على بطاقتك الشخصية", m_pki_sim: "PKI عبر الهاتف",
      restart: "ابدأ من جديد", lang_switch: "English",
    },
  };

  // Omani place names; capacities, levels and equipment are demo data.
  const ROOMS = [
    { id: "nizwa", en: "Nizwa", ar: "نزوى", floor: 2, cap: 6, f: ["screen", "board", "access"], hue: 18 },
    { id: "sohar", en: "Sohar", ar: "صحار", floor: 2, cap: 10, f: ["screen", "video", "phone"], hue: 200 },
    { id: "sur", en: "Sur", ar: "صور", floor: 3, cap: 4, f: ["screen", "phone"], hue: 170 },
    { id: "salalah", en: "Salalah", ar: "صلالة", floor: 3, cap: 14, f: ["screen", "video", "board", "access"], hue: 120 },
    { id: "musandam", en: "Musandam", ar: "مسندم", floor: 4, cap: 8, f: ["screen", "video", "secure"], hue: 230 },
    { id: "akhdar", en: "Al Jabal Al Akhdar", ar: "الجبل الأخضر", floor: 4, cap: 24, f: ["screen", "video", "board", "phone", "access", "secure"], hue: 95 },
    { id: "bahla", en: "Bahla", ar: "بهلاء", floor: 2, cap: 3, f: ["phone"], hue: 35 },
    { id: "ibra", en: "Ibra", ar: "إبراء", floor: 3, cap: 8, f: ["screen", "board", "video"], hue: 280 },
  ];
  ROOMS.forEach((r) => { r.b = "hq"; });
  ROOMS.push({ id: "ibri", en: "Ibri", ar: "عبري", floor: 1, cap: 6, f: ["screen", "video"], hue: 60, b: "annex" },
             { id: "khasab", en: "Khasab", ar: "خصب", floor: 1, cap: 4, f: ["screen", "board"], hue: 300, b: "annex" });
  const FLOORS = [{ id: "hq2", b: "hq", lvl: 2, n: 24 }, { id: "hq3", b: "hq", lvl: 3, n: 24 }, { id: "hq4", b: "hq", lvl: 4, n: 12 }, { id: "an1", b: "annex", lvl: 1, n: 18 }];
  const APPROVAL_SEATS = 20;
  const NEEDS = ["screen", "video", "board", "secure", "access", "phone"];
  const NEED_COLOR = { screen: "var(--blue)", video: "var(--teal)", board: "var(--orange)", secure: "var(--tint)", access: "var(--green)", phone: "var(--purple)" };

  // ------------------------------------------------------------------ state
  const store = {
    get(k, d) { try { const v = localStorage.getItem("diwan-m:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("diwan-m:" + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  const S = {
    lang: store.get("lang", "ar"), // Arabic first; English is one tap away on every screen
    nums: store.get("nums", "latn"),
    signedIn: store.get("signedIn", false),
    bookings: store.get("bookings3", null),
    alerts: store.get("alerts2", null),
    find: null, banner: null,
    tab: "home",
    draft: null,
  };
  const t = (k, vars) => { let s = (T[S.lang] && T[S.lang][k]) || T.en[k] || k; if (vars) for (const [a, b] of Object.entries(vars)) s = s.replace("{" + a + "}", b); return s; };
  const loc = () => (S.lang === "ar" ? "ar-OM" : "en-GB") + "-u-nu-" + S.nums;
  const n = (v) => new Intl.NumberFormat(loc()).format(v);
  const hm = (d) => new Intl.DateTimeFormat(loc(), { hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(d);
  const dayName = (d) => new Intl.DateTimeFormat(loc(), { weekday: "short" }).format(d);
  const dateLong = (d) => {
    const today = startOfDay(new Date());
    const diff = Math.round((startOfDay(d) - today) / 864e5);
    if (diff === 0) return t("today"); if (diff === 1) return t("tomorrow");
    return new Intl.DateTimeFormat(loc(), { weekday: "long", day: "numeric", month: "long" }).format(d);
  };
  const dur = (m) => (m < 60 ? `${n(m)} ${t("min")}` : `${n(Math.floor(m / 60))} ${t("h")}${m % 60 ? " " + n(m % 60) + " " + t("min") : ""}`);
  const roomName = (r) => r[S.lang] || r.en;
  const rng = (a, b) => `\u2066${hm(a)}–${hm(b)}\u2069`; // time ranges always read left to right
  function startOfDay(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }
  function addMin(d, m) { return new Date(d.getTime() + m * 60000); }
  function nextSlot() { const d = new Date(); d.setSeconds(0, 0); d.setMinutes(d.getMinutes() < 30 ? 30 : 60); return d; }

  // Busy pattern is deterministic so the demo looks the same on every device.
  function hash(s) { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; }
  function busy(room, start, end, exceptId) {
    if (otherBusy(room, start, end)) return true;
    for (let x = new Date(start); x < end; x = addMin(x, 30)) {
      const key = room.id + x.toDateString() + x.getHours() + ":" + x.getMinutes();
      if (hash(key) % 10 < 3) return true;
    }
    return S.bookings.some((b) => b.id !== exceptId && b.kind !== "desk" && b.status !== "cancelled" && b.room === room.id && new Date(b.start) < end && new Date(b.end) > start);
  }
  if (!S.bookings) {
    const now = new Date(), s = nextSlot(); s.setHours(s.getHours() + 1);
    const ds = new Date(now); ds.setHours(ds.getHours() - 2, 0, 0, 0);
    const tm = startOfDay(addMin(now, 1440)); tm.setHours(10);
    const yd = startOfDay(addMin(now, -1440)); yd.setHours(11);
    S.bookings = [
      { id: "d1", kind: "desk", desk: "hq2-11", label: "2.12", start: ds.toISOString(), end: addMin(ds, 8 * 60).toISOString(), status: "checked_in", checkedAt: addMin(ds, 4).toISOString() },
      { id: "b1", room: "sohar", start: s.toISOString(), end: addMin(s, 60).toISOString(), title: "Weekly brief", title_ar: "الإيجاز الأسبوعي", people: 6, status: "confirmed", coffee: true, priority: 2 },
      { id: "b4", room: "salalah", start: addMin(s, 180).toISOString(), end: addMin(s, 240).toISOString(), title: "Border security briefing", title_ar: "إيجاز أمن الحدود", people: 12, status: "confirmed", private: true, priority: 3 },
      { id: "b2", room: "akhdar", start: tm.toISOString(), end: addMin(tm, 120).toISOString(), title: "Quarterly planning", title_ar: "التخطيط الربعي", people: 18, status: "pending", priority: 2 },
      { id: "b3", room: "nizwa", start: yd.toISOString(), end: addMin(yd, 60).toISOString(), title: "Project review", title_ar: "مراجعة المشروع", people: 4, status: "checked_in" },
    ];
  }
  if (!S.alerts) S.alerts = [
    { id: "a1", ts: Date.now() - 36e5, k: "a_pending", p: { r: "akhdar" }, read: false },
    { id: "a2", ts: Date.now() - 72e5, k: "a_desk", p: { r: "2.12", d: Date.now() }, read: true },
  ];
  const save = () => { store.set("bookings3", S.bookings); store.set("alerts2", S.alerts); };

  // ------------------------------------------------------------------ dom helpers
  const app = document.getElementById("app");
  const h = (tag, attrs, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") el.className = v; else if (k === "html") el.innerHTML = v;
      else if (k.startsWith("on")) el.addEventListener(k.slice(2), v); else el.setAttribute(k, v === true ? "" : v);
    }
    for (const c of kids.flat()) if (c !== null && c !== undefined && c !== false) el.append(c.nodeType ? c : document.createTextNode(c));
    return el;
  };
  const I = {
    home: '<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v10.5h13V9"/><path d="M10 19.5v-5h4v5"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
    user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-3.8 3.6-5.8 7-5.8s6.2 2 7 5.8"/>',
    room: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M8 19v-4.5a4 4 0 0 1 8 0V19"/><circle cx="12" cy="9.3" r="1.6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    bolt: '<path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
    door: '<path d="M6 20.5V4.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16M4 20.5h16"/><circle cx="14.5" cy="12.5" r=".9" fill="currentColor"/>',
    chev: '<path d="m9 5 7 7-7 7"/>', back: '<path d="M10 2 2 10l8 8"/>',
    screen: '<rect x="3" y="4.5" width="18" height="12" rx="2"/><path d="M9 20h6M12 16.5V20"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="m16 10.5 5-3v9l-5-3"/>',
    board: '<rect x="3.5" y="4" width="17" height="12" rx="1.5"/><path d="m7 12 3-3 2.5 2.5L16 8M8 20l2-4M16 20l-2-4"/>',
    secure: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><circle cx="12" cy="15.5" r="1.3" fill="currentColor"/>',
    access: '<circle cx="12" cy="4.5" r="1.6"/><path d="M12 7.5v6h4.5l2 5M12 10.5h4"/><path d="M9.5 11a5 5 0 1 0 5.6 7"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4-2 1.3a10 10 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>',
    face: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M9 9.5v1M15 9.5v1M12 9.5v3.5h-1M9.5 16c1.4 1 3.6 1 5 0"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    desk: '<path d="M3 9.5h18"/><path d="M5 9.5V19M19 9.5V19"/><rect x="8" y="3.5" width="8" height="6" rx="1.2"/>',
    qr: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.2"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 18.5v2M18.5 14h2"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>', map: '<path d="M3.5 6.5 9 4l6 2.5L20.5 4v13.5L15 20l-6-2.5L3.5 20z"/><path d="M9 4v13.5M15 6.5V20"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    hash: '<path d="M5 9h14M5 15h14M10 4 8 20M16 4l-2 16"/>', out: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>', coffee: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c0 1.5 1 1.5 1 3M11.5 3.5c0 1.5 1 1.5 1 3"/>',
  };
  const icon = (k, cls) => `<svg class="${cls || ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
  const tile = (k, col) => h("span", { class: "tile", style: `background:${col}`, html: icon(k) });
  const chev = () => h("span", { html: icon("chev", "chev") });

  function toast(msg) {
    let el = app.querySelector(".toast");
    if (!el) { el = h("div", { class: "toast", role: "status" }); app.append(el); }
    el.textContent = msg; requestAnimationFrame(() => el.classList.add("show"));
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 2200);
  }
  function haptic() { try { navigator.vibrate && navigator.vibrate(8); } catch (e) { /* none */ } }

  function actionSheet(message, actions) {
    const bg = h("div", { class: "sheet-bg", role: "dialog", "aria-modal": "true" });
    const close = () => { bg.classList.remove("open"); setTimeout(() => bg.remove(), 350); };
    const grp = h("div", { class: "grp" }, h("p", {}, message), ...actions.map((a) => h("button", { type: "button", class: a.destructive ? "destructive" : "", onclick: () => { close(); a.run(); } }, a.label)));
    bg.append(h("div", { class: "action" }, grp, h("button", { type: "button", class: "cancel", onclick: close }, t("keep"))));
    bg.addEventListener("click", (e) => { if (e.target === bg) close(); });
    app.append(bg); requestAnimationFrame(() => bg.classList.add("open"));
  }

  // ------------------------------------------------------------------ navigation
  let stack = []; // [{name, el}]
  const SCREENS = {};
  function build(name) { const el = SCREENS[name](); el.dataset.name = name; wireScroll(el); return el; }
  function wireScroll(el) {
    const sc = el.querySelector(".scroll"), nav = el.querySelector(".navbar");
    if (sc && nav && nav.dataset.collapse !== "no") sc.addEventListener("scroll", () => nav.classList.toggle("solid", sc.scrollTop > 36), { passive: true });
  }
  function show(name, mode) {
    const el = build(name);
    const prev = stack[stack.length - 1];
    if (mode === "reset") { app.querySelectorAll(".screen").forEach((s) => s.remove()); stack = []; }
    el.classList.add(mode === "push" ? "enter" : mode === "up" ? "up" : "x");
    app.insertBefore(el, app.querySelector(".sb"));
    stack.push({ name, el });
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.classList.remove("enter", "up", "x");
      if (prev && mode === "push") prev.el.classList.add("under");
    }));
    guide(name);
    setTop(name);
  }
  function back() {
    if (stack.length < 2) return;
    const cur = stack.pop(), prev = stack[stack.length - 1];
    cur.el.classList.add("enter"); prev.el.classList.remove("under");
    setTimeout(() => cur.el.remove(), 500);
    guide(prev.name); setTop(prev.name);
  }
  const TAB_SCREENS = ["home", "find", "desks", "bookings", "alerts"];
  function setTop(name) { app.classList.toggle("no-tabs", !TAB_SCREENS.includes(name)); }
  function rerender() {
    document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
    document.title = t("app");
    const names = stack.map((s) => s.name);
    app.querySelectorAll(".screen, .tabbar").forEach((s) => s.remove());
    stack = [];
    names.forEach((nm, i) => {
      const el = build(nm);
      if (i < names.length - 1) el.classList.add("under");
      app.insertBefore(el, app.querySelector(".sb")); stack.push({ name: nm, el });
    });
    if (S.tab && S.signedIn) tabbar();
    renderGuide(); guide(names[names.length - 1]);
  }
  function setLang(l) {
    S.lang = l; store.set("lang", l);
    app.classList.add("lang-fade");
    setTimeout(() => { rerender(); langButton(); app.classList.remove("lang-fade"); }, 160);
  }
  function langButton() {
    let b = document.getElementById("lang-toggle");
    if (!b) { b = h("button", { class: "lang-toggle", type: "button", id: "lang-toggle", onclick: () => setLang(S.lang === "ar" ? "en" : "ar") }); app.append(b); }
    b.innerHTML = icon("globe") + `<span ${S.lang === "ar" ? 'lang="en"' : 'lang="ar"'}>${S.lang === "ar" ? "English" : "العربية"}</span>`;
    b.setAttribute("aria-label", S.lang === "ar" ? "Switch to English" : "التبديل إلى العربية");
  }

  function navbar(title, opts) {
    opts = opts || {};
    return h("div", { class: "navbar" + (opts.solid ? " solid" : ""), "data-collapse": opts.solid ? "no" : "yes" },
      h("div", { class: "bar" },
        opts.back ? h("button", { class: "back", type: "button", onclick: opts.onBack || back, html: icon("back").replace('viewBox="0 0 24 24"', 'viewBox="0 0 12 20"') + `<span>${t(opts.backLabel || "back")}</span>` }) : h("span", { style: "min-width:70px" }),
        h("div", { class: "title" }, title),
        h("div", { class: "end" }, opts.end || null)),
      opts.extra || null);
  }

  // Patterned green header with the gold border, from the Diwan design canvas
  function band(title, sub, extra, cls) {
    return [h("div", { class: "band" + (cls ? " " + cls : "") }, extra || null, h("h1", {}, title), sub ? h("p", {}, sub) : null), h("div", { class: "dw-border", "aria-hidden": "true" })];
  }
  function tabbar() {
    app.querySelector(".tabbar")?.remove();
    const items = [["home", "home", "tab_home"], ["find", "room", "tab_rooms"], ["desks", "desk", "tab_desks"], ["bookings", "cal", "tab_bookings"], ["alerts", "bell", "tab_alerts"]];
    const unread = S.alerts.filter((a) => !a.read).length;
    const bar = h("nav", { class: "tabbar", "aria-label": "Tabs" }, ...items.map(([k, ic, lab]) =>
      h("button", { type: "button", "aria-current": S.tab === k ? "page" : null, onclick: () => go(k), html: icon(ic) + `<span>${t(lab)}</span>` + (k === "alerts" && unread ? `<i class="count">${n(unread)}</i>` : "") })));
    app.insertBefore(bar, app.querySelector(".sb"));
  }
  function go(tab) {
    if (tab === "book") return startBooking();
    S.tab = tab; show(tab, "reset"); tabbar();
  }

  // ------------------------------------------------------------------ guide beside the phone (iPad, desktop)
  const GUIDE = { welcome: 1, signin: 1, pki: 1, pkiSim: 1, svc: 1, theqaQr: 1, theqaPush: 1, phone: 1, access: 1, home: 2, when: 3, who: 4, rooms: 5, review: 6, success: 7, directions: 7 };
  function renderGuide() {
    const g = document.getElementById("guide");
    g.innerHTML = "";
    g.append(h("h1", {}, t("guide_t")), h("p", {}, t("guide_s")),
      h("ol", {}, ...[1, 2, 3, 4, 5, 6, 7].map((i) => h("li", { "data-i": i }, h("span", { class: "n" }, n(i)), h("div", {}, h("strong", {}, t("g" + i)), h("span", {}, t("g" + i + "s")))))),
      h("div", { class: "tools" },
        h("button", { class: "pill", type: "button", onclick: () => setLang(S.lang === "ar" ? "en" : "ar") }, t("lang_switch")),
        h("button", { class: "pill", type: "button", onclick: restart }, t("restart"))));
  }
  function guide(name) {
    const cur = GUIDE[name] || 2;
    document.querySelectorAll("#guide li").forEach((li) => {
      const i = Number(li.dataset.i);
      li.classList.toggle("on", i === cur); li.classList.toggle("done", i < cur);
    });
  }
  function restart() {
    S.signedIn = false; store.set("signedIn", false); S.bookings = null; store.set("bookings", null);
    location.reload();
  }

  // ------------------------------------------------------------------ screens
  SCREENS.welcome = () => h("section", { class: "screen welcome" },
    h("div", { class: "w-top" },
      h("div", { class: "mark", html: '<svg viewBox="0 0 56 56" fill="none" stroke="#d0b26c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 46V24c0-10 8-16 18-16s18 6 18 16v22"/><path d="M19 46V27c0-5 4-9 9-9s9 4 9 9v19"/><path d="M6 46h44"/><path d="M28 4v3"/></svg>' }),
      h("h1", {}, S.lang === "ar" ? "ديوان" : "Diwan"),
      h("div", { class: "ar-name" }, S.lang === "ar" ? "Diwan" : "ديوان"),
      h("p", { class: "tag" }, t("tagline")), h("p", { class: "wsub" }, t("welcome_sub"))),
    h("div", { class: "dw-border", "aria-hidden": "true" }),
    h("div", { class: "actions" },
      h("button", { class: "btn pri", type: "button", onclick: () => show("signin", "push") }, t("get_started")),
      h("p", { class: "gfoot", style: "text-align:center;margin:0" }, t("welcome_note")),
      h("p", { class: "hayyak", lang: "ar" }, "حيّاك الله")));

  SCREENS.svc = () => {
    const svc = h("input", { class: "input", id: "svc", value: "OM-40217", autocomplete: "username", inputmode: "text", "aria-label": t("service") });
    const pass = h("input", { class: "input", id: "pass", type: "password", value: "246810", autocomplete: "current-password", inputmode: "numeric", "aria-label": t("passcode") });
    const fid = h("div", { class: "faceid", html: icon("face") });
    const status = h("p", { class: "gfoot", style: "text-align:center;min-height:18px" }, "");
    const go_ = () => {
      fid.classList.add("scan"); status.textContent = t("faceid_scan"); haptic();
      setTimeout(() => { fid.classList.remove("scan"); fid.classList.add("ok"); fid.innerHTML = icon("check"); status.textContent = t("faceid_ok"); haptic(); }, 1100);
      setTimeout(() => grantAccess("m_svc"), 1700);
    };
    return h("section", { class: "screen" },
      navbar(t("signin"), { back: true }),
      h("div", { class: "scroll" },
        band(t("signin"), t("signin_sub")),
        h("div", { style: "display:grid;gap:10px" },
          h("label", { class: "gfoot", for: "svc", style: "margin:0 4px" }, t("service")), svc,
          h("label", { class: "gfoot", for: "pass", style: "margin:6px 4px 0" }, t("passcode")), pass),
        fid, status,
        h("p", { class: "gfoot", style: "text-align:center" }, t("demo_note"))),
      h("div", { class: "bottom" },
        h("button", { class: "btn pri", type: "button", id: "faceid-btn", onclick: go_, html: icon("face") + `<span>${t("faceid")}</span>` }),
        h("button", { class: "btn plain", type: "button", onclick: go_ }, t("org_account"))));
  };

  function upcoming() { const now = new Date(); return S.bookings.filter((b) => b.status !== "cancelled" && new Date(b.end) > now).sort((a, b) => new Date(a.start) - new Date(b.start)); }
  function room(id) { return ROOMS.find((r) => r.id === id); }

  // ------------------------------------------------------------------ alerts, places, sheets
  function addAlert(k, p) { S.alerts.push({ id: "a" + Date.now() + Math.random().toString(36).slice(2, 5), ts: Date.now(), k, p, read: false }); }
  function alertFor(b) {
    if (b.kind === "desk") return addAlert("a_desk", { r: b.label, d: +new Date(b.start) });
    addAlert(b.status === "pending" ? "a_pending" : "a_confirmed", { r: b.room, d: +new Date(b.start), t: [+new Date(b.start), +new Date(b.end)] });
  }
  function alertText(a) {
    const p = a.p || {}, rm = room(p.r);
    return t(a.k, { r: rm ? roomName(rm) : p.r, d: p.d ? dateLong(new Date(p.d)) : "", t: p.t ? rng(new Date(p.t[0]), new Date(p.t[1])) : p.e ? hm(new Date(p.e)) : "" });
  }
  const isDesk = (b) => b.kind === "desk";
  const bTitle = (b) => isDesk(b) ? `${t("desk")} ${b.label}` : (b.private ? t("private_title") : ((S.lang === "ar" ? b.title_ar : b.title) || roomName(room(b.room))));
  function bPlace(b) {
    if (isDesk(b)) { const f = FLOORS.find((x) => x.id === b.desk.split("-")[0]); return `${t(f.b)} · ${t("floor")} ${n(f.lvl)}`; }
    const r = room(b.room); return `${roomName(r)} · ${t(r.b)} · ${t("floor")} ${n(r.floor)}`;
  }
  function stBadge(b) {
    const now = new Date();
    if (b.status === "pending") return h("span", { class: "badge wait" }, t("status_pending"));
    if (b.status === "cancelled") return h("span", { class: "badge off" }, t("status_cancelled"));
    if (new Date(b.end) <= now) return h("span", { class: "badge off" }, t("status_done"));
    if (b.status === "checked_in") return h("span", { class: "badge ok" }, t("status_in"));
    return h("span", { class: "badge tint" }, t("status_confirmed"));
  }
  const canCheckIn = (b) => b.status === "confirmed" && new Date(b.start) - new Date() < 10 * 60000 && new Date(b.end) > new Date();

  function sheet(build) {
    const bg = h("div", { class: "msheet-bg", role: "dialog", "aria-modal": "true" });
    const box = h("div", { class: "msheet" }, h("div", { class: "grab" }));
    const close = () => { bg.classList.remove("open"); setTimeout(() => bg.remove(), 400); };
    box.append(build(close));
    bg.append(box); bg.addEventListener("click", (e) => { if (e.target === bg) close(); });
    app.append(bg); requestAnimationFrame(() => bg.classList.add("open"));
    return close;
  }
  const sheetHead = (small, title, close, badge) => h("div", { class: "mh" }, h("div", {}, h("small", {}, small), h("h3", {}, title), badge ? h("div", { style: "margin-top:6px" }, badge) : null),
    h("button", { class: "x", type: "button", "aria-label": t("close"), onclick: close }, "×"));
  function seg3(opts, cur, onPick) {
    const el = h("div", { class: "seg3", role: "group" });
    opts.forEach(([k, lab]) => { const b = h("button", { type: "button", "aria-pressed": String(k === cur) }, lab); b.onclick = () => { el.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); onPick(k); haptic(); }; el.append(b); });
    return el;
  }
  function dayOptions(cur) {
    const out = [];
    for (let i = 0, k = 0; k < 7; i++) {
      const d = startOfDay(addMin(new Date(), i * 1440)); if (d.getDay() === 5) continue;
      out.push(h("option", { value: +d, selected: +d === +cur }, i === 0 ? t("today") : i === 1 ? t("tomorrow") : new Intl.DateTimeFormat(loc(), { weekday: "short", day: "numeric", month: "short" }).format(d))); k++;
    }
    return out;
  }
  function timeOptions(day, cur) {
    const out = [], now = new Date(), isToday = +startOfDay(day) === +startOfDay(now), nowM = now.getHours() * 60 + now.getMinutes();
    for (let m = 7 * 60; m <= 17 * 60 + 30; m += 30) {
      if (isToday && m + 30 <= nowM && m !== cur) continue;
      const d = new Date(day); d.setMinutes(m); out.push(h("option", { value: m, selected: m === cur }, hm(d)));
    }
    return out;
  }
  function firstFreeMinute(day) {
    const now = new Date();
    if (+startOfDay(day) !== +startOfDay(now)) return 9 * 60;
    return Math.min(17 * 60 + 30, Math.max(7 * 60, Math.ceil((now.getHours() * 60 + now.getMinutes()) / 30) * 30));
  }
  function defaultFind() {
    let d = startOfDay(new Date()); const m = firstFreeMinute(d);
    if (new Date().getHours() >= 18) d = startOfDay(addMin(new Date(), 1440));
    return { day: d, time: +startOfDay(d) === +startOfDay(new Date()) ? m : 9 * 60, mins: 60, people: 1, needs: [] };
  }

  // ------------------------------------------------------------------ home: right now
  SCREENS.home = () => {
    const now = new Date();
    const hr = now.getHours();
    const greet = S.lang === "ar" ? t("welcome_back") : hr < 12 ? t("morning") : hr < 17 ? t("afternoon") : t("evening");
    const ups = upcoming().filter((b) => b.status !== "pending");
    const cur = ups.find((b) => new Date(b.start) <= now) || ups[0];
    const todays = S.bookings.filter((b) => b.status !== "cancelled" && +startOfDay(new Date(b.start)) === +startOfDay(now)).sort((a, b) => new Date(a.start) - new Date(b.start));
    const until = addMin(now, 60);
    const freeNow = ROOMS.filter((r) => !busy(r, now, until) && r.cap < APPROVAL_SEATS).slice(0, 6);
    const curCard = cur
      ? h("button", { class: "card now-card", type: "button", onclick: () => detailsSheet(cur) },
          h("span", { class: "when" }, h("div", {}, h("small", {}, new Date(cur.start) <= now ? t("live") : t("next_up")), hm(new Date(cur.start)))),
          h("div", { class: "cm" }, h("b", {}, bTitle(cur), cur.private ? h("span", { class: "lock-i", html: ticon("lock") }) : null), h("div", { class: "cs" }, `${isDesk(cur) ? bPlace(cur) : roomName(room(cur.room))} · ${rng(new Date(cur.start), new Date(cur.end))}`), h("div", { style: "margin-top:6px" }, stBadge(cur))), chev())
      : h("div", { class: "card now-card" }, h("span", { class: "when", html: icon("check") }), h("div", { class: "cm" }, h("b", {}, t("nothing_now")), h("div", { class: "cs" }, t("nothing_now_s"))));
    return h("section", { class: "screen" },
      navbar(t("tab_home")),
      h("div", { class: "scroll" },
        h("div", { class: "hero" },
          h("div", { class: "top" },
            h("button", { class: "avatar", type: "button", "aria-label": t("profile_open"), onclick: () => show("profile", "push") }, S.lang === "ar" ? "س" : "SB"),
            h("div", { class: "who" }, h("small", {}, greet), h("b", {}, `${t("rank")} ${t("name")}`)),
            h("button", { class: "ic", type: "button", "aria-label": t("alerts_t"), onclick: () => go("alerts"), html: icon("bell") })),
          h("div", { class: "date" }, new Intl.DateTimeFormat(loc(), { weekday: "long", day: "numeric", month: "long" }).format(now)),
          h("h1", {}, t("right_now"))),
        h("div", { class: "dw-border", "aria-hidden": "true" }),
        curCard,
        h("div", { class: "actions3" },
          h("button", { type: "button", onclick: () => go("find") }, tile("room", "#e3efed"), t("find_room")),
          h("button", { type: "button", onclick: () => go("desks") }, tile("desk", "#e3efed"), t("find_desk")),
          h("button", { type: "button", id: "scan-btn", onclick: scanSheet }, tile("qr", "#e3efed"), t("scan_qr"))),
        h("button", { class: "big-cta", type: "button", id: "cta-book", onclick: startBooking, style: "margin-top:12px" },
          h("span", { class: "tile", html: icon("plus") }), h("div", { style: "flex:1" }, h("b", {}, t("book_room")), h("span", {}, t("book_room_sub"))), chev()),
        h("div", { class: "sec-head" }, h("h2", {}, t("today_list")), h("button", { type: "button", onclick: () => go("bookings") }, t("all"))),
        todays.length ? h("div", { class: "group" }, ...todays.map(tlItem)) : h("div", { class: "card", style: "padding:16px" }, h("div", { class: "cs", style: "margin:0" }, t("no_meeting"))),
        h("div", { class: "sec-head" }, h("h2", {}, t("rooms_free"))),
        h("div", { class: "free-cards" }, ...freeNow.map((r) => h("button", { class: "fcard", type: "button", onclick: () => bookSheet(r, { day: startOfDay(now), time: firstFreeMinute(now), mins: 60 }) },
          h("div", { class: "pic", html: roomPic(r) }), h("span", { class: "avail" }, t("available")), h("b", {}, roomName(r)),
          h("span", { class: "rtype mini t-" + r.type, html: ticon(r.type) + `<b>${typeName(r)}</b>` }),
          h("div", { class: "cs" }, `${t("floor")} ${n(r.floor)} · ${n(r.cap)} ${t("seats")} · ${n(r.size)} ${t("sqm")}`))))));
  };

  function tlItem(b) {
    const s = new Date(b.start), e = new Date(b.end), live = s <= new Date() && e > new Date() && b.status !== "cancelled";
    const pc = (PRIO[b.priority] || PRIO[1]).c;
    return h("button", { class: "tl-item" + (b.private ? " private" : "") + (b.priority === 3 ? " critical" : ""), type: "button", style: `--pc:${pc}`, onclick: () => detailsSheet(b) },
      h("div", { class: "t" }, hm(s), h("small", {}, hm(e))), h("i", { class: "bar" + (live ? " live" : "") }),
      h("span", { class: "tile" + (b.private ? " lock" : ""), html: b.private ? ticon("lock") : icon(isDesk(b) ? "desk" : "room") }),
      h("div", { class: "cm" }, h("div", { class: "ttl" }, bTitle(b)), h("div", { class: "cs" }, bPlace(b)),
        h("div", { class: "tl-tags" }, stBadge(b), b.private ? h("span", { class: "badge priv", html: ticon("lock") + t("restricted") }) : null, !isDesk(b) && b.priority ? stars(b.priority) : null)), chev());
  }

  // ------------------------------------------------------------------ find a room
  SCREENS.find = () => {
    const F = S.find || (S.find = defaultFind());
    const list = h("div", {});
    const summary = h("p", { class: "gfoot", style: "margin:14px 4px 8px" });
    const daySel = h("select", { id: "f-day", "aria-label": t("date") }, ...dayOptions(F.day));
    const timeSel = h("select", { id: "f-time", "aria-label": t("start") }, ...timeOptions(F.day, F.time));
    daySel.onchange = () => { F.day = new Date(Number(daySel.value)); F.time = Math.max(F.time, firstFreeMinute(F.day)); timeSel.replaceChildren(...timeOptions(F.day, F.time)); draw(); };
    timeSel.onchange = () => { F.time = Number(timeSel.value); draw(); };
    const fb = h("button", { class: "filter-btn", type: "button", onclick: () => filterSheet(F, draw) });
    function draw() {
      const s = new Date(F.day); s.setMinutes(F.time); const e = addMin(s, F.mins);
      const res = ROOMS.filter((r) => r.cap >= F.people && F.needs.every((k) => r.f.includes(k)) && !busy(r, s, e)).sort((a, b) => a.cap - b.cap);
      const nf = F.needs.length + (F.people > 1 ? 1 : 0);
      fb.innerHTML = icon("sliders") + `<span>${t("filters")}</span>` + (nf ? `<span class="n">${n(nf)}</span>` : "");
      summary.textContent = `${t("rooms_found", { n: n(res.length) })} · ${dateLong(s)}, ${rng(s, e)}`;
      list.replaceChildren(res.length ? h("div", { class: "group" }, ...res.map((r) => h("button", { class: "rrow", type: "button", onclick: () => bookSheet(r, { day: F.day, time: F.time, mins: F.mins, people: Math.max(F.people, 2) }) },
        h("div", { class: "thumb", html: roomPic(r) }),
        h("div", { class: "cm" }, h("b", {}, roomName(r)), h("span", { class: "rtype mini t-" + r.type, html: ticon(r.type) + `<b>${typeName(r)}</b>` }), h("div", { class: "cs" }, `${t(r.b)} · ${t("floor")} ${n(r.floor)} · ${n(r.tables)} ${t(r.tables === 1 ? "table1" : "tables")} · ${n(r.size)} ${t("sqm")}`), h("div", { class: "eq", html: r.f.map((k) => icon(k)).join("") })),
        h("div", { class: "right" }, h("span", { class: "avail" }, t("available")), h("span", { class: "cs", style: "margin:0" }, `${n(r.cap)} ${t("seats")}`), r.cap >= APPROVAL_SEATS ? h("span", { class: "badge wait" }, t("pending")) : null)))) :
        h("div", { class: "card empty" }, h("b", {}, t("none_t")), h("p", {}, t("none_s"))));
    }
    draw();
    return h("section", { class: "screen" }, navbar(t("find_t")),
      h("div", { class: "scroll" },
        band(t("find_t")),
        h("div", { class: "find-head" },
          h("div", { class: "row2" }, h("div", { class: "field" }, h("label", { for: "f-day" }, t("date")), daySel), h("div", { class: "field" }, h("label", { for: "f-time" }, t("start")), timeSel)),
          seg3([[30, dur(30)], [60, dur(60)], [90, dur(90)], [120, dur(120)]], F.mins, (m) => { F.mins = m; draw(); }), fb),
        summary, list));
  };

  function filterSheet(F, done) {
    const tmp = { people: F.people, needs: [...F.needs] };
    sheet((close) => {
      const val = h("b", {}, n(tmp.people));
      const chips = h("div", { class: "chips" }, ...NEEDS.map((k) => { const c = h("button", { class: "chip", type: "button", "aria-pressed": String(tmp.needs.includes(k)) }, t(k)); c.onclick = () => { tmp.needs = tmp.needs.includes(k) ? tmp.needs.filter((x) => x !== k) : [...tmp.needs, k]; c.setAttribute("aria-pressed", String(tmp.needs.includes(k))); haptic(); }; return c; }));
      return h("div", {}, sheetHead(t("find_t"), t("filters"), close),
        h("div", { class: "stack" },
          h("div", { class: "card", style: "padding:12px 14px" }, h("div", { class: "mini-step" }, h("span", {}, t("capacity")),
            h("div", { class: "st" }, h("button", { type: "button", onclick: () => { tmp.people = Math.max(1, tmp.people - 1); val.textContent = n(tmp.people); } }, "−"), val, h("button", { type: "button", onclick: () => { tmp.people = Math.min(30, tmp.people + 1); val.textContent = n(tmp.people); } }, "+")))),
          h("div", { class: "gtitle", style: "margin:6px 4px 0" }, t("needs")), chips),
        h("div", { class: "acts" },
          h("button", { class: "btn pri", type: "button", onclick: () => { F.people = tmp.people; F.needs = tmp.needs; close(); done(); } }, t("done")),
          h("button", { class: "btn plain", type: "button", onclick: () => { F.people = 1; F.needs = []; close(); done(); } }, t("clear"))));
    });
  }

  // ------------------------------------------------------------------ quick booking sheet (new or edit)
  function bookSheet(r, init, editing) {
    const v = { day: startOfDay(init.day || new Date()), time: init.time != null ? init.time : 9 * 60, mins: init.mins || 60, people: init.people || 2, title: init.title || "", private: !!init.private, repeat: init.repeat || "none", priority: init.priority || 1 };
    sheet((close) => {
      const daySel = h("select", { id: "bs-day", "aria-label": t("date") }, ...dayOptions(v.day));
      const timeSel = h("select", { id: "bs-time", "aria-label": t("start") }, ...timeOptions(v.day, v.time));
      daySel.onchange = () => { v.day = new Date(Number(daySel.value)); v.time = Math.max(v.time, firstFreeMinute(v.day)); timeSel.replaceChildren(...timeOptions(v.day, v.time)); };
      timeSel.onchange = () => { v.time = Number(timeSel.value); };
      const pv = h("b", {}, n(v.people));
      const sw = h("label", { class: "switch" }, h("input", { type: "checkbox", checked: v.private }), h("span")); sw.querySelector("input").onchange = (e) => { v.private = e.target.checked; haptic(); };
      const title = h("input", { class: "input", id: "bs-title", placeholder: t("title_ph"), value: v.title, maxlength: 80, oninput: (e) => { v.title = e.target.value; } });
      const submit = () => {
        const s = new Date(v.day); s.setMinutes(v.time); const e = addMin(s, v.mins);
        if (busy(r, s, e, editing && editing.id)) { toast(t("taken_slot")); return; }
        if (editing) {
          Object.assign(editing, { start: s.toISOString(), end: e.toISOString(), title: v.title, title_ar: v.title, people: v.people, private: v.private, priority: v.priority });
          save(); close(); S.banner = "m_saved"; toast(t("m_saved")); rerender(); return;
        }
        const status = r.cap >= APPROVAL_SEATS ? "pending" : "confirmed";
        const mk = (st, en) => ({ id: "b" + Date.now() + Math.random().toString(36).slice(2, 5), room: r.id, start: st.toISOString(), end: en.toISOString(), title: v.title, title_ar: v.title, people: v.people, private: v.private, repeat: v.repeat, status, priority: v.priority });
        const first = mk(s, e); S.bookings.push(first); alertFor(first);
        if (v.repeat !== "none") {
          let made = 0;
          for (let i = 1; made < 4 && i < 40; i++) {
            const ns = addMin(s, i * 1440 * (v.repeat === "weekly" ? 7 : 1)), ne = addMin(ns, v.mins);
            if (v.repeat === "daily" && ns.getDay() === 5) continue;
            if (!busy(r, ns, ne)) { S.bookings.push(mk(ns, ne)); made++; }
          }
        }
        save(); haptic(); close(); S.last = first; app.querySelector(".tabbar")?.remove(); show("success", "up");
      };
      return h("div", {}, sheetHead(`${t(r.b)} · ${t("floor")} ${n(r.floor)}`, editing ? t("edit_t") : t("book_x", { r: roomName(r) }), close),
        h("div", { class: "stack" },
          h("div", { class: "find-head" },
            h("div", { class: "row2" }, h("div", { class: "field" }, h("label", { for: "bs-day" }, t("date")), daySel), h("div", { class: "field" }, h("label", { for: "bs-time" }, t("start")), timeSel)),
            seg3([[30, dur(30)], [60, dur(60)], [90, dur(90)], [120, dur(120)]], v.mins, (m) => { v.mins = m; })),
          title,
          h("div", { class: "group" },
            h("div", { class: "cell" }, h("div", { class: "cm" }, t("attendees")), h("div", { class: "mini-step" }, h("div", { class: "st" },
              h("button", { type: "button", "aria-label": "−", onclick: () => { v.people = Math.max(1, v.people - 1); pv.textContent = n(v.people); } }, "−"), pv,
              h("button", { type: "button", "aria-label": "+", onclick: () => { v.people = Math.min(r.cap, v.people + 1); pv.textContent = n(v.people); } }, "+")))),
            h("div", { class: "cell" }, h("div", { class: "cm" }, h("div", {}, t("private")), h("div", { class: "cs" }, t("private_s"))), sw)),
          h("div", {}, h("div", { class: "gtitle", style: "margin:4px 4px 6px" }, t("importance")), prioPicker(v.priority, (p) => { v.priority = p; })),
          editing ? null : h("div", {}, h("div", { class: "gtitle", style: "margin:4px 4px 6px" }, t("repeat")), seg3([["none", t("r_none")], ["daily", t("r_daily")], ["weekly", t("r_weekly")]], v.repeat, (k) => { v.repeat = k; })),
          r.cap >= APPROVAL_SEATS && !editing ? h("p", { class: "gfoot", style: "margin:0 4px" }, t("needs_approval")) : null),
        h("div", { class: "acts" }, h("button", { class: "btn pri", type: "button", id: "bs-book", onclick: submit }, editing ? t("save") : t("book"))));
    });
  }

  // ------------------------------------------------------------------ booking details
  function detailsSheet(b) {
    sheet((close) => {
      const s = new Date(b.start), e = new Date(b.end), live = new Date() < e && b.status !== "cancelled";
      const info = h("div", { class: "info" },
        h("div", { html: icon("clock") + `<div><b>${rng(s, e)}</b>${b.origEnd ? `<div class="cs">${t("orig", { t: hm(new Date(b.origEnd)) })}</div>` : ""}</div>` }),
        h("div", { html: icon(isDesk(b) ? "desk" : "room") + `<div>${bPlace(b)}</div>` }),
        b.checkedAt ? h("div", { html: icon("qr") + `<div class="cs">${t("checked_at", { t: hm(new Date(b.checkedAt)) })}</div>` }) : null,
        !isDesk(b) && b.people ? h("div", { html: icon("user") + `<div>${n(b.people)} ${t("people_n")}</div>` }) : null);
      const ext = (m) => () => {
        const ne = addMin(new Date(b.end), m);
        if (!isDesk(b) && busy(room(b.room), new Date(b.end), ne, b.id)) { toast(t("taken_slot")); return; }
        if (!b.origEnd) b.origEnd = b.end;
        b.end = ne.toISOString(); addAlert("a_extended", { r: isDesk(b) ? b.label : b.room, e: +ne }); save(); haptic(); close(); S.banner = "m_extended"; toast(t("m_extended")); rerender();
      };
      return h("div", { class: b.private ? "priv-sheet" : "" }, sheetHead(dateLong(s), bTitle(b), close, h("div", { class: "tl-tags" }, stBadge(b), !isDesk(b) && b.priority ? stars(b.priority) : null)),
        h("div", { class: "stack" }, b.private ? privateBlock(b) : null, info,
          b.status === "checked_in" && live ? h("div", {}, h("div", { class: "gtitle", style: "margin:4px 4px 6px" }, t("extend_by")),
            h("div", { class: "ext" }, ...[15, 30, 60].map((m) => h("button", { type: "button", onclick: ext(m) }, "+" + dur(m))))) : null),
        h("div", { class: "acts" },
          canCheckIn(b) ? h("button", { class: "btn pri", type: "button", onclick: () => { close(); checkIn(b); }, html: icon("qr") + `<span>${t("checkin")}</span>` }) : null,
          !isDesk(b) && live ? h("button", { class: "btn sec", type: "button", onclick: () => { close(); S.view = b.id; show("directions", "push"); }, html: icon("map") + `<span>${t("directions")}</span>` }) : null,
          !isDesk(b) && live && b.status !== "checked_in" ? h("button", { class: "btn gray", type: "button", onclick: () => { close(); setTimeout(() => bookSheet(room(b.room), { day: startOfDay(s), time: s.getHours() * 60 + s.getMinutes(), mins: Math.round((e - s) / 60000), people: b.people, title: b.title, private: b.private }, b), 380); } }, t("edit")) : null,
          live ? h("button", { class: "btn danger", type: "button", onclick: () => { close(); actionSheet(t("cancel_q"), [{ label: t("cancel_b"), destructive: true, run: () => { b.status = "cancelled"; addAlert("a_cancelled", { r: isDesk(b) ? b.label : b.room, d: +s }); save(); toast(t("cancelled")); rerender(); } }]); } }, t("cancel_b")) : null));
    });
  }

  // ------------------------------------------------------------------ scan QR to check in
  function scanSheet() {
    sheet((close) => h("div", {}, sheetHead(t("scan_qr"), t("scan_t"), close),
      h("div", { class: "viewfinder", "aria-hidden": "true" }),
      h("p", { class: "gfoot", style: "text-align:center;margin:12px 0 0" }, t("scan_s")),
      h("div", { class: "acts" }, h("button", { class: "btn pri", type: "button", id: "scan-sim", onclick: () => {
        const b = S.bookings.find(canCheckIn);
        close();
        if (b) setTimeout(() => checkIn(b), 350); else toast(t("scan_none"));
      } }, t("scan_sim")))));
  }

  // ------------------------------------------------------------------ desks
  function deskState(f, i, day) {
    const id = `${f.id}-${i}`;
    const mine = S.bookings.find((b) => isDesk(b) && b.desk === id && b.status !== "cancelled" && +startOfDay(new Date(b.start)) === +startOfDay(day));
    if (mine) return "mine";
    return hash(id + day.toDateString()) % 10 < 4 ? "taken" : "free";
  }
  const deskLabel = (f, i) => `${f.lvl}.${String(i + 1).padStart(2, "0")}`;
  SCREENS.desks = () => {
    const today = startOfDay(new Date());
    const my = S.bookings.find((b) => isDesk(b) && b.status !== "cancelled" && +startOfDay(new Date(b.start)) === +today && new Date(b.end) > new Date());
    const groups = ["hq", "annex"].map((bk) => h("div", {}, h("div", { class: "gtitle" }, t(bk)),
      h("div", { class: "group" }, ...FLOORS.filter((f) => f.b === bk).map((f) => {
        const free = Array.from({ length: f.n }, (_, i) => deskState(f, i, today)).filter((x) => x === "free").length;
        return h("button", { class: "floor-row", type: "button", onclick: () => { S.floor = f.id; show("floor", "push"); } },
          h("span", { class: "lvl" }, n(f.lvl)),
          h("div", { class: "cm" }, h("b", {}, `${t("floor")} ${n(f.lvl)}`), h("div", { class: "cs" }, t("desks_of", { a: n(f.n - free), b: n(f.n) })), h("div", { class: "meter" }, h("i", { style: `width:${Math.round((f.n - free) / f.n * 100)}%` }))),
          h("span", { class: "freeN" }, t("desks_free", { n: n(free) })), chev());
      }))));
    return h("section", { class: "screen" }, navbar(t("desks_t")),
      h("div", { class: "scroll" }, band(t("desks_t"), t("desks_s")),
        my ? h("button", { class: "mydesk", type: "button", style: "border:0;width:100%;text-align:start", onclick: () => detailsSheet(my) }, h("span", { class: "tile", html: icon("desk") }),
          h("div", { class: "cm" }, h("small", {}, t("your_desk")), h("b", {}, `${t("desk")} ${my.label}`), h("div", { style: "opacity:.75;font-size:14px" }, `${bPlace(my)} · ${rng(new Date(my.start), new Date(my.end))}`)), chev())
          : h("div", { class: "card", style: "padding:14px 16px" }, h("b", {}, t("no_desk")), h("div", { class: "cs" }, t("no_desk_s"))),
        ...groups));
  };
  SCREENS.floor = () => {
    const f = FLOORS.find((x) => x.id === S.floor) || FLOORS[0], today = startOfDay(new Date());
    const half = Math.ceil(f.n / 2);
    const grid = (from, to) => h("div", { class: "deskgrid" }, ...Array.from({ length: to - from }, (_, k) => {
      const i = from + k, st = deskState(f, i, today);
      const b = h("button", { type: "button", class: st === "free" ? "" : st, "aria-label": `${t("desk")} ${deskLabel(f, i)} · ${t(st === "mine" ? "d_yours" : st === "taken" ? "d_taken" : "d_free")}` }, deskLabel(f, i).split(".")[1]);
      b.onclick = () => st === "free" ? deskSheet(f, i) : st === "taken" ? toast(t("desk_taken")) : detailsSheet(S.bookings.find((x) => isDesk(x) && x.desk === `${f.id}-${i}` && x.status !== "cancelled"));
      return b;
    }));
    return h("section", { class: "screen" }, navbar(`${t(f.b)} · ${t("floor")} ${n(f.lvl)}`, { back: true, solid: true }),
      h("div", { class: "scroll flow", style: "padding-top:calc(env(safe-area-inset-top,0px) + 64px)" },
        band(`${t("floor")} ${n(f.lvl)}`, `${t(f.b)} · ${dateLong(today)}`),
        h("div", { class: "card deskmap" },
          h("div", { class: "zone" }, t("zone", { z: "A" })), grid(0, half),
          h("div", { class: "zone" }, t("zone", { z: "B" })), grid(half, f.n),
          h("div", { class: "legend" }, h("span", {}, h("i", { style: "border:1.5px solid #d0b26c;background:#fff" }), t("d_free")), h("span", {}, h("i", { style: "background:var(--fill)" }), t("d_taken")), h("span", {}, h("i", { style: "background:#187373" }), t("d_yours"))))));
  };
  function deskSheet(f, i) {
    let part = "day";
    sheet((close) => h("div", {}, sheetHead(`${t(f.b)} · ${t("floor")} ${n(f.lvl)}`, t("book_desk", { d: deskLabel(f, i) }), close),
      seg3([["am", t("morning_slot")], ["pm", t("afternoon_slot")], ["day", t("all_day")]], part, (k) => { part = k; }),
      h("div", { class: "acts" }, h("button", { class: "btn pri", type: "button", id: "desk-book", onclick: () => {
        const day = startOfDay(new Date()), [a, z] = { am: [8, 13], pm: [13, 18], day: [8, 18] }[part];
        let s = new Date(day); s.setHours(a); const e = new Date(day); e.setHours(z);
        if (s < new Date()) s = new Date(Math.ceil(Date.now() / 9e5) * 9e5);
        if (e <= s) { toast(t("taken_slot")); return; }
        if (S.bookings.some((b) => isDesk(b) && b.status !== "cancelled" && new Date(b.start) < e && new Date(b.end) > s)) { toast(t("one_desk")); return; }
        const b = { id: "d" + Date.now(), kind: "desk", desk: `${f.id}-${i}`, label: deskLabel(f, i), start: s.toISOString(), end: e.toISOString(), status: "confirmed" };
        S.bookings.push(b); alertFor(b); save(); haptic(); close(); toast(t("desk_booked", { d: b.label })); rerender(); setTimeout(back, 350);
      } }, t("book_desk", { d: deskLabel(f, i) })))));
  }

  // ------------------------------------------------------------------ alerts
  SCREENS.alerts = () => {
    const list = [...S.alerts].sort((a, b) => b.ts - a.ts);
    const unread = new Set(list.filter((a) => !a.read).map((a) => a.id));
    if (unread.size) { S.alerts.forEach((a) => { a.read = true; }); save(); setTimeout(tabbar, 50); }
    const ic = { a_confirmed: ["check", "#e3efed"], a_pending: ["clock", "#e3efed"], a_reminder: ["bell", "#e3efed"], a_desk: ["desk", "#e3efed"], a_cancelled: ["out", "#e3efed"], a_checked: ["qr", "#e3efed"], a_extended: ["clock", "#e3efed"] };
    const ago = (ts) => { const m = Math.round((Date.now() - ts) / 60000); return m < 1 ? t("live") : m < 60 ? `${n(m)} ${t("min")}` : `${n(Math.round(m / 60))} ${t("h")}`; };
    return h("section", { class: "screen" }, navbar(t("alerts_t")),
      h("div", { class: "scroll" }, band(t("alerts_t")),
        list.length ? h("div", { class: "group" }, ...list.map((a) => h("div", { class: "alert" + (unread.has(a.id) ? " unread" : "") },
          tile(...(ic[a.k] || ["bell", "#e3efed"])), h("div", { class: "cm" }, h("b", {}, alertText(a)), h("div", { class: "cs" }, ago(a.ts))))))
          : h("div", { class: "card empty" }, h("div", { html: icon("bell"), style: "width:40px;height:40px;margin:0 auto 10px;color:var(--label3)" }), h("b", {}, t("no_alerts")), h("p", { class: "cs" }, t("no_alerts_s")))));
  };

  function nextCard(b) {
    const r = room(b.room), s = new Date(b.start), e = new Date(b.end), now = new Date();
    const canCheck = b.status === "confirmed" && s - now < 10 * 60000;
    return h("div", { class: "card next" },
      h("div", { class: "when" }, h("span", { class: "badge " + (b.status === "checked_in" ? "green" : "tint") }, t(b.status === "checked_in" ? "status_in" : "status_confirmed")),
        h("span", { class: "cs", style: "margin:0" }, dateLong(s))),
      h("h3", {}, (S.lang === "ar" ? b.title_ar : b.title) || roomName(r)),
      h("div", { class: "meta" }, `${roomName(r)} · ${t("floor")} ${n(r.floor)} · ${rng(s, e)}`),
      h("div", { class: "row" },
        canCheck ? h("button", { class: "btn pri", type: "button", onclick: () => checkIn(b) }, t("checkin")) : null,
        h("button", { class: "btn sec", type: "button", onclick: () => { S.view = b.id; show("directions", "push"); } }, t("directions"))));
  }

  function quickBook(mins) {
    const s = new Date(); s.setSeconds(0, 0); const e = addMin(s, mins);
    const r = ROOMS.filter((x) => !busy(x, s, e)).sort((a, b) => a.cap - b.cap)[0];
    if (!r) return toast(t("none_t"));
    const b = { id: "b" + Date.now(), room: r.id, start: s.toISOString(), end: e.toISOString(), title: "", title_ar: "", people: 2, status: "checked_in", checkedAt: s.toISOString() };
    S.bookings.push(b); alertFor(b); save(); haptic();
    S.last = b; show("success", "up");
  }
  function checkIn(b) { b.status = "checked_in"; b.checkedAt = new Date().toISOString(); addAlert("a_checked", { r: b.kind === "desk" ? b.label : b.room }); save(); haptic(); S.banner = "m_checked"; toast(t("m_checked")); rerender(); }

  // ------------------------------------------------------------------ booking flow
  function startBooking(opts) {
    let s = nextSlot();
    if (s.getHours() >= 18 || s.getHours() < 7) { s = startOfDay(addMin(new Date(), 24 * 60)); s.setHours(9); }
    S.draft = { day: startOfDay(s), time: s.getHours() * 60 + s.getMinutes(), mins: 60, people: 4, needs: ["screen"], room: (opts && opts.roomHint) || null, title: "", coffee: true, water: true, invite: true, priority: 1, private: false };
    show("when", "push");
  }
  const draftStart = () => { const d = new Date(S.draft.day); d.setMinutes(S.draft.time); return d; };
  const draftEnd = () => addMin(draftStart(), S.draft.mins);

  function flowScreen(name, stepNo, title, sub, body, nextLabel, onNext, nextDisabled) {
    const nb = h("button", { class: "btn pri", type: "button", id: "next-" + name, disabled: !!nextDisabled, onclick: onNext }, nextLabel || t("next"));
    const sc = h("section", { class: "screen" },
      navbar(title, { back: true }),
      h("div", { class: "scroll" },
        band(title, sub, [h("span", { class: "stepno" }, t("step", { a: n(stepNo), b: n(4) })), h("div", { class: "progress gold" }, ...[1, 2, 3, 4].map((i) => h("i", { class: i <= stepNo ? "on" : "" })))]), body),
      h("div", { class: "bottom" }, nb));
    sc._next = nb;
    return sc;
  }

  SCREENS.when = () => {
    const D = S.draft;
    const days = h("div", { class: "hscroll", role: "group", "aria-label": t("day") });
    for (let i = 0; i < 10; i++) {
      const d = startOfDay(addMin(new Date(), i * 1440));
      if (d.getDay() === 5) continue; // Friday off
      const b = h("button", { class: "day", type: "button", "aria-pressed": String(+d === +D.day) },
        h("small", {}, i === 0 ? t("today") : i === 1 ? t("tomorrow") : dayName(d)), h("b", {}, n(d.getDate())));
      b.onclick = () => { D.day = d; days.querySelectorAll(".day").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); fixTime(); drawTimes(); };
      days.append(b);
    }
    const times = h("div", { class: "times" });
    function fixTime() {
      const now = new Date();
      if (+D.day === +startOfDay(now) && D.time < now.getHours() * 60 + now.getMinutes()) D.time = Math.ceil((now.getHours() * 60 + now.getMinutes()) / 30) * 30;
    }
    function drawTimes() {
      times.innerHTML = "";
      const now = new Date(), isToday = +D.day === +startOfDay(now), nowM = now.getHours() * 60 + now.getMinutes();
      for (let m = 7 * 60; m <= 17 * 60 + 30; m += 30) {
        const d = new Date(D.day); d.setMinutes(m);
        const past = isToday && m + 30 <= nowM;
        const c = h("button", { class: "chip", type: "button", disabled: past, "aria-pressed": String(m === D.time) }, hm(d));
        c.onclick = () => { D.time = m; times.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-pressed", String(x === c))); haptic(); };
        times.append(c);
      }
    }
    drawTimes();
    const seg = h("div", { class: "seg", role: "group" }, ...[30, 60, 90, 120].map((m) => {
      const b = h("button", { type: "button", "aria-pressed": String(m === D.mins) }, dur(m));
      b.onclick = () => { D.mins = m; seg.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); };
      return b;
    }));
    return flowScreen("when", 1, t("when_t"), t("when_s"), h("div", {},
      h("div", { class: "gtitle", style: "margin-top:4px" }, t("day")), days,
      h("div", { class: "gtitle" }, t("duration")), seg,
      h("div", { class: "gtitle" }, t("start")), times), null, () => show("who", "push"));
  };

  SCREENS.who = () => {
    const D = S.draft;
    const val = h("div", { class: "val", "aria-live": "polite" }, n(D.people));
    const step = (d) => { D.people = Math.max(1, Math.min(30, D.people + d)); val.textContent = n(D.people); haptic(); };
    const needs = h("div", { class: "needs" }, ...NEEDS.map((k) => {
      const b = h("button", { class: "need", type: "button", "aria-pressed": String(D.needs.includes(k)) },
        h("span", { class: "tile", html: icon(k) }), h("span", { class: "tick" }), h("div", {}, h("b", {}, t(k)), h("br"), h("span", {}, t(k + "_s"))));
      b.onclick = () => { D.needs = D.needs.includes(k) ? D.needs.filter((x) => x !== k) : [...D.needs, k]; b.setAttribute("aria-pressed", String(D.needs.includes(k))); haptic(); };
      return b;
    }));
    return flowScreen("who", 2, t("who_t"), t("who_s"), h("div", {},
      h("div", { class: "gtitle", style: "margin-top:4px" }, t("people")),
      h("div", { class: "group stepper" }, h("button", { type: "button", "aria-label": "−", onclick: () => step(-1) }, "−"), val, h("button", { type: "button", "aria-label": "+", onclick: () => step(1) }, "+")),
      h("div", { class: "gtitle" }, t("needs")), needs), null, () => show("rooms", "push"));
  };

  function matches() {
    const D = S.draft, s = draftStart(), e = draftEnd();
    return ROOMS.filter((r) => r.cap >= D.people && D.needs.every((k) => r.f.includes(k)) && !busy(r, s, e))
      .sort((a, b) => (a.id === D.room ? -1 : b.id === D.room ? 1 : 0) || (a.cap - D.people) - (b.cap - D.people));
  }
  SCREENS.rooms = () => {
    const D = S.draft, list = matches();
    if (!list.some((r) => r.id === D.room)) D.room = list[0] ? list[0].id : null;
    const wrap = h("div", {});
    if (!list.length) wrap.append(h("div", { class: "card empty" }, h("b", {}, t("none_t")), h("p", {}, t("none_s"))));
    list.forEach((r, i) => {
      const b = h("button", { class: "room", type: "button", "aria-pressed": String(r.id === D.room) },
        h("div", { class: "pic", html: roomPic(r) + (i === 0 ? `<span class="badge gold">${t("best")}</span>` : "") }),
        h("div", { class: "body" }, h("span", { class: "sel" }),
          h("h3", {}, roomName(r), S.lang === "en" ? h("small", { lang: "ar" }, r.ar) : null),
          roomStats(r),
          h("div", { class: "meta" }, `${t(r.b)} · ${t("floor")} ${n(r.floor)} · ${rng(draftStart(), draftEnd())}`),
          h("div", { class: "icons", html: r.f.map((k) => `<span>${icon(k)}${t(k)}</span>`).join("") })));
      b.onclick = () => { D.room = r.id; wrap.querySelectorAll(".room").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); haptic(); };
      wrap.append(b);
    });
    const s0 = draftStart(), e0 = draftEnd();
    ROOMS.filter((r) => r.cap >= D.people && D.needs.every((k) => r.f.includes(k)) && busy(r, s0, e0)).slice(0, 2).forEach((r) => {
      const o = otherBusy(r, s0, e0);
      wrap.append(h("div", { class: "room busy" + (o && o.private ? " priv" : "") },
        h("div", { class: "body" },
          h("h3", {}, roomName(r)), roomStats(r),
          h("div", { class: "busy-tag", html: (o && o.private ? ticon("lock") : "") + `<span>${o && o.private ? t("busy_private", { t: hm(o.end) }) : t("in_use_now")}</span>` + (o && o.private ? stars(o.priority).outerHTML : "") }))));
    });
    return flowScreen("rooms", 3, t("rooms_t"), list.length ? t("rooms_s", { n: n(list.length) }) : "", wrap, null, () => show("review", "push"), !list.length);
  };

  SCREENS.review = () => {
    const D = S.draft, r = room(D.room), s = draftStart(), e = draftEnd();
    const title = h("input", { class: "input", id: "title", placeholder: t("title_ph"), value: D.title, maxlength: 80, oninput: (ev) => { D.title = ev.target.value; } });
    const sw = (key) => { const l = h("label", { class: "switch" }, h("input", { type: "checkbox", checked: D[key] }), h("span")); l.querySelector("input").onchange = (ev) => { D[key] = ev.target.checked; haptic(); }; return l; };
    const row = (ic, col, k, v) => h("div", { class: "cell ic" }, tile(ic, col), h("div", { class: "cm cv" }, t(k)), h("b", {}, v));
    return flowScreen("review", 4, t("review_t"), t("review_s"), h("div", {},
      h("div", { class: "group summary" },
        row("room", "var(--tint)", "room", `${roomName(r)} · ${t("floor")} ${n(r.floor)}`),
        row("cal", "var(--blue)", "date", dateLong(s)),
        row("clock", "var(--orange)", "time", `${rng(s, e)}`),
        row("user", "var(--green)", "people", n(D.people))),
      h("div", { class: "gtitle" }, t("title")), title,
      h("div", { class: "gtitle" }, t("importance")), prioPicker(D.priority, (p) => { D.priority = p; }),
      h("div", { class: "group private-row", style: "margin-top:10px" }, h("div", { class: "cell ic" }, h("span", { class: "tile lock", html: ticon("lock") }), h("div", { class: "cm" }, h("div", {}, t("private_row")), h("div", { class: "cs" }, t("private_desc"))), sw("private"))),
      h("div", { class: "gtitle" }, t("hospitality")),
      h("div", { class: "group" },
        h("div", { class: "cell ic" }, tile("coffee", "var(--gold)"), h("div", { class: "cm" }, t("coffee")), sw("coffee")),
        h("div", { class: "cell ic" }, tile("info", "var(--teal)"), h("div", { class: "cm" }, t("water")), sw("water")),
        h("div", { class: "cell ic" }, tile("bell", "var(--purple)"), h("div", { class: "cm" }, t("invite")), sw("invite")))), t("confirm"), confirm);
  };

  function confirm() {
    const D = S.draft;
    const r = room(D.room);
    const b = { id: "b" + Date.now(), room: D.room, start: draftStart().toISOString(), end: draftEnd().toISOString(), title: D.title, title_ar: D.title, people: D.people, status: r.cap >= APPROVAL_SEATS ? "pending" : "confirmed", coffee: D.coffee, priority: D.priority, private: D.private };
    S.bookings.push(b); alertFor(b); save(); haptic(); S.last = b;
    show("success", "up");
  }

  function qrSvg(seed) {
    const N = 21; let cells = ""; let x = hash(seed);
    const finder = (cx, cy) => `<rect x="${cx}" y="${cy}" width="7" height="7" fill="#1d1d1f"/><rect x="${cx + 1}" y="${cy + 1}" width="5" height="5" fill="#fff"/><rect x="${cx + 2}" y="${cy + 2}" width="3" height="3" fill="#1d1d1f"/>`;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      if ((i < 8 && j < 8) || (i < 8 && j > N - 9) || (i > N - 9 && j < 8)) continue;
      x = (x * 1103515245 + 12345) >>> 0;
      if ((x >>> 16) & 1) cells += `<rect x="${j}" y="${i}" width="1" height="1" fill="#1d1d1f"/>`;
    }
    return `<svg viewBox="-1 -1 ${N + 2} ${N + 2}" aria-label="${t("checkin_code")}" role="img" shape-rendering="crispEdges">${cells}${finder(0, 0)}${finder(N - 7, 0)}${finder(0, N - 7)}</svg>`;
  }

  const checkCode = (b) => String(1000 + hash(b.id) % 9000);
  SCREENS.success = () => {
    const b = S.last, r = room(b.room), s = new Date(b.start), e = new Date(b.end), pend = b.status === "pending";
    const code = checkCode(b), from = hm(addMin(s, -5));
    return h("section", { class: "screen" },
      h("div", { class: "scroll tall-bottom" },
        band(pend ? t("sent_approval") : t("booked_x", { r: roomName(r) }), pend ? t("pending_sub") : (b.coffee ? t("booked_sub") : t("booked_sub2")),
          h("div", { class: "seal", html: '<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15.5 5.5 5.5L23 9.5"/></svg>' }), "center"),
        h("div", { class: "card ticket" + (b.private ? " private" : ""), style: `--pc:${(PRIO[b.priority] || PRIO[1]).c}` },
          h("div", { class: "t-band" }, stars(b.priority || 1, true), b.private ? h("span", { class: "badge priv", html: ticon("lock") + t("restricted") }) : null),
          h("div", { class: "t-top" },
            h("div", { class: "t-name" }, h("div", {}, h("h3", {}, roomName(r)), h("span", { class: "cs" }, `${t("floor")} ${n(r.floor)} · ${t(r.b)} · ${S.lang === "ar" ? "مسقط" : "Muscat"}`)), stBadge(b)),
            h("div", { class: "grid" },
              h("div", {}, h("small", {}, t("date")), h("b", {}, dateLong(s))),
              h("div", {}, h("small", {}, t("time")), h("b", {}, rng(s, e))),
              h("div", {}, h("small", {}, t("people")), h("b", {}, n(b.people))),
              h("div", {}, h("small", {}, t("hospitality")), h("b", {}, b.coffee ? t("coffee") : "-")))),
          h("div", { class: "perf", "aria-hidden": "true" }, h("i"), h("span"), h("i")),
          h("div", { class: "t-code" },
            h("small", {}, t("scan_door")),
            h("div", { class: "qr-big", html: qrSvg("checkin-" + b.id) }),
            h("small", {}, t("or_code")),
            h("b", { class: "code", dir: "ltr" }, code.split("").map((d) => n(Number(d))).join("")),
            h("span", { class: "cs" }, (S.lang === "ar" ? `من ${from}، أو سجّل حضورك من حجوزاتي.` : `From ${from}, or check in from My bookings.`))))),
      h("div", { class: "bottom" },
        h("button", { class: "btn sec", type: "button", onclick: () => { S.view = b.id; show("directions", "push"); }, html: icon("map") + `<span>${t("directions")}</span>` }),
        h("button", { class: "btn pri", type: "button", id: "done-btn", onclick: () => { S.tab = "bookings"; show("bookings", "reset"); tabbar(); } }, t("done"))));
  };

  SCREENS.directions = () => {
    const b = S.bookings.find((x) => x.id === S.view) || S.last, r = room(b.room);
    const idx = ROOMS.filter((x) => x.floor === r.floor).indexOf(r);
    const rooms = ROOMS.filter((x) => x.floor === r.floor);
    let boxes = "";
    rooms.forEach((x, i) => {
      const col = i % 2 === 0 ? 20 : 190, row = Math.floor(i / 2), y = 20 + row * 80;
      const me = x.id === r.id;
      boxes += `<rect x="${col}" y="${y}" width="130" height="62" rx="12" fill="${me ? "var(--tint)" : "var(--fill)"}"/><text x="${col + 65}" y="${y + 37}" text-anchor="middle" font-size="14" font-weight="600" fill="${me ? "var(--on-tint)" : "var(--label2)"}" font-family="-apple-system, sans-serif">${roomName(x)}</text>`;
    });
    const tr = rooms.indexOf(r), tx = tr % 2 === 0 ? 150 : 190, ty = 20 + Math.floor(tr / 2) * 80 + 31;
    const H = 20 + Math.ceil(rooms.length / 2) * 80 + 70;
    const map = `<svg viewBox="0 0 340 ${H}" role="img" aria-label="${t("way_t")}"><rect x="2" y="2" width="336" height="${H - 4}" rx="18" fill="none" stroke="var(--sep)"/>${boxes}
      <path d="M170 ${H - 34} V ${ty} H ${tx}" fill="none" stroke="var(--tint)" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"/>
      <circle cx="170" cy="${H - 30}" r="9" fill="var(--blue)"/><circle cx="170" cy="${H - 30}" r="15" fill="var(--blue)" opacity=".2"/>
      <text x="190" y="${H - 25}" font-size="13" fill="var(--label2)" font-family="-apple-system, sans-serif">${t("you")} · ${t("lift")}</text></svg>`;
    return h("section", { class: "screen" },
      navbar(t("way_t"), { back: true, solid: true }),
      h("div", { class: "scroll flow" },
        h("h1", { class: "large", style: "font-size:30px" }, roomName(r)),
        h("p", { class: "sub" }, t("way_s", { f: `${t("floor")} ${n(r.floor)}`, side: t(tr % 2 === 0 ? "left" : "right") })),
        h("div", { class: "card map", html: map })));
  };

  SCREENS.bookings = () => {
    let seg = S.bseg || "up";
    const list = h("div", {});
    const now = new Date();
    const groups = {
      up: () => S.bookings.filter((b) => b.status !== "cancelled" && b.status !== "pending" && new Date(b.end) > now).sort((a, b) => new Date(a.start) - new Date(b.start)),
      pending: () => S.bookings.filter((b) => b.status === "pending" && new Date(b.end) > now).sort((a, b) => new Date(a.start) - new Date(b.start)),
      past: () => S.bookings.filter((b) => b.status === "cancelled" || new Date(b.end) <= now).sort((a, b) => new Date(b.start) - new Date(a.start)),
    };
    const draw = () => {
      const items = groups[seg]();
      list.replaceChildren();
      if (!items.length) { list.append(h("div", { class: "card empty" }, t(seg === "pending" ? "no_alerts_s" : "no_meeting"))); return; }
      let day = null, grp = null;
      items.forEach((b) => {
        const d = dateLong(new Date(b.start));
        if (d !== day) { day = d; list.append(h("div", { class: "gtitle" }, d)); grp = h("div", { class: "group" }); list.append(grp); }
        grp.append(tlItem(b));
      });
    };
    const segEl = h("div", { class: "seg3" }, ...[["up", "upcoming"], ["pending", "pending"], ["past", "past"]].map(([k, lab]) => {
      const cnt = groups[k]().length;
      const b = h("button", { type: "button", "aria-pressed": String(k === seg) }, t(lab), k !== "past" && cnt ? h("span", { class: "n" }, n(cnt)) : null);
      b.onclick = () => { seg = S.bseg = k; segEl.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); haptic(); };
      return b;
    }));
    draw();
    const banner = S.banner ? h("div", { class: "banner", role: "status", html: icon("check") + `<span>${t(S.banner)}</span>` }) : null;
    S.banner = null;
    return h("section", { class: "screen" }, navbar(t("bookings_t")),
      h("div", { class: "scroll" }, band(t("bookings_t")), segEl, banner, list));
  };

  SCREENS.profile = () => {
    const mk = (opts, cur, fn) => h("div", { class: "seg", style: "width:150px" }, ...opts.map(([k, lab]) => h("button", { type: "button", "aria-pressed": String(k === cur), onclick: () => fn(k) }, lab)));
    const notif = h("label", { class: "switch" }, h("input", { type: "checkbox", checked: true }), h("span"));
    return h("section", { class: "screen" }, navbar(t("profile_t"), { back: true }),
      h("div", { class: "scroll" },
        band(t("profile_t")),
        h("div", { class: "card", style: "padding:16px;display:flex;gap:14px;align-items:center" }, h("span", { class: "avatar", style: "width:56px;height:56px;font-size:20px" }, S.lang === "ar" ? "س" : "SB"),
          h("div", {}, h("b", { style: "font-size:19px" }, `${t("rank")} ${t("name")}`), h("div", { class: "cs" }, `${t("unit")} · OM-40217`))),
        h("div", { class: "gtitle" }, t("language")),
        h("div", { class: "group" },
          h("div", { class: "cell ic" }, tile("globe", "var(--blue)"), h("div", { class: "cm" }, t("language")), mk([["en", "English"], ["ar", "العربية"]], S.lang, setLang)),
          h("div", { class: "cell ic" }, tile("hash", "var(--gray, #8e8e93)"), h("div", { class: "cm" }, t("numerals")), mk([["latn", "123"], ["arab", "١٢٣"]], S.nums, (k) => { S.nums = k; store.set("nums", k); rerender(); }))),
        h("div", { class: "gtitle" }, ""),
        h("div", { class: "group" },
          h("div", { class: "cell ic" }, tile("bell", "var(--orange)"), h("div", { class: "cm" }, t("notifications")), notif),
          h("div", { class: "cell ic" }, tile("info", "var(--teal)"), h("div", { class: "cm" }, h("div", {}, t("about")), h("div", { class: "cs" }, t("about_s"))))),
        h("div", { class: "gtitle" }, ""),
        h("div", { class: "group" }, h("button", { class: "cell", type: "button", style: "color:var(--red);justify-content:center", onclick: () => { S.signedIn = false; store.set("signedIn", false); app.querySelector(".tabbar")?.remove(); show("welcome", "reset"); } }, t("signout")))));
  };

  // ------------------------------------------------------------------ sign in: method chooser and authentication flows (all simulated in this demo)
  const MATCH = 47; // the number shown in Diwan and in Theqa, so the person can confirm it is the same request
  function grantAccess(method) { S.method = method; show("access", "push"); }
  function enterApp() { S.signedIn = true; store.set("signedIn", true); S.tab = "home"; show("home", "reset"); tabbar(); }
  const AUTH_ICON = {
    nfc: '<path d="M6 8.5a8 8 0 0 1 0 7M9.5 6a12 12 0 0 1 0 12M13 3.5a16 16 0 0 1 0 17"/><rect x="15.5" y="7" width="5" height="10" rx="1.2"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><rect x="5" y="8" width="4.5" height="3.6" rx=".8"/><path d="M12 9h6.5M12 12h4.5M5 15.5h13.5"/>',
    theqa: '<path d="M12 3.2 5 6v5.6c0 4.3 3 7.6 7 9.2 4-1.6 7-4.9 7-9.2V6z"/><path d="m9 12 2.2 2.2L15.3 10"/>',
    apple: '<path d="M15.6 12.6c0-2 1.6-3 1.7-3.1-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7a3.9 3.9 0 0 0-3.3 2c-1.4 2.5-.4 6.1 1 8.1.7 1 1.5 2 2.5 2s1.4-.6 2.6-.6 1.5.6 2.6.6 1.7-1 2.4-2c.7-1.1 1-2.2 1-2.3 0 0-2-.8-2-3.1zM13.7 6.6c.5-.7.9-1.6.8-2.6-.8 0-1.8.5-2.4 1.2-.5.6-1 1.5-.8 2.5.9.1 1.8-.4 2.4-1.1z" fill="currentColor" stroke="none"/>',
    google: '<path d="M20.5 12.2c0-.6-.1-1.2-.2-1.8H12v3.4h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.6-3.9 2.6-6.5z" fill="#4285F4" stroke="none"/><path d="M12 21c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8h-3v2.3A9 9 0 0 0 12 21z" fill="#34A853" stroke="none"/><path d="M6.9 13.7a5.4 5.4 0 0 1 0-3.4V8H3.9a9 9 0 0 0 0 8z" fill="#FBBC05" stroke="none"/><path d="M12 6.6c1.3 0 2.5.5 3.5 1.4l2.6-2.6A9 9 0 0 0 3.9 8l3 2.3C7.6 8.2 9.6 6.6 12 6.6z" fill="#EA4335" stroke="none"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    face: I.face,
    qr: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1.2"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1.2"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 18.5v2M18.5 14h2"/>',
    bell: I.bell,
  };
  const aicon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AUTH_ICON[k]}</svg>`;

  // --- 1. Civil ID card over NFC, in the style of the iOS "Ready to Scan" sheet
  function nfcSheet(method) {
    const how = typeof method === "string" ? method : "m_civil";
    sheet((close) => {
      const art = h("div", { class: "nfc-art", "data-state": "ready", "aria-hidden": "true", html:
        '<div class="nfc-phone"><i></i></div><div class="nfc-waves"><span></span><span></span><span></span></div>' +
        `<div class="nfc-card"><div class="chip"></div><b>${S.lang === "ar" ? "البطاقة الشخصية" : "Civil ID"}</b><small>${S.lang === "ar" ? "سلطنة عُمان" : "Sultanate of Oman"}</small><div class="lines"><i></i><i></i></div></div>` +
        '<svg class="nfc-ring" viewBox="0 0 60 60"><circle cx="30" cy="30" r="26"/></svg>' +
        '<div class="nfc-ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div>' });
      const title = h("h3", { class: "nfc-title" }, t("nfc_ready"));
      const msg = h("p", { class: "nfc-msg", role: "status" }, t("nfc_hold"));
      const timers = [];
      const stop = () => { timers.forEach(clearTimeout); close(); };
      timers.push(setTimeout(() => { art.dataset.state = "reading"; title.textContent = t("nfc_reading"); msg.textContent = t("nfc_hold"); haptic(); }, 2300));
      timers.push(setTimeout(() => { art.dataset.state = "ok"; title.textContent = t("nfc_ok"); msg.textContent = `${t("rank")} ${t("name")} · 12345678`; haptic(); }, 3900));
      timers.push(setTimeout(() => { close(); setTimeout(() => grantAccess(how), 380); }, 5000));
      return h("div", { class: "nfc-sheet" }, title, art, msg, h("button", { class: "btn gray", type: "button", onclick: stop }, t("nfc_cancel")));
    });
  }

  // --- 2a. Theqa by QR code
  SCREENS.theqaQr = () => {
    const left = h("span", {}, "");
    const status = h("div", { class: "wait", role: "status" }, h("i", { class: "spin" }), h("span", {}, t("waiting")));
    let s = 120;
    const tick = () => { left.textContent = t("expires", { s: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` }); };
    tick();
    const iv = setInterval(() => { s = s > 0 ? s - 1 : 120; tick(); if (!document.body.contains(left)) clearInterval(iv); }, 1000);
    const approve = () => { clearInterval(iv); status.replaceChildren(h("span", { class: "okdot", html: icon("check") }), h("span", {}, t("approved"))); status.classList.add("done"); haptic(); setTimeout(() => grantAccess("m_theqa_qr"), 900); };
    const auto = setTimeout(() => { if (document.body.contains(status)) approve(); }, 6500);
    return h("section", { class: "screen" },
      navbar(t("qr_t"), { back: true, onBack: () => { clearTimeout(auto); clearInterval(iv); back(); } }),
      h("div", { class: "scroll" },
        band(t("qr_t"), t("qr_s")),
        h("div", { class: "card qr-card" },
          h("div", { class: "qr-big", html: qrSvg("theqa-" + new Date().toDateString()) }),
          h("div", { class: "match" }, h("small", {}, t("match")), h("b", {}, n(MATCH))),
          h("p", { class: "cs", style: "text-align:center;margin:0" }, left)),
        h("ol", { class: "steps" }, h("li", {}, t("qr_step1")), h("li", {}, t("qr_step2")), h("li", {}, t("qr_step3"))),
        status),
      h("div", { class: "bottom" }, h("button", { class: "btn sec", type: "button", id: "qr-approved", onclick: () => { clearTimeout(auto); approve(); } }, t("i_approved"))));
  };

  // --- 2b. Theqa push notification after entering the civil ID number
  SCREENS.theqaPush = () => {
    const input = h("input", { class: "input civil", id: "civil-no", inputmode: "numeric", maxlength: 8, autocomplete: "off", value: "12345678", "aria-label": t("civil_no"), placeholder: t("civil_ph") });
    const area = h("div", {});
    const btn = h("button", { class: "btn pri", type: "button", id: "push-send" }, t("send_req"));
    btn.onclick = () => {
      if (!/^\d{8}$/.test(input.value)) { toast(t("civil_ph")); return; }
      btn.disabled = true; input.disabled = true; haptic();
      area.replaceChildren(h("div", { class: "card push-wait" }, h("div", { class: "match" }, h("small", {}, t("match")), h("b", {}, n(MATCH))),
        h("div", { class: "wait", role: "status" }, h("i", { class: "spin" }), h("span", {}, t("push_wait")))));
      setTimeout(() => { if (document.body.contains(area)) pushBanner(); }, 1800);
    };
    return h("section", { class: "screen" },
      navbar(t("push_t"), { back: true }),
      h("div", { class: "scroll" },
        band(t("push_t"), t("push_s")),
        h("label", { class: "gtitle", for: "civil-no", style: "display:block" }, t("civil_no")), input,
        h("p", { class: "gfoot" }, t("civil_hint")), area),
      h("div", { class: "bottom" }, btn));
  };
  function pushBanner() {
    const el = h("button", { class: "notif", type: "button", id: "notif" },
      h("span", { class: "notif-ic", html: aicon("theqa") }),
      h("div", { class: "cm" }, h("div", { class: "nt" }, h("b", {}, t("notif_app")), h("small", {}, t("notif_now"))), h("span", {}, t("notif_body", { m: n(MATCH) }))));
    app.append(el); haptic();
    requestAnimationFrame(() => el.classList.add("in"));
    const open = () => {
      el.classList.remove("in"); setTimeout(() => el.remove(), 400);
      sheet((close) => h("div", { class: "approve" },
        h("span", { class: "notif-ic big", html: aicon("theqa") }),
        h("h3", {}, t("approve_q")), h("p", { class: "cs" }, t("approve_s", { m: n(MATCH) })),
        h("div", { class: "match" }, h("small", {}, t("match")), h("b", {}, n(MATCH))),
        h("div", { class: "acts" },
          h("button", { class: "btn pri", type: "button", id: "push-approve", onclick: () => { close(); haptic(); setTimeout(() => grantAccess("m_theqa_push"), 380); } }, t("approve")),
          h("button", { class: "btn danger", type: "button", onclick: () => { close(); toast(t("denied")); back(); } }, t("deny")))));
    };
    el.onclick = open;
  }

  // ------------------------------------------------------------------ room types (Omani terms), importance, private meetings
  const TYPES = {
    sablah:   { icon: "sablah" },   // سبلة: traditional Omani gathering hall, seating along the walls
    majlis:   { icon: "majlis" },   // مجلس: sofas around a low table
    board:    { icon: "board" },    // قاعة اجتماعات: one long table
    briefing: { icon: "briefing" }, // قاعة إيجاز: rows facing a screen
    focus:    { icon: "focus" },    // حجرة: small room for 2 to 4
  };
  const ROOM_EXTRA = {
    nizwa: ["majlis", 1, 28], sohar: ["board", 1, 34], sur: ["focus", 1, 12], salalah: ["briefing", 7, 48], musandam: ["board", 1, 26],
    akhdar: ["sablah", 4, 90], bahla: ["focus", 1, 9], ibra: ["majlis", 2, 32], ibri: ["board", 1, 22], khasab: ["focus", 1, 12],
  };
  ROOMS.forEach((r) => { const x = ROOM_EXTRA[r.id] || ["board", 1, 20]; r.type = x[0]; r.tables = x[1]; r.size = x[2]; });
  const TYPE_ICON = {
    sablah: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6 7h12M6 17h12M6 7v10M18 7v10"/><circle cx="12" cy="12" r="1.6"/>',
    majlis: '<path d="M4 9v9h16V9"/><path d="M4 9a2 2 0 0 1 4 0v5h8V9a2 2 0 0 1 4 0"/><rect x="10" y="15.5" width="4" height="2.5" rx=".6"/>',
    board: '<rect x="5" y="9" width="14" height="6" rx="3"/><path d="M7 6v1.5M12 6v1.5M17 6v1.5M7 16.5V18M12 16.5V18M17 16.5V18"/>',
    briefing: '<path d="M20 5v14"/><path d="M4 7h8M4 12h8M4 17h8"/><path d="M15 9.5 17.5 12 15 14.5"/>',
    focus: '<circle cx="12" cy="12" r="3.5"/><circle cx="12" cy="5.5" r="1.3"/><circle cx="12" cy="18.5" r="1.3"/><circle cx="5.5" cy="12" r="1.3"/><circle cx="18.5" cy="12" r="1.3"/>',
    seat: '<path d="M7 11V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5"/><rect x="5" y="11" width="14" height="5" rx="1.5"/><path d="M7 16v4M17 16v4"/>',
    table: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M6 12v8M18 12v8"/>',
    area: '<path d="M4 4h16v16H4z"/><path d="M4 9h3M9 4v3M20 15h-3M15 20v-3"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    star: '<path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.6 9.7l5.8-.8z"/>',
    finger: '<path d="M12 11v3.5a6 6 0 0 1-1.2 3.6"/><path d="M8.6 11a3.4 3.4 0 0 1 6.8 0v2.2a9 9 0 0 1-.9 3.9"/><path d="M5.8 15.3A9 9 0 0 1 5.4 12a6.6 6.6 0 0 1 11.5-4.4"/><path d="M18.3 10.2c.2.6.3 1.2.3 1.8v.9"/><path d="M8 5.4A8.9 8.9 0 0 1 12 4.5c1.6 0 3 .4 4.3 1.1"/><path d="M17.6 15.6c-.2 1.2-.5 2.3-1 3.3"/><path d="M8.6 19.5a10 10 0 0 0 .9-2"/>',
    sim: '<path d="M7 3h7l4 4v14H7z"/><rect x="9.5" y="11" width="6" height="6" rx="1"/><path d="M12.5 11v6M9.5 14h6"/>',
  };
  const ticon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TYPE_ICON[k]}</svg>`;
  const typeName = (r) => t("type_" + r.type);
  function roomStats(r) {
    return h("div", { class: "rstats" },
      h("span", { class: "rtype t-" + r.type, html: ticon(r.type) + `<b>${typeName(r)}</b>` }),
      h("span", { html: ticon("seat") + `${n(r.cap)} ${t("seats")}` }),
      h("span", { html: ticon("table") + `${n(r.tables)} ${t(r.tables === 1 ? "table1" : "tables")}` }),
      h("span", { html: ticon("area") + `${n(r.size)} ${t("sqm")}` }));
  }
  // Layout drawings per room type (top-down), in the design's teal and gold
  function roomPic(r) {
    const W = 300, H = 96, T = "#187373", G = "#d0b26c", bg = "#e3efed";
    let s = `<rect width="${W}" height="${H}" fill="${bg}"/>`;
    const chair = (x, y) => `<rect x="${x - 6}" y="${y - 6}" width="12" height="12" rx="4" fill="${T}" fill-opacity=".55"/>`;
    if (r.type === "board") {
      const n2 = Math.min(Math.ceil(r.cap / 2), 8), w = 40 + n2 * 22, x0 = (W - w) / 2;
      s += `<rect x="${x0}" y="38" width="${w}" height="20" rx="10" fill="#fff" stroke="${T}" stroke-opacity=".35"/>`;
      for (let i = 0; i < n2; i++) { const x = x0 + 22 + i * 22; s += chair(x, 26) + chair(x, 70); }
    } else if (r.type === "majlis") {
      s += `<path d="M90 20h120v14H104v42H90zM210 20h0" fill="${G}" fill-opacity=".55"/><rect x="196" y="20" width="14" height="56" fill="${G}" fill-opacity=".55"/><rect x="90" y="62" width="120" height="14" rx="4" fill="${G}" fill-opacity=".55"/>`;
      s += `<rect x="128" y="40" width="44" height="18" rx="4" fill="#fff" stroke="${T}" stroke-opacity=".35"/>`;
    } else if (r.type === "sablah") {
      s += `<rect x="40" y="10" width="220" height="76" rx="6" fill="none" stroke="${G}" stroke-opacity=".7" stroke-width="12"/>`;
      [[100, 48], [150, 48], [200, 48], [125, 48]].slice(0, Math.min(r.tables, 3)).forEach(([x], i) => { s += `<rect x="${x + i * 6 - 12}" y="40" width="26" height="16" rx="3" fill="#fff" stroke="${T}" stroke-opacity=".35"/>`; });
    } else if (r.type === "briefing") {
      s += `<rect x="250" y="20" width="8" height="56" rx="2" fill="${T}" fill-opacity=".8"/>`;
      for (let row = 0; row < 3; row++) for (let c = 0; c < 3; c++) { const x = 70 + c * 52, y = 22 + row * 26; s += `<rect x="${x}" y="${y}" width="34" height="9" rx="2" fill="#fff" stroke="${T}" stroke-opacity=".35"/>` + chair(x + 17 - 22, y + 4.5).replace('rx="4"', 'rx="3"'); }
    } else {
      s += `<circle cx="150" cy="48" r="18" fill="#fff" stroke="${T}" stroke-opacity=".35"/>` + chair(150, 18) + chair(150, 78) + chair(118, 48) + (r.cap > 3 ? chair(182, 48) : "");
    }
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;
  }

  const PRIO = { 1: { k: "p_routine", c: "#187373" }, 2: { k: "p_important", c: "#9a7428" }, 3: { k: "p_critical", c: "#7a1f2b" } };
  function stars(p, big) {
    const P = PRIO[p] || PRIO[1];
    return h("span", { class: "prio" + (big ? " big" : ""), style: `--pc:${P.c}`, title: t(P.k), html:
      [1, 2, 3].map((i) => `<i class="${i <= p ? "on" : ""}" style="animation-delay:${i * 70}ms">${ticon("star")}</i>`).join("") + `<b>${t(P.k)}</b>` });
  }
  function prioPicker(cur, onPick) {
    const el = h("div", { class: "prio-pick", role: "radiogroup", "aria-label": t("importance") });
    [1, 2, 3].forEach((p) => {
      const b = h("button", { type: "button", role: "radio", "aria-checked": String(p === cur), style: `--pc:${PRIO[p].c}` },
        h("span", { class: "st", html: [1, 2, 3].map((i) => `<i class="${i <= p ? "on" : ""}">${ticon("star")}</i>`).join("") }), h("b", {}, t(PRIO[p].k)));
      b.onclick = () => { el.querySelectorAll("button").forEach((x) => x.setAttribute("aria-checked", String(x === b))); onPick(p); haptic(); };
      el.append(b);
    });
    return el;
  }
  // Someone else's private, critical meeting, so the demo shows how restricted rooms look
  const OTHERS = (() => { const n0 = new Date(); const s0 = new Date(n0); s0.setMinutes(n0.getMinutes() < 30 ? 0 : 30, 0, 0); s0.setMinutes(s0.getMinutes() - 30);
    const tm = startOfDay(addMin(n0, 1440)); tm.setHours(9);
    return [{ room: "musandam", start: s0, end: addMin(s0, 150), private: true, priority: 3 }, { room: "musandam", start: tm, end: addMin(tm, 150), private: true, priority: 3 }]; })();
  const otherBusy = (r, s, e) => OTHERS.find((o) => o.room === r.id && o.start < e && o.end > s);

  // ------------------------------------------------------------------ sign in: THEQA (gov.om style), civil ID, service number, PKI fallback
  SCREENS.signin = () => h("section", { class: "screen" },
    navbar(t("auth_t"), { back: true }),
    h("div", { class: "scroll" },
      band(t("auth_t"), t("auth_s"), h("p", { class: "kicker", lang: "ar" }, "حيّاك الله")),
      h("div", { class: "auth" },
        h("div", { class: "theqa-card" },
          h("div", { class: "tq-head" },
            h("span", { class: "tq-ic", html: ticon("finger") }),
            h("div", { class: "cm" }, h("b", {}, t("theqa_name")), h("span", {}, t("theqa_sub"))),
            h("span", { class: "tq-new" }, t("new_"))),
          h("p", {}, t("theqa_desc")),
          h("div", { class: "tq-sec", html: ticon("lock") + `<span>${t("secured")}</span>` }),
          h("button", { class: "btn tq-btn", type: "button", id: "m-theqa", onclick: theqaSheet, html: `<span>${t("theqa_btn")}</span><span class="arr" aria-hidden="true">${S.lang === "ar" ? "←" : "→"}</span>` })),
        h("p", { class: "tq-trouble" }, t("trouble") + " ", h("button", { type: "button", class: "link", id: "m-pki", onclick: () => show("pki", "push") }, t("pki_link"))),
        h("div", { class: "or" }, h("span", {}, t("or_with"))),
        h("button", { class: "auth-hero", type: "button", id: "m-civil", onclick: () => nfcSheet("m_civil") },
          h("span", { class: "auth-ic gold", html: aicon("nfc") }),
          h("div", { class: "cm" }, h("b", {}, t("civil_t")), h("span", {}, t("civil_s"))), chev()),
        h("button", { class: "auth-row", type: "button", id: "m-svc", onclick: () => show("svc", "push") },
          h("span", { class: "auth-ic", html: aicon("face") }), h("div", { class: "cm" }, h("b", {}, t("svc_t")), h("span", {}, "OM-40217")), chev()),
        h("p", { class: "gfoot", style: "text-align:center;margin-top:10px" }, t("demo_note")))));

  function theqaSheet() {
    sheet((close) => h("div", { class: "how" },
      h("span", { class: "tq-ic big", html: ticon("finger") }),
      h("h3", {}, t("theqa_how")),
      h("button", { class: "auth-row", type: "button", id: "m-theqa-qr", onclick: () => { close(); setTimeout(() => show("theqaQr", "push"), 300); } },
        h("span", { class: "auth-ic", html: aicon("qr") }), h("div", { class: "cm" }, h("b", {}, t("theqa_qr")), h("span", {}, t("qr_s"))), chev()),
      h("button", { class: "auth-row", type: "button", id: "m-theqa-push", onclick: () => { close(); setTimeout(() => show("theqaPush", "push"), 300); } },
        h("span", { class: "auth-ic", html: aicon("bell") }), h("div", { class: "cm" }, h("b", {}, t("theqa_push")), h("span", {}, t("push_short"))), chev())));
  }

  SCREENS.pki = () => h("section", { class: "screen" },
    navbar(t("pki_t"), { back: true }),
    h("div", { class: "scroll" },
      band(t("pki_t"), t("pki_s")),
      h("div", { class: "auth" },
        h("button", { class: "auth-row", type: "button", id: "pki-card", onclick: () => nfcSheet("m_pki_card") },
          h("span", { class: "auth-ic", html: aicon("card") }), h("div", { class: "cm" }, h("b", {}, t("pki_card")), h("span", {}, t("pki_card_s"))), chev()),
        h("button", { class: "auth-row", type: "button", id: "pki-sim", onclick: () => show("pkiSim", "push") },
          h("span", { class: "auth-ic", html: ticon("sim") }), h("div", { class: "cm" }, h("b", {}, t("pki_sim")), h("span", {}, t("pki_sim_s"))), chev()),
        h("p", { class: "gfoot" }, t("pki_note")))));

  SCREENS.pkiSim = () => {
    const num = h("input", { class: "input", id: "pki-no", inputmode: "tel", value: "9123 4567", "aria-label": t("pki_phone") });
    const btn = h("button", { class: "btn pri", type: "button", id: "pki-send" }, t("pki_send"));
    btn.onclick = () => { btn.disabled = true; haptic(); setTimeout(simPrompt, 900); };
    return h("section", { class: "screen" },
      navbar(t("pki_sim"), { back: true }),
      h("div", { class: "scroll" },
        band(t("pki_sim"), t("pki_sim_s")),
        h("label", { class: "gtitle", for: "pki-no", style: "display:block" }, t("pki_phone")),
        h("div", { class: "phone-row", dir: "ltr" }, h("span", { class: "cc" }, "+968"), num)),
      h("div", { class: "bottom" }, btn));
  };
  function simPrompt() {
    const dots = h("div", { class: "pin", dir: "ltr" }, ...Array.from({ length: 6 }, () => h("i")));
    const ok = h("button", { type: "button", id: "sim-ok", disabled: true }, t("sim_ok"));
    const box = h("div", { class: "alert-box", role: "alertdialog", "aria-label": t("sim_t") },
      h("b", {}, t("sim_t")), h("p", {}, t("sim_q")), dots,
      h("div", { class: "ab" }, h("button", { type: "button", onclick: () => { wrap.remove(); back(); } }, t("cancel")), ok));
    const wrap = h("div", { class: "alert-bg" }, box);
    app.append(wrap);
    [...dots.children].forEach((d, i) => setTimeout(() => { d.classList.add("on"); haptic(); }, 500 + i * 160));
    setTimeout(() => { ok.disabled = false; }, 500 + 6 * 160);
    ok.onclick = () => { wrap.remove(); grantAccess("m_pki_sim"); };
  }

  // ------------------------------------------------------------------ private meeting details: hidden until Face ID
  function privateBlock(b) {
    const wrap = h("div", { class: "redact" },
      h("div", { class: "rd-head", html: ticon("lock") + `<b>${t("restricted")}</b>` }),
      h("div", { class: "rd-lines", "aria-hidden": "true" }, h("i"), h("i"), h("i")),
      h("p", {}, t("redacted_hint")));
    const btn = h("button", { class: "btn sec", type: "button", id: "reveal", html: icon("face") + `<span>${t("reveal")}</span>` });
    btn.onclick = () => {
      btn.classList.add("scan"); haptic();
      setTimeout(() => {
        wrap.replaceChildren(h("div", { class: "rd-head", html: ticon("lock") + `<b>${t("restricted")}</b>` }),
          h("div", { class: "rd-open" }, h("b", {}, (S.lang === "ar" ? b.title_ar : b.title) || t("private_title")), h("span", {}, `${n(b.people || 0)} ${t("people_n")} · ${t("rd_only")}`)));
        haptic();
      }, 1000);
    };
    wrap.append(btn);
    return wrap;
  }

  // --- access granted
  SCREENS.access = () => h("section", { class: "screen" },
    h("div", { class: "scroll" },
      band(t("access_t"), t("access_s", { n: `${t("rank")} ${t("name")}` }), h("div", { class: "seal", html: '<svg viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 15.5 5.5 5.5L23 9.5"/></svg>' }), "center"),
      h("div", { class: "card access" },
        h("div", { class: "cell" }, h("span", { class: "cs" }, t("via", { m: t(S.method || "m_svc") }))),
        h("div", { class: "cell" }, h("div", { class: "cm cs" }, t("role")), h("b", {}, t("role_v"))),
        h("div", { class: "perms" }, h("small", {}, t("perms")),
          ...["p1", "p2", "p3"].map((k) => h("div", { class: "pm ok", html: icon("check") + `<span>${t(k)}</span>` })),
          h("div", { class: "pm no", html: icon("secure") + `<span>${t("p4")}</span>` })))),
    h("div", { class: "bottom" }, h("button", { class: "btn pri", type: "button", id: "access-go", onclick: enterApp }, t("continue_"))));

  // ------------------------------------------------------------------ boot
  document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === "ar" ? "rtl" : "ltr";
  document.title = t("app");
  renderGuide();
  langButton();
  if (S.signedIn) { show("home", "reset"); tabbar(); } else show("welcome", "reset");
})();
