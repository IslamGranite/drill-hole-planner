(function () {
'use strict';
/* ================= text (English | Arabic) ================= */
const TX = {
title: ['Drill Hole Planner', 'مخطط آبار الحفر'],
lead: ['Plan exploration holes to test a dipping mineralized structure exposed in a trench: where to set the rig, how to drill (vertical or inclined), where to start and stop coring, and what it costs. Works offline.',
       'تخطيط آبار استكشافية لاختبار نطاق تمعدن مائل مكشوف في خندق: أين توضع ماكينة الحفر، وكيف يُحفر البئر (رأسيًا أو مائلًا)، ومن أين يبدأ الحفر اللبّي وأين ينتهي، وكم التكلفة. يعمل دون إنترنت.'],
xlsx: ['Export to Excel', 'تصدير إلى Excel'], save: ['Save project', 'حفظ المشروع'], open: ['Open project', 'فتح مشروع'], print: ['Print / PDF', 'طباعة / PDF'], undo: ['Undo', 'تراجع'], example: ['Load example', 'تحميل مثال'],
s1: ['Exposure: where the structure crops out', 'المكشف: موضع ظهور النطاق على السطح'],
s1n: ['The point where the hanging-wall contact of the mineralized zone crosses the trench.', 'النقطة التي يقطع فيها حدُّ الحائط المعلق لنطاق التمعدن الخندقَ.'],
name: ['Trench / exposure name', 'اسم الخندق / المكشف'], latlon: ['Latitude / longitude', 'خط العرض / خط الطول'],
lat: ['Latitude', 'خط العرض'], lon: ['Longitude', 'خط الطول'], zone: ['Zone', 'النطاق'], hemi: ['Hemisphere', 'نصف الكرة'], north: ['North', 'شمالي'], south: ['South', 'جنوبي'],
east: ['Easting (m)', 'الشرقيات (م)'], northing: ['Northing (m)', 'الشماليات (م)'], elev: ['Elevation (m)', 'المنسوب (م)'],
azref: ['Azimuth reference (true, magnetic or grid north)', 'مرجع السمت (حقيقي أو مغناطيسي أو شمال الشبكة)'], tn: ['True north', 'الشمال الحقيقي'], mn: ['Magnetic north', 'الشمال المغناطيسي'], gn: ['Grid north', 'شمال الشبكة'],
decl: ['Magnetic declination (°, east +)', 'الانحراف المغناطيسي (°، الشرق +)'],
convTxt: ['= UTM zone {z}{h}, {e} E, {n} N · grid convergence {c}° · azimuths from {r}', '= UTM نطاق {z}{h}، {e} شرقًا، {n} شمالًا · تقارب الشبكة {c}° · السمت من {r}'],
s2: ['Mineralized structure (from the trench)', 'نطاق التمعدن (من قياسات الخندق)'],
dip: ['Dip δ (°)', 'زاوية الميل δ (°)'], dd: ['Dip direction (°)', 'اتجاه الميل (°)'], t: ['True thickness of the zone (m)', 'السمك الحقيقي للنطاق (م)'],
haloHW: ['Alteration halo, hanging-wall side (m)', 'هالة التغاير جهة الحائط المعلق (م)'], haloFW: ['Alteration halo, footwall side (m)', 'هالة التغاير جهة الحائط السفلي (م)'],
dDip: ['Dip uncertainty at depth (± °)', 'عدم اليقين في الميل مع العمق (± °)'],
dDipN: ['A dip measured in a trench may change at depth; the core window is widened to cover δ ± this value. Use 0 for none.', 'قد يتغير الميل المقاس في الخندق مع العمق، لذلك تُوسَّع نافذة الحفر اللبّي لتغطي δ ± هذه القيمة. أدخل 0 لإلغائها.'],
s3: ['How will you drill?', 'طريقة الحفر'],
tyV: ['Vertical holes only', 'آبار رأسية فقط'], tyVs: ['No rig for angled drilling', 'لا تتوافر ماكينة للحفر المائل'],
tyI: ['Inclined (oriented) holes', 'آبار مائلة (موجّهة)'], tyIs: ['Better intersection angle', 'زاوية تقاطع أفضل'],
tyVn: ['A vertical hole is collared on the hanging-wall side, at D·cot δ from the exposure, and cuts the structure at β = 90° − δ. On steep structures the angle is small and the core intercept long; the planner shows the effect.', 'يوضع البئر الرأسي جهة الحائط المعلق على بعد D·cot δ من المكشف، ويقطع النطاق بزاوية β = 90° − δ. في النطاقات شديدة الميل تكون الزاوية صغيرة وطول التقاطع كبيرًا، ويوضح البرنامج ذلك.'],
tyIn: ['The hole is drilled towards the footwall, normally from the hanging-wall side on the section line.', 'يُحفر البئر باتجاه الحائط السفلي، عادةً من جهة الحائط المعلق على خط القطاع.'],
inc: ['Inclination i (° below horizontal)', 'ميل البئر i (° أسفل الأفقي)'], holeAz: ['Hole direction', 'اتجاه البئر'],
fromHW: ['From the hanging wall', 'من جهة الحائط المعلق'], fromFW: ['From the footwall', 'من جهة الحائط السفلي'], custom: ['Custom azimuth', 'سمت آخر'], azC: ['Azimuth (°)', 'السمت (°)'],
rig: ['Rig position', 'موضع ماكينة الحفر'], pmSlope: ['Same ground as the exposure', 'نفس سطح المكشف'], pmPad: ['Pad at its own elevation', 'منصة بمنسوب مختلف'], pmFix: ['Surveyed pad position', 'منصة محددة الموقع'],
pmSlopeN: ['The collar is placed on a ground surface through the exposure with the slope you give.', 'توضع فوهة البئر على سطح أرض يمر بالمكشف بالانحدار المُدخل.'],
pmPadN: ['Give the elevation of each rig pad: use this where the flat ground is lower (or higher) than the exposure.', 'أدخل منسوب منصة كل بئر: يُستخدم عندما تكون الأرض المستوية أخفض (أو أعلى) من المكشف.'],
pmFixNv: ['Give the surveyed position and elevation of each pad: the planner gives the depth at which a vertical hole from it cuts the structure.', 'أدخل الموقع المساحي ومنسوب كل منصة: يحسب البرنامج العمق الذي يقطع عنده البئر الرأسي النطاق.'],
pmFixNi: ['Give the surveyed position of each pad and the target depth: the planner gives the azimuth and inclination needed.', 'أدخل الموقع المساحي لكل منصة والعمق المستهدف: يحسب البرنامج السمت والميل اللازمين.'],
g: ['Ground slope (°, + rising in the dip direction)', 'انحدار الأرض (°، + صاعد في اتجاه الميل)'],
s4: ['Holes and target depths', 'الآبار والأعماق المستهدفة'],
s4n: ['Target depth D: vertical depth below the exposure at which the hole should cut the hanging-wall contact. Offset: distance along strike from the trench section, + towards azimuth {s}°.', 'العمق المستهدف D: العمق الرأسي أسفل المكشف الذي يقطع عنده البئر حدَّ الحائط المعلق. الإزاحة: المسافة على امتداد المضرب من قطاع الخندق، + باتجاه السمت {s}°.'],
s4nf: ['Enter each pad position. The structure is assumed to continue along strike with the same attitude.', 'أدخل موقع كل منصة. يُفترض استمرار النطاق على امتداد المضرب بنفس الوضع.'],
gen: ['Quick: test several depths', 'سريع: اختبار عدة أعماق'], from: ['From (m)', 'من (م)'], to: ['To (m)', 'إلى (م)'], step: ['Every (m)', 'كل (م)'],
offs: ['Sections along strike (m)', 'قطاعات على امتداد المضرب (م)'], genBtn: ['Create holes', 'إنشاء الآبار'], addHole: ['+ Hole', '+ بئر'],
hName: ['Hole', 'البئر'], hD: ['D (m)', 'D (م)'], hDp: ['Depth below pad (m)', 'العمق أسفل المنصة (م)'], hDe: ['Target elev. (m)', 'منسوب الهدف (م)'],
dref: ['Target depth measured from', 'يُقاس العمق المستهدف من'], drExp: ['The exposure', 'منسوب المكشف'], drPad: ['The rig pad (collar)', 'منصة الحفر (فوهة البئر)'], drElev: ['Target elevation', 'منسوب الهدف مباشرة'],
s4nPad: ['Target: vertical depth below the rig pad (collar) at which the hole should cut the hanging-wall contact.', 'الهدف: العمق الرأسي أسفل منصة الحفر (فوهة البئر) الذي يقطع عنده البئر حدَّ الحائط المعلق.'],
s4nElev: ['Target: elevation (m above sea level) at which the hole should cut the hanging-wall contact.', 'الهدف: المنسوب (م فوق سطح البحر) الذي يقطع عنده البئر حدَّ الحائط المعلق.'],
s4nLow: ['The pads are up to {h} m lower than the exposure: measured from the exposure, a target must be deeper than {h} m. Choose “The rig pad” above to enter depths below the pad.', 'المنصات أخفض من المكشف بما يصل إلى {h} م: إذا قيس العمق من المكشف يجب أن يزيد الهدف على {h} م. اختر «منصة الحفر» أعلاه لإدخال العمق أسفل المنصة.'], hPz: ['Pad elev. (m)', 'منسوب المنصة (م)'], hOff: ['Offset (m)', 'الإزاحة (م)'],
hE: ['Easting', 'الشرقيات'], hN: ['Northing', 'الشماليات'], del: ['Remove', 'حذف'], pick: ['Show', 'عرض'],
s5: ['Core only where it matters', 'الحفر اللبّي داخل نطاق التمعدن فقط'],
mHyb: ['Percussion + core window', 'دقّي + نافذة لبّية'], mCore: ['Core the whole hole', 'لبّي للبئر كله'], mPerc: ['Percussion only', 'دقّي فقط'],
mHybN: ['Percussion (non-core) drilling from the collar to just above the alteration halo; core through the halo, the mineralized zone and the halo beyond, plus a safety margin; then the hole may be extended. This saves most of the coring cost when the zone is thin.', 'حفر دقّي (غير لبّي) من فوهة البئر حتى ما قبل هالة التغاير، ثم حفر لبّي خلال الهالة ونطاق التمعدن والهالة التالية مع هامش أمان، ثم يمكن تمديد البئر. يوفّر هذا معظم تكلفة الحفر اللبّي عندما يكون النطاق محدود السمك.'],
mCoreN: ['The whole hole is cored: highest cost, full geological record.', 'يُحفر البئر كله لبّيًا: أعلى تكلفة، وسجل جيولوجي كامل.'],
mPercN: ['Percussion only: cheapest; the zone is sampled as chips and logged with down-hole gamma.', 'حفر دقّي فقط: الأقل تكلفة، ويُعيَّن النطاق من الفتات والتسجيل الإشعاعي (gamma) داخل البئر.'],
margin: ['Safety margin before and after (m, along the hole)', 'هامش أمان قبل وبعد (م، على طول البئر)'], tail: ['Extend past the core window (m)', 'تمديد بعد نافذة اللبّ (م)'],
tailM: ['Extension drilled by', 'التمديد بطريقة'], perc: ['Percussion', 'دقّي'], core: ['Core', 'لبّي'],
costs: ['Drilling costs (optional)', 'تكاليف الحفر (اختياري)'], cur: ['Currency', 'العملة'], cPerc: ['Percussion per m', 'الدقّي للمتر'], cCore: ['Core per m', 'اللبّي للمتر'], cHole: ['Per hole (pad, move)', 'لكل بئر (منصة ونقل)'],
costN: ['Example rates only: enter your contract rates.', 'أرقام مثال فقط: أدخل أسعار التعاقد الفعلية.'],
res: ['Results', 'النتائج'], kHoles: ['holes planned', 'آبار مخططة'], kTotal: ['total drilling', 'إجمالي الحفر'], kCore: ['core ({p}% of drilling)', 'لبّي ({p}% من الحفر)'], kPerc: ['percussion', 'دقّي'],
kCost: ['estimated cost', 'التكلفة التقديرية'], kSave: ['saved vs coring everything ({p}%)', 'التوفير مقارنة باللبّي الكامل ({p}%)'],
m: ['m', 'م'],
capS: ['Vertical section across strike (looking towards {s}°), no vertical exaggeration. All holes are projected onto it; down dip is to the right.', 'قطاع رأسي عمودي على المضرب (بالنظر نحو {s}°)، دون مبالغة رأسية. جميع الآبار مسقطة عليه؛ اتجاه الميل إلى اليمين.'],
exposure: ['exposure', 'المكشف'], hw: ['hanging wall', 'الحائط المعلق'], fw: ['footwall', 'الحائط السفلي'],
detH: ['Hole {h}', 'البئر {h}'], collar: ['Collar', 'فوهة البئر'], fromExp: ['{d} m from the exposure, bearing {b}°', 'على بعد {d} م من المكشف، اتجاه {b}°'],
dir: ['Direction', 'الاتجاه'], vertical: ['Vertical', 'رأسي'], azinc: ['{a}° / −{i}°', '{a}° / −{i}°'],
percInt: ['Percussion', 'حفر دقّي'], coreInt: ['Core', 'حفر لبّي'], zoneAt: ['Zone expected (along hole)', 'النطاق المتوقع (على طول البئر)'], zoneDepth: ['vertical depth below the collar {a}–{b} m', 'عمق رأسي أسفل الفوهة {a}–{b} م'],
eoh: ['End of hole', 'نهاية البئر'], beta: ['Intersection angle β', 'زاوية التقاطع β'], lc: ['Intercept / true thickness', 'طول التقاطع / السمك الحقيقي'], cost: ['Cost', 'التكلفة'],
none: ['none', 'لا يوجد'], logH: ['Drilling log', 'سجل الحفر المتوقع'],
hostHW: ['Host rock (hanging wall)', 'صخر مضيف (حائط معلق)'], hostFW: ['Host rock (footwall)', 'صخر مضيف (حائط سفلي)'], halo: ['Alteration halo', 'هالة التغاير'], ore: ['Mineralized zone', 'نطاق التمعدن'],
lgPerc: ['percussion', 'دقّي'], lgCore: ['core', 'لبّي'],
tabH: ['All holes', 'كل الآبار'], tabN: ['Click a row to show the hole. Lengths along the hole from the collar.', 'اضغط على صف لعرض البئر. الأطوال مقاسة على طول البئر من الفوهة.'],
thHole: ['Hole', 'البئر'], thOff: ['Offset (m)', 'الإزاحة (م)'], thD: ['Target depth (m): below exposure / below collar', 'العمق المستهدف (م): أسفل المكشف / أسفل الفوهة'], xDe: ['Target depth below exposure (m)', 'العمق المستهدف أسفل المكشف (م)'], xDc: ['Target depth below collar (m)', 'العمق المستهدف أسفل الفوهة (م)'], xTz: ['Target elevation (m)', 'منسوب الهدف (م)'], xDref: ['Depth entered from', 'العمق مُدخل من'], thCol: ['Collar from exposure', 'الفوهة من المكشف'], thE: ['Collar E', 'الشرقيات'], thN: ['Collar N', 'الشماليات'], thZ: ['Elev. (m)', 'المنسوب (م)'],
thDir: ['Azimuth / dip', 'السمت / الميل'], thPerc: ['Percussion (m)', 'دقّي (م)'], thCore: ['Core from–to (m)', 'اللبّي من–إلى (م)'], thZone: ['Zone at (m)', 'النطاق عند (م)'], thB: ['β (°)', 'β (°)'], thLc: ['Intercept (m)', 'التقاطع (م)'], thEoh: ['End of hole (m)', 'نهاية البئر (م)'], thCost: ['Cost', 'التكلفة'],
total: ['Total', 'الإجمالي'],
mth: ['Method', 'طريقة الحساب'],
mthN: ['The planner works in three dimensions: the hanging-wall contact is a plane through the exposure with the given dip and dip direction, and the footwall contact is parallel to it at the true thickness. Each hole is intersected with both planes; the core window is the earliest entry and latest exit for dips δ ± Δδ, widened by the alteration halo (true width ÷ sin β) and the safety margin. Coordinates: WGS 84 / UTM. Survey each hole after drilling and recompute.',
       'يعمل البرنامج في ثلاثة أبعاد: حد الحائط المعلق مستوى يمر بالمكشف بالميل واتجاه الميل المُدخلين، وحد الحائط السفلي موازٍ له على بعد السمك الحقيقي. يُحسب تقاطع كل بئر مع المستويين؛ ونافذة اللبّ هي أبكر دخول وآخر خروج للميل δ ± Δδ، مُوسَّعة بهالة التغاير (السمك الحقيقي ÷ sin β) وهامش الأمان. الإحداثيات: WGS 84 / UTM. يُرجى مسح البئر بعد الحفر وإعادة الحساب.'],
foot: ['Drill Hole Planner 2.6 · based on Section 6.3 and Supplementary Material B of I. H. Azab, “A Critical Review of Granite-Hosted Uranium Mineralization in the Eastern Desert of Egypt and Its Exploration Implications”. Inputs stay on this computer.',
       'مخطط آبار الحفر 2.6 · مبني على القسم 6.3 والملحق B من مقالة: I. H. Azab, “A Critical Review of Granite-Hosted Uranium Mineralization in the Eastern Desert of Egypt and Its Exploration Implications”. تبقى البيانات على هذا الجهاز.'],
// warnings
lowBeta: ['β = {b}° (below 30°): the core runs along the structure; widths and grades will be poorly defined.', 'β = {b}° (أقل من 30°): يسير اللبّ موازيًا تقريبًا للنطاق، فيصعب تحديد السمك والرتبة.'],
vertLowBeta: ['Vertical hole on a steep structure: β = 90° − δ = {b}°. The zone is cut over {lc} m for {t} m true thickness (true thickness = intercept × sin β), and the cut depth is very sensitive to the dip.', 'بئر رأسي على نطاق شديد الميل: β = 90° − δ = {b}°. يُقطع النطاق على طول {lc} م لسمك حقيقي {t} م (السمك الحقيقي = طول التقاطع × sin β)، ويتأثر عمق القطع كثيرًا بتغير الميل.'],
midBeta: ['β = {b}° (below 45°): a low intersection angle.', 'β = {b}° (أقل من 45°): زاوية تقاطع منخفضة.'],
fwHole: ['Footwall-side hole: it cuts the footwall contact first; β = δ − i = {b}°. Prefer a hanging-wall pad along strike if one exists.', 'بئر من جهة الحائط السفلي: يقطع حد الحائط السفلي أولًا؛ β = δ − i = {b}°. يُفضَّل البحث عن منصة جهة الحائط المعلق على امتداد المضرب.'],
downDip: ['Drilled down dip from the hanging wall, almost along the structure: drill towards the footwall instead.', 'محفور في اتجاه الميل من الحائط المعلق وموازٍ تقريبًا للنطاق: يُفضَّل الحفر باتجاه الحائط السفلي.'],
lostDip: ['With a dip of {d}° the hole would miss the structure: check the dip before drilling.', 'إذا كان الميل {d}° فلن يقطع البئر النطاق: تحقق من الميل قبل الحفر.'],
coreFromCollar: ['The core window reaches the collar: the whole hole will be cored.', 'نافذة اللبّ تبدأ من فوهة البئر: سيُحفر البئر لبّيًا بالكامل.'],
onOutcrop: ['The collar stands on the outcrop of the structure itself.', 'فوهة البئر تقع على مكشف النطاق نفسه.'],
oddInc: ['This hole needs an inclination of {i}°, unusual for surface drilling: check the rig.', 'يحتاج هذا البئر ميلًا {i}°، وهو غير معتاد في الحفر السطحي: تحقق من الماكينة.'],
needPad: ['Enter the pad position and elevation.', 'أدخل موقع المنصة ومنسوبها.'], needD: ['Enter a positive target depth.', 'أدخل عمقًا مستهدفًا موجبًا.'], needPadZ: ['Enter the pad elevation.', 'أدخل منسوب المنصة.'],
vertFw: ['This pad is on the footwall side: a vertical hole from it never reaches the structure. Move the pad down dip of the exposure (hanging-wall side).', 'هذه المنصة جهة الحائط السفلي: لن يصل إليها بئر رأسي أبدًا. انقل المنصة في اتجاه الميل من المكشف (جهة الحائط المعلق).'],
vertNo: ['A vertical hole from this pad does not reach the structure.', 'البئر الرأسي من هذه المنصة لا يصل إلى النطاق.'],
targetAbovePad: ['The target is not below the pad: the pad is {h} m lower than the exposure, and depth is measured from the exposure, so D must be more than {h} m. To enter the depth below the pad, choose “Target depth measured from: The rig pad” in step 6.', 'الهدف ليس أسفل المنصة: المنصة أخفض من المكشف بـ {h} م، والعمق مقاس من منسوب المكشف، فيجب أن يزيد D على {h} م. لإدخال العمق أسفل المنصة اختر «يُقاس العمق المستهدف من: منصة الحفر» في الخطوة 6.'],
targetAbovePad2: ['The target is not below the pad: give a deeper target or a lower target elevation.', 'الهدف ليس أسفل المنصة: أدخل عمقًا أكبر أو منسوبًا أقل للهدف.'],
slopeNo: ['With this ground slope and inclination the hole cannot reach the target from the surface.', 'مع هذا الانحدار وهذا الميل لا يمكن الوصول إلى الهدف من السطح.'],
parallel: ['The hole runs parallel to the structure and never cuts it.', 'البئر موازٍ للنطاق ولا يقطعه.'],
fwSteep: ['From the footwall side a hole must be flatter than the structure (i < δ); a steeper or vertical hole never reaches it.', 'من جهة الحائط السفلي يجب أن يكون البئر أقل ميلًا من النطاق (i < δ)؛ البئر الأشد ميلًا أو الرأسي لا يصل إليه.'],
awayNo: ['This combination drills away from the structure; the hole never reaches it.', 'هذا الاختيار يحفر بعيدًا عن النطاق، فلن يصل البئر إليه.'],
badIn: ['Check the highlighted inputs.', 'راجع الخانات المُعلَّمة.'], badCoord: ['Enter valid exposure coordinates.', 'أدخل إحداثيات صحيحة للمكشف.'],
saved: ['Saved.', 'تم الحفظ.'], loaded: ['Project opened.', 'تم فتح المشروع.'], badFile: ['This file is not a Drill Hole Planner project.', 'هذا الملف ليس مشروعًا لمخطط آبار الحفر.'], exported: ['Excel file created.', 'تم إنشاء ملف Excel.'],
// excel
xSum: ['Summary', 'ملخص'], xHoles: ['Holes', 'الآبار'], xLog: ['Drilling log', 'سجل الحفر'], xWarn: ['Warnings', 'تنبيهات'],
xTitle: ['Drilling plan', 'خطة الحفر'], xDate: ['Date', 'التاريخ'], xProj: ['Exposure / trench', 'المكشف / الخندق'], xCoord: ['Exposure coordinates', 'إحداثيات المكشف'],
xStruct: ['Structure', 'النطاق'], xDrill: ['Drilling', 'الحفر'], xType: ['Hole type', 'نوع البئر'], xMethod: ['Method', 'طريقة الحفر'], xRig: ['Rig position', 'موضع الماكينة'],
xTot: ['Totals', 'الإجماليات'], xParam: ['Item', 'البند'], xVal: ['Value', 'القيمة'], xUnit: ['Unit', 'الوحدة'],
xNote: ['Planning estimate: survey each hole after drilling and recompute. Costs use the rates entered.', 'تقدير تخطيطي: يُمسح كل بئر بعد الحفر ويُعاد الحساب. التكاليف وفق الأسعار المُدخلة.'],
xFrom: ['From (m)', 'من (م)'], xTo: ['To (m)', 'إلى (م)'], xLen: ['Length (m)', 'الطول (م)'], xMeth: ['Method', 'الطريقة'], xUnitG: ['Expected unit', 'الوحدة المتوقعة'],
xStatus: ['Status / message', 'الحالة / ملاحظة'], xOK: ['OK', 'سليم'], xLat: ['Collar latitude', 'خط عرض الفوهة'], xLon: ['Collar longitude', 'خط طول الفوهة'],
xDist: ['Collar distance from exposure (m)', 'بعد الفوهة عن المكشف (م)'], xBear: ['Bearing from exposure (°)', 'اتجاه الفوهة من المكشف (°)'], xAz: ['Hole azimuth (°)', 'سمت البئر (°)'], xInc: ['Inclination (°)', 'الميل (°)'],
xCF: ['Core from (m)', 'اللبّي من (م)'], xCT: ['Core to (m)', 'اللبّي إلى (م)'], xZF: ['Zone from (m)', 'النطاق من (م)'], xZT: ['Zone to (m)', 'النطاق إلى (م)'], xZD: ['Zone vertical depth (m)', 'العمق الرأسي للنطاق (م)'],
xPM: ['Percussion (m)', 'دقّي (م)'], xCM: ['Core (m)', 'لبّي (م)'], xEohD: ['End-of-hole vertical depth (m)', 'العمق الرأسي لنهاية البئر (م)'], xAll: ['Cost if fully cored', 'التكلفة لو حُفر لبّيًا بالكامل'], xSav: ['Saving', 'التوفير'],
xHolesN: ['Holes', 'عدد الآبار'], conv: ['Grid convergence', 'تقارب الشبكة'], xFile: ['Drilling_plan', 'خطة_الحفر']
};
Object.assign(TX, {
sDem: ['Topography (DEM), optional', 'الطبوغرافيا (نموذج ارتفاعات رقمي)، اختياري'],
sDemN: ['Load a digital elevation model of the area around the exposure (GeoTIFF, ESRI ASCII grid, or X Y Z points). The program then places collars on the real ground, draws the real terrain and can search for the best pad.', 'حمّل نموذج ارتفاعات رقمي للمنطقة حول المكشف (GeoTIFF أو ESRI ASCII grid أو نقاط X Y Z). يضع البرنامج حينها فوهات الآبار على سطح الأرض الحقيقي، ويرسم التضاريس الحقيقية، ويمكنه البحث عن أفضل موقع للمنصة.'],
demLoad: ['Load DEM file…', 'تحميل ملف DEM…'], demDemo: ['Demo terrain', 'تضاريس تجريبية'], demDel: ['Remove DEM', 'إزالة النموذج'],
demCrs: ['DEM coordinate system', 'نظام إحداثيات النموذج'], crsAuto: ['Read from the file', 'من الملف نفسه'], crsUtm: ['WGS 84 / UTM', 'WGS 84 / UTM'], crsGeo: ['WGS 84 latitude / longitude', 'WGS 84 خط عرض / خط طول'], crsLocal: ['Same grid as the exposure coordinates', 'نفس شبكة إحداثيات المكشف'],
demOrder: ['Column order', 'ترتيب الأعمدة'], demRad: ['Working area radius (m)', 'نصف قطر منطقة العمل (م)'], demOff: ['Vertical offset added to the DEM (m)', 'إزاحة رأسية تُضاف للنموذج (م)'],
demInfo: ['{f} · {crs} · {w} × {h} cells of about {res} m · working grid {n} × {n} cells of {dx} m · elevations {zmin}–{zmax} m', '{f} · {crs} · {w} × {h} خلية بطول حوالي {res} م · شبكة العمل {n} × {n} خلية بطول {dx} م · المناسيب {zmin}–{zmax} م'],
demInfoPts: ['{f} · {crs} · {np} points ({used} in the working area), gridded by inverse distance weighting · working grid {n} × {n} cells of {dx} m · elevations {zmin}–{zmax} m', '{f} · {crs} · {np} نقطة ({used} داخل منطقة العمل)، حُوّلت إلى شبكة بالوزن العكسي للمسافة · شبكة العمل {n} × {n} خلية بطول {dx} م · المناسيب {zmin}–{zmax} م'],
demInfoSaved: ['DEM {name} · working grid {n} × {n} cells of {dx} m · elevations {zmin}–{zmax} m', 'النموذج {name} · شبكة العمل {n} × {n} خلية بطول {dx} م · المناسيب {zmin}–{zmax} م'],
demNone: ['No DEM loaded: the ground is taken as a plane or as the pad elevations you enter.', 'لم يُحمَّل نموذج: تُعتبر الأرض مستوية أو بمنسوب المنصات المُدخلة.'],
demDemoInfo: ['Synthetic demo terrain (a granite ridge with a bench, and a wadi): for trying the tool only.', 'تضاريس تجريبية مصطنعة (مرتفع جرانيتي عليه مصطبة، ووادٍ): للتجربة فقط.'],
demRes1: ['Resolution {r} m: good for siting pads.', 'دقة {r} م: جيدة لاختيار المنصات.'], demRes2: ['Resolution {r} m: fair; check pads in the field.', 'دقة {r} م: مقبولة؛ تحقق من المنصات ميدانيًا.'], demRes3: ['Resolution {r} m is coarse: narrow wadis and benches are not resolved. Use it for planning only; a drone or survey DEM is better.', 'دقة {r} م منخفضة: لا تظهر الأودية الضيقة والمصاطب. استخدمه للتخطيط المبدئي فقط؛ ونموذج الدرون أو الرفع المساحي أفضل.'],
demZ0: ['The DEM gives {zd} m at the exposure; you entered {z0} m (difference {d} m). Check that both use the same vertical datum.', 'النموذج يعطي {zd} م عند المكشف، وأنت أدخلت {z0} م (فرق {d} م). تأكد أن الاثنين بنفس المرجع الرأسي.'],
demUseZ0: ['Use the DEM elevation for the exposure', 'استخدم منسوب النموذج للمكشف'],
demNoExp: ['The exposure lies outside the DEM.', 'المكشف يقع خارج حدود النموذج.'],
demCrsAsk: ['The file has no recognised coordinate system: choose it above.', 'لم يُتعرف على نظام إحداثيات الملف: اختره أعلاه.'],
demErr: ['The DEM could not be read: {e}', 'تعذّرت قراءة النموذج: {e}'],
demZoneMis: ['The saved DEM belongs to another UTM zone: load it again.', 'النموذج المحفوظ يتبع نطاق UTM آخر: حمّله من جديد.'],
demLoaded: ['DEM loaded.', 'تم تحميل النموذج.'], demLoading: ['Reading the DEM…', 'جارٍ قراءة النموذج…'],
pmDem: ['On the DEM surface', 'على سطح النموذج'], pmOpt: ['Best pad (DEM search)', 'أفضل منصة (بحث في النموذج)'],
pmDemN: ['The hole keeps the direction you set; its collar is where it meets the DEM surface.', 'يحتفظ البئر بالاتجاه الذي حددته، وتقع فوهته حيث يقطع سطح النموذج.'],
pmOptN: ['For each target the program tries every pad position in the search area, levels each pad to its mean elevation, keeps those within the limits below and ranks them by drilling plus earthwork cost.', 'لكل هدف يجرّب البرنامج كل مواقع المنصة في منطقة البحث، ويسوّي كل منصة على متوسط منسوبها، ويُبقي المواقع التي تحقق الحدود أدناه، ويرتبها حسب تكلفة الحفر مع أعمال التسوية.'],
needDem: ['Load a DEM (step 2) to use this option.', 'حمّل نموذج ارتفاعات (الخطوة 2) لاستخدام هذا الخيار.'],
padSize: ['Pad size (m, square)', 'مساحة المنصة (م، مربع)'], maxSlope: ['Max. natural slope of the pad (°)', 'أقصى انحدار طبيعي للمنصة (°)'], srad: ['Search radius (m)', 'نصف قطر البحث (م)'], shift: ['Target may move along strike (± m)', 'إزاحة الهدف المسموحة على المضرب (± م)'],
incMin: ['Min. inclination (°)', 'أقل ميل للبئر (°)'], incMax: ['Max. inclination (°)', 'أقصى ميل للبئر (°)'], azDev: ['Max. azimuth deviation (°)', 'أقصى انحراف للسمت (°)'], betaMin: ['Min. intersection angle β (°)', 'أقل زاوية تقاطع β (°)'],
depthTol: ['Depth tolerance for vertical holes (± m)', 'سماحية العمق للآبار الرأسية (± م)'], earth: ['Earthwork cost per m³', 'تكلفة الحفر والردم للمتر المكعب'], allowFW: ['Allow pads on the footwall side', 'السماح بمنصات جهة الحائط السفلي'],
optN: ['Ideal azimuth: perpendicular to strike, towards the footwall. A target may move along strike within the limit so that a better pad can reach it.', 'السمت المثالي: عمودي على المضرب باتجاه الحائط السفلي. يمكن أن يتحرك الهدف على المضرب في حدود الإزاحة المسموحة لتصل إليه منصة أفضل.'],
fvSec: ['Section', 'قطاع'], fvMap: ['Map', 'خريطة'],
mapHint: ['Click the map to place the pad of the selected hole.', 'اضغط على الخريطة لوضع منصة البئر المختار.'],
mapAt: ['E {e} · N {n} · {z} m', 'شرقيات {e} · شماليات {n} · {z} م'],
capMap: ['Map, grid north up. Yellow line: where the hanging-wall contact crops out on the DEM; squares: collars; lines: holes projected to the surface (red: core window).', 'خريطة، شمال الشبكة لأعلى. الخط الأصفر: موضع ظهور حد الحائط المعلق على سطح النموذج؛ المربعات: الفوهات؛ الخطوط: مسقط الآبار على السطح (الأحمر: نافذة اللبّ).'],
capMapOpt: [' Blue cells: feasible pads for the selected hole (darker = cheaper); numbered circles: the best five.', ' الخلايا الزرقاء: المنصات الممكنة للبئر المختار (الأغمق = الأرخص)؛ الدوائر المرقمة: أفضل خمسة مواقع.'],
capSecDem: [' Ground profile from the DEM along the section of the selected hole.', ' خط الأرض من النموذج على قطاع البئر المختار.'],
pad: ['Pad', 'المنصة'], padInfo: ['slope {s}° · cut {c} m³ · fill {f} m³', 'انحدار {s}° · حفر {c} م³ · ردم {f} م³'], earthC: ['earthwork {c}', 'أعمال التسوية {c}'],
altH: ['Best pads for this hole', 'أفضل المنصات لهذا البئر'], altUse: ['Use', 'اختيار'], altCost: ['Cost', 'التكلفة'],
optCount: ['{n} pad positions tested, {k} feasible.', 'جُرّب {n} موقعًا للمنصة، منها {k} ممكنة.'],
noPad: ['No pad meets the limits ({n} positions tested): rejected for pad slope {s}, inclination {i}, azimuth {a}, intersection angle {b}, footwall side {f}, depth {d}, outside the DEM or unreachable {o}, drainage / licence / exclusion {z}, rig limits {r}. Relax the limits (step 5) or widen the search.', 'لا توجد منصة تحقق الحدود (جُرّب {n} موقعًا): رُفض بسبب انحدار المنصة {s}، والميل {i}، والسمت {a}، وزاوية التقاطع {b}، وجهة الحائط السفلي {f}، والعمق {d}، وخارج النموذج أو لا يصل {o}، ومجاري السيول / الترخيص / المحظور {z}، وحدود الحفار {r}. خفّف الحدود (الخطوة 5) أو وسّع منطقة البحث.'],
demOut: ['The hole leaves the DEM area before reaching the surface: widen the working area or use a larger DEM.', 'يخرج البئر من حدود النموذج قبل أن يصل إلى السطح: وسّع منطقة العمل أو استخدم نموذجًا أكبر.'],
targetAboveGround: ['The target lies above the ground surface.', 'الهدف أعلى من سطح الأرض.'],
offGround: ['The collar is {d} m {w} the DEM surface: consider “On the DEM surface” or “Best pad”.', 'الفوهة {w} سطح النموذج بمقدار {d} م: جرّب «على سطح النموذج» أو «أفضل منصة».'], above: ['above', 'أعلى من'], below: ['below', 'أسفل'],
thPad: ['Pad slope (°)', 'انحدار المنصة (°)'], thEw: ['Cut / fill (m³)', 'حفر / ردم (م³)'],
xPadSl: ['Pad slope (°)', 'انحدار المنصة (°)'], xCut: ['Cut (m³)', 'حفر (م³)'], xFill: ['Fill (m³)', 'ردم (م³)'], xEw: ['Earthwork cost', 'تكلفة التسوية'], xCands: ['Pad candidates', 'المنصات المرشحة'], xRank: ['Rank', 'الترتيب'], xDem: ['DEM', 'نموذج الارتفاعات'], xOpt: ['Pad search', 'البحث عن المنصة'],
kmlDone: ['KML file created (open it in Google Earth).', 'تم إنشاء ملف KML (افتحه في Google Earth).'], gpxDone: ['GPX file created (load it into a GPS).', 'تم إنشاء ملف GPX (حمّله على جهاز GPS).'],
});
Object.assign(TX, {
sImg: ['Satellite images and geological maps, optional', 'الصور الفضائية والخرائط الجيولوجية، اختياري'],
sImgN: ['Add georeferenced images of the area: satellite images (GeoTIFF, or JPEG / PNG with its world file), geological or topographic maps, or Google Earth overlays (KMZ / KML). Select the image together with its .jgw / .pgw / .tfw and .prj files. An image without georeferencing (a scanned map) is placed by clicking control points on it.', 'أضف صورًا مرجعة جغرافيًا للمنطقة: صور فضائية (GeoTIFF، أو JPEG / PNG مع ملف المرجعية world file)، أو خرائط جيولوجية أو طبوغرافية، أو طبقات Google Earth (KMZ / KML). اختر الصورة مع ملفاتها المرافقة ‎.jgw / .pgw / .tfw و‎.prj. الصورة غير المرجعة (خريطة ممسوحة ضوئيًا) تُوضع بالنقر على نقاط ضبط فيها.'],
imgSat: ['Add satellite image…', 'إضافة صورة فضائية…'], imgGeo: ['Add geological map…', 'إضافة خريطة جيولوجية…'],
imgOpt: ['Options: coordinate system, map area, bands', 'خيارات: نظام الإحداثيات، مساحة الخريطة، النطاقات الطيفية'],
imgCrs: ['Coordinate system of files that do not state one', 'نظام إحداثيات الملفات التي لا تحدده'], imgRad: ['Map area around the exposure (± m)', 'مساحة الخريطة حول المكشف (± م)'], imgBands: ['Bands shown as red, green, blue', 'النطاقات المعروضة كأحمر وأخضر وأزرق'],
imgOptN: ['GeoTIFF and KMZ files state their own coordinate system; for an image with a world file and no .prj file, the system chosen here is used. Only the area around the exposure is kept, at up to 4096 pixels across. For multiband images (Sentinel-2, Landsat) give the bands to show, e.g. 3,2,1 for natural colour from a file with bands B2 B3 B4 B8, or 4,3,2 for false colour (vegetation red).', 'ملفات GeoTIFF وKMZ تحدد نظام إحداثياتها بنفسها؛ أما الصورة المرافقة لملف world بدون ملف ‎.prj فيُستخدم لها النظام المختار هنا. يُحتفظ بالمنطقة المحيطة بالمكشف فقط وبحد أقصى 4096 بكسل. للصور متعددة النطاقات (Sentinel-2، Landsat) حدد النطاقات المعروضة، مثل 3,2,1 للألوان الطبيعية من ملف نطاقاته B2 B3 B4 B8، أو 4,3,2 للألوان الكاذبة (النبات بالأحمر).'],
imgLoading: ['Reading the image…', 'جارٍ قراءة الصورة…'], imgLoaded: ['Image added to the map.', 'أُضيفت الصورة إلى الخريطة.'], imgErr: ['{f}: {e}', '{f}: {e}'],
imgNoMain: ['Choose an image file (GeoTIFF, JPEG, PNG, KMZ or KML).', 'اختر ملف صورة (GeoTIFF أو JPEG أو PNG أو KMZ أو KML).'], imgKmlImg: ['the overlay image {f} was not found: select it together with the KML file', 'لم يُعثر على صورة الطبقة {f}: اخترها مع ملف KML'],
lSat: ['Satellite image', 'صورة فضائية'], lGeo: ['Geological map', 'خريطة جيولوجية'], lVis: ['Show layer', 'إظهار الطبقة'], lOp: ['Opacity', 'درجة الشفافية'], lUp: ['Move up (draw above)', 'رفع (تُرسم فوق)'], lDn: ['Move down (draw below)', 'خفض (تُرسم تحت)'],
lGcp: ['Control points…', 'نقاط الضبط…'], lCrs: ['Apply chosen coordinate system', 'تطبيق نظام الإحداثيات المختار'], lRes: ['pixel {r} m', 'بكسل {r} م'], lRms: ['{n} control points, RMS {r} m', '{n} نقاط ضبط، خطأ RMS ‏{r} م'], lZone: ['other UTM zone: not shown', 'نطاق UTM آخر: لا تُعرض'],
mShade: ['Hillshade', 'تظليل التضاريس'], mCont: ['Contours', 'خطوط الكنتور'], mGrid: ['Coordinate grid', 'شبكة الإحداثيات'], mGridLL: ['Latitude / longitude', 'خطوط العرض والطول'], mGridOff: ['None', 'بدون'],
mFit: ['Fit to holes', 'ملاءمة على الآبار'], mFitI: ['Fit to images', 'ملاءمة على الصور'], mSize: ['Map sheet', 'حجم لوحة الخريطة'], szA4: ['A4 landscape, 300 dpi', 'A4 أفقي، 300 نقطة/بوصة'], szA3: ['A3 landscape, 300 dpi', 'A3 أفقي، 300 نقطة/بوصة'], szA4p: ['A4 portrait, 300 dpi', 'A4 رأسي، 300 نقطة/بوصة'],
mPng: ['Export map image (PNG)', 'تصدير الخريطة صورة (PNG)'], mTif: ['Export georeferenced map (GeoTIFF)', 'تصدير خريطة مرجعة جغرافيًا (GeoTIFF)'],
pngDone: ['Map image created.', 'تم إنشاء صورة الخريطة.'], tifDone: ['GeoTIFF created: it opens in QGIS, ArcGIS or Google Earth Pro.', 'تم إنشاء ملف GeoTIFF: يُفتح في QGIS أو ArcGIS أو Google Earth Pro.'],
mapAt: ['E {e} · N {n} · {lat} {lon} · {z} m', 'شرقيات {e} · شماليات {n} · {lat} {lon} · {z} م'],
capMapNav: [' Drag to move the map, scroll to zoom.', ' اسحب لتحريك الخريطة، واستخدم عجلة الفأرة للتكبير والتصغير.'], capMapImg: [' Background: {l}.', ' الخلفية: {l}.'],
gcpH: ['Georeference the image with control points', 'إرجاع الصورة جغرافيًا بنقاط ضبط'],
gcpN: ['Click a point you can identify on the image (a grid crossing, a map corner, a trig point or a road junction), then type its coordinates. Two points place a north-up image; three or more also correct rotation and skew and give the error. Scroll to zoom, drag to move.', 'انقر على نقطة يمكن تحديدها على الصورة (تقاطع شبكة إحداثيات، ركن الخريطة، نقطة مثلثات، تقاطع طرق)، ثم اكتب إحداثياتها. نقطتان تكفيان لصورة شمالها لأعلى؛ وثلاث نقاط أو أكثر تصحح الدوران والميل وتعطي قيمة الخطأ. استخدم عجلة الفأرة للتكبير واسحب للتحريك.'],
gcpCrs: ['Coordinates of the control points', 'نظام إحداثيات نقاط الضبط'], gcpOk: ['Place the image', 'وضع الصورة'], gcpNo: ['Cancel', 'إلغاء'],
gcpRms: ['{n} points · RMS error {r} m', '{n} نقاط · خطأ RMS ‏{r} م'], gcpGeoRange: ['These numbers are not latitudes and longitudes: choose the coordinate system of the control points above.', 'هذه القيم ليست خطوط عرض وطول: اختر نظام إحداثيات نقاط الضبط أعلاه.'], gcpNeed: ['Click at least two points and enter their coordinates.', 'انقر على نقطتين على الأقل وأدخل إحداثياتهما.'], gcpRes: ['col {c}, row {r} · error {d} m', 'عمود {c}، صف {r} · الخطأ {d} م'],
expTitle: ['Proposed drill holes', 'مواقع الآبار المقترحة'], expSub: ['Structure dip {dip}° towards {dd}°, true thickness {t} m · exposure {e} E, {n} N, {z} m · {h}', 'النطاق: ميل {dip}° نحو {dd}°، السمك الحقيقي {t} م · المكشف {e} شرقًا، {n} شمالًا، {z} م · {h}'],
expLeg: ['Legend', 'مفتاح الخريطة'], expHoles: ['Proposed holes', 'الآبار المقترحة'], expElev: ['Elev. (m)', 'المنسوب (م)'], expDir: ['Az. / dip', 'السمت / الميل'], expEoh: ['EOH (m)', 'النهاية (م)'], expCore: ['Core (m)', 'اللبّي (م)'], expMore: ['… and {n} more holes (see the Excel file)', '… و{n} آبار أخرى (انظر ملف Excel)'],
lgExp: ['Exposure (strike and dip)', 'المكشف (المضرب والميل)'], lgCol: ['Proposed collar (rig pad)', 'فوهة بئر مقترحة (منصة الحفر)'], lgVert: ['Vertical hole', 'بئر رأسي'], lgTrace: ['Hole projected to the surface', 'مسار البئر مسقطًا على السطح'], lgCore: ['Core window', 'نافذة الحفر اللبّي'],
lgOut: ['Outcrop of the hanging-wall contact', 'مكشف حد الحائط المعلق'], lgFw: ['Footwall contact', 'حد الحائط السفلي'], lgPads: ['Feasible pads for {h} / best five', 'المنصات الممكنة للبئر {h} / أفضل خمسة'], lgCont: ['Contours every {c} m (DEM)', 'كنتور كل {c} م (من النموذج)'],
expGN: ['grid north', 'شمال الشبكة'], expScale: ['Scale 1:{n} on {p}', 'المقياس 1:{n} على ورق {p}'], expCrs: ['Coordinates: WGS 84 / UTM zone {z}{h}', 'الإحداثيات: WGS 84 / UTM نطاق {z}{h}'], expGrid: ['grid {g}', 'شبكة كل {g}'],
expFoot: ['Drill Hole Planner 2.6 · {d} · planning map: check positions in the field', 'مخطط آبار الحفر 2.6 · {d} · خريطة تخطيطية: تُراجع المواقع ميدانيًا']
});
Object.assign(TX, {
ddgS: ['Guide: how much can the dip change with depth?', 'دليل: كم يمكن أن يتغير الميل مع العمق؟'],
ddgH1: ['Structure (in granite)', 'نوع التركيب (في الجرانيت)'], ddgH2: ['Change to 100–200 m', 'تغير الميل (100–200 م)'],
ddg1: ['Planar dyke (dolerite, bostonite)', 'قاطع (dyke) مستوٍ، مثل الدوليريت والبوستونيت'],
ddg2: ['Single brittle fault or vein (silica, jasperoid) measured over a good length in fresh rock', 'فالق أو عرق هش واحد (سيليكا، جاسبرويد) مقيس على طول جيد في صخر طازج'],
ddg3: ['Undulating or en échelon vein, or dip measured in a short trench', 'عرق متموج أو منفصل (en échelon)، أو ميل مقيس في خندق قصير'],
ddg4: ['Anastomosing shear zone', 'نطاق قص متشعب (anastomosing)'],
ddg5: ['Near fault intersections, flexures or splaying fault tips: drill a pilot hole first', 'قرب تقاطع فوالق أو انثناء أو نهاية فالق متفرعة: يُحفر بئر استطلاعي أولًا'],
ddgN1: ['The value is the uncertainty of the mean dip between the exposure and the target, not of local undulations, which average out over tens of metres.', 'القيمة هي عدم اليقين في متوسط الميل بين المكشف والهدف، وليست تموجات السطح المحلية التي يلغي بعضها بعضًا على عشرات الأمتار.'],
ddgN2: ['Measure in fresh rock: in the weathered (grus) zone blocks on slopes tilt and creep, and dips can be off by 5–15°. Do not measure on sheet joints parallel to the ground surface.', 'قِس في الصخر الطازج: في نطاق التجوية (الجروس) تميل الكتل على المنحدرات وتنزلق فيختلف الميل بنحو 5–15°. ولا تقِس على الفواصل الصفائحية الموازية لسطح الأرض.'],
ddgN3: ['Where a fault passes from granite into a dyke, metamorphic rock or sediments its dip can change by 10–30°. Structures dipping more than 80° may reverse their dip direction at depth.', 'عند عبور الفالق من الجرانيت إلى قاطع أو صخور متحولة أو رسوبيات قد يتغير ميله 10–30°. والتراكيب التي يزيد ميلها على 80° قد ينعكس اتجاه ميلها مع العمق.'],
ddgN4: ['Drill the shallowest hole first, take the true dip from the line joining the exposure and its intercept, enter it here and reduce the uncertainty for the deeper holes. Large values favour inclined over vertical holes.', 'احفر البئر الأقل عمقًا أولًا، وخذ الميل الحقيقي من الخط الواصل بين المكشف ونقطة التقاطع، وأدخله هنا مع تقليل عدم اليقين للآبار الأعمق. القيم الكبيرة تجعل البئر المائل أفضل من الرأسي.'],
ddgSet: ['Dip uncertainty set to ±{v}°.', 'تم ضبط عدم اليقين في الميل على ±{v}°.']
});
Object.assign(TX, {
bMine: ['Mining software (ZIP)', 'برامج التعدين (ZIP)'], bDrl: ['Driller sheets', 'أوراق الحفّار'],
sImg2: ['Images, maps and GIS layers, optional', 'الصور والخرائط وطبقات GIS، اختياري'],
rdS: ['Several dip readings: mean plane and confidence', 'قراءات ميل متعددة: المستوى المتوسط ودرجة الثقة'],
rdN: ['One reading per line: dip and dip direction (e.g. 70 120), in the same azimuth reference as above. The Fisher mean gives the mean plane and the 95% confidence cone (α95) of the mean.', 'قراءة في كل سطر: الميل ثم اتجاه الميل (مثل 70 120)، بنفس مرجع السمت المختار أعلاه. يعطي متوسط فيشر المستوى المتوسط ومخروط الثقة 95% (α95).'],
rdUse: ['Use the mean plane', 'استخدام المستوى المتوسط'], rdOne: ['Enter at least two readings.', 'أدخل قراءتين على الأقل.'],
rdRes: ['{n} readings: mean dip <b>{dip}°</b> towards <b>{dd}°</b> · α95 = {a}° · κ = {k} · scatter {sd}° (largest {mx}°). Suggested uncertainty at least ±{sd2}° in dip and ±{sdd}° in dip direction.', '{n} قراءات: الميل المتوسط <b>{dip}°</b> نحو <b>{dd}°</b> · α95 = {a}° · κ = {k} · التشتت {sd}° (أقصى {mx}°). عدم اليقين المقترح: ±{sd2}° على الأقل في الميل و±{sdd}° في اتجاه الميل.'],
trS: ['Other trenches along strike', 'خنادق أخرى على امتداد المضرب'],
trN: ['Add trenches that expose the same structure along strike (UTM coordinates in the exposure\'s zone, elevation, dip and dip direction). Holes along strike then use the structure interpolated between the trenches, including its position, dip and dip direction.', 'أضف خنادق تكشف نفس النطاق على امتداد المضرب (إحداثيات UTM في نطاق المكشف، والمنسوب، والميل واتجاهه). عندها تستخدم الآبار على امتداد المضرب النطاق المستكمل بين الخنادق بموقعه وميله واتجاه ميله.'],
trAdd: ['Add trench', 'إضافة خندق'],
znS: ['Parallel zones', 'نطاقات موازية'], znN: ['Other veins or zones parallel to the main one. Offset: perpendicular distance from the hanging-wall contact of the main zone, positive towards the footwall. Each zone gets its own core window; the hole is extended to reach the deepest.', 'عروق أو نطاقات أخرى موازية للنطاق الرئيسي. الإزاحة: المسافة العمودية من حد الحائط المعلق للنطاق الرئيسي، موجبة نحو الحائط السفلي. لكل نطاق نافذة لبّية خاصة، ويُمدّ البئر حتى أعمقها.'],
znAdd: ['Add parallel zone', 'إضافة نطاق موازٍ'], znO: ['Offset (m)', 'الإزاحة (م)'], znT: ['Thickness (m)', 'السمك (م)'],
s8: ['Uncertainty and hole deviation', 'عدم اليقين وانحراف البئر'],
s8N: ['Each ± value is treated as about two standard deviations (95%). The dip uncertainty is the one in step 4.', 'تُعامل كل قيمة ± على أنها انحرافان معياريان تقريبًا (95%). عدم اليقين في الميل هو المدخل في الخطوة 4.'],
uH1: ['Structure and survey', 'النطاق والرفع المساحي'], dDd: ['Dip direction ± (°)', 'اتجاه الميل ± (°)'], dT: ['Thickness ± (%)', 'السمك ± (%)'], dXY: ['Collar position ± (m)', 'موقع الفوهة ± (م)'], dZ: ['Collar elevation ± (m)', 'منسوب الفوهة ± (م)'],
uH2: ['Hole deviation', 'انحراف البئر'], lift: ['Lift (°/100 m, + flattens)', 'تغير الميل (°/100 م، + يقل الميل)'], drift: ['Azimuth drift (°/100 m, + clockwise)', 'انحراف السمت (°/100 م، + مع عقارب الساعة)'], devR: ['Random deviation ± (°/100 m)', 'انحراف عشوائي ± (°/100 م)'],
aim: ['Aim the collar so the curving hole still hits the target', 'توجيه الفوهة بحيث يصيب البئر المنحني الهدف'],
devN: ['Inclined holes usually flatten (lift) by 1–3° per 100 m and drift in azimuth, percussion more than core. Use values from earlier holes in the area. The collar azimuth and dip are corrected so that the curved hole pierces the target.', 'تقل زاوية ميل الآبار المائلة عادة 1–3° لكل 100 م وينحرف سمتها، والحفر الدقّي أكثر من اللبّي. استخدم قيمًا من آبار سابقة في المنطقة. يُصحَّح سمت الفوهة وميلها ليصيب البئر المنحني الهدف.'],
uH3: ['Probability (Monte Carlo)', 'الاحتمالات (محاكاة مونت كارلو)'], mcOn: ['Simulate', 'محاكاة'], mcN: ['Runs per hole', 'عدد المحاكاة لكل بئر'], mcConf: ['Confidence', 'مستوى الثقة'],
mcWin: ['Size the core window from the simulation', 'تحديد نافذة الحفر اللبّي من المحاكاة'],
mcNote: ['Each run draws the dip, dip direction, thickness, collar position and hole deviation at random and drills the hole. Results: probability of cutting the zone before the end of hole, probability that the zone and its halo fall inside the core window, the scatter of the pierce point, and the window that covers the chosen confidence.', 'في كل محاكاة يُختار الميل واتجاهه والسمك وموقع الفوهة وانحراف البئر عشوائيًا ويُحفر البئر. النتائج: احتمال قطع النطاق قبل نهاية البئر، واحتمال وقوع النطاق وهالته داخل نافذة الحفر اللبّي، وتشتت نقطة الاختراق، والنافذة التي تحقق مستوى الثقة المختار.'],
s9: ['Field: rig, sampling, logging, time and access', 'الميدان: الحفار، العينات، التسجيل، الزمن والوصول'],
fH1: ['Rig, casing and water', 'الحفار والتبطين والمياه'], rigMax: ['Rig depth capacity (m, 0 = no limit)', 'أقصى عمق للحفار (م، 0 = بلا حد)'], rigMinInc: ['Flattest inclination the rig can drill (°)', 'أقل ميل يستطيع الحفار الحفر به (°)'],
ovb: ['Overburden / alluvium thickness (m)', 'سمك الغطاء / رواسب الوادي (م)'], cCas: ['Casing cost (per m)', 'تكلفة التبطين (للمتر)'], water: ['Water table depth (m, 0 = unknown)', 'عمق المياه الجوفية (م، 0 = غير معروف)'],
nqFrom: ['Core changes to NQ from (m along hole, 0 = no)', 'يتغير اللب إلى NQ من (م على البئر، 0 = لا)'], cCoreNQ: ['NQ core cost (per m)', 'تكلفة لب NQ (للمتر)'],
fN1: ['Pads and holes that exceed the rig limits are rejected in the best-pad search and flagged elsewhere. Casing is costed through the overburden along the hole.', 'تُستبعد المنصات والآبار التي تتجاوز حدود الحفار في البحث عن أفضل منصة، ويُنبَّه إليها في غيره. تُحسب تكلفة التبطين خلال الغطاء على طول البئر.'],
fH2: ['Gamma logging (uranium)', 'التسجيل الإشعاعي (اليورانيوم)'], gamma: ['Gamma-log every hole', 'تسجيل إشعاعي لكل بئر'], cGamma: ['Logging cost (per m)', 'تكلفة التسجيل (للمتر)'], gCal: ['Core only every n-th hole for calibration (0 = all)', 'حفر لبّي في بئر واحد كل n للمعايرة (0 = الكل)'],
fN2: ['Percussion holes can be gamma-logged to give eU₃O₈; core from some holes calibrates the probe and checks radioactive disequilibrium. With n = 3, holes 1, 4, 7… are cored through the window and the others are percussion with gamma logs only.', 'يمكن تسجيل آبار الحفر الدقّي إشعاعيًا لحساب eU₃O₈، ويُستخدم اللب من بعض الآبار لمعايرة المجس وفحص عدم التوازن الإشعاعي. مع n = 3 تُحفر الآبار 1 و4 و7… حفرًا لبّيًا خلال النافذة والباقي دقّي مع تسجيل إشعاعي فقط.'],
fH3: ['Sampling and assays', 'العينات والتحاليل'], sCore: ['Core sample length (m)', 'طول عينة اللب (م)'], sPerc: ['Percussion sample length (m, 0 = none)', 'طول عينة الدقّي (م، 0 = لا)'], qaqc: ['QA/QC samples (%)', 'عينات ضبط الجودة (%)'], cAssay: ['Cost per sample', 'تكلفة العينة'],
fH4: ['Time and fixed costs', 'الزمن والتكاليف الثابتة'], rPerc: ['Percussion (m per shift)', 'الحفر الدقّي (م/وردية)'], rCore: ['Core (m per shift)', 'الحفر اللبّي (م/وردية)'], shifts: ['Shifts per day', 'ورديات في اليوم'], move: ['Move between pads (days)', 'النقل بين المنصات (يوم)'],
mob: ['Mobilisation (cost)', 'تجهيز ونقل الحفار (تكلفة)'], mobDays: ['Mobilisation (days)', 'تجهيز ونقل الحفار (أيام)'], contPct: ['Stop-depth extension (%)', 'تمديد عمق التوقف (%)'], contMin: ['Minimum extension (m)', 'أقل تمديد (م)'],
fH5: ['Access tracks (needs a DEM)', 'طرق الوصول (تحتاج نموذج ارتفاعات)'], trk: ['Plan tracks', 'تخطيط الطرق'], accE: ['Access point E', 'نقطة الوصول E'], accN: ['Access point N', 'نقطة الوصول N'], accPick: ['Pick on the map', 'تحديد على الخريطة'],
trkGrade: ['Steepest grade (°)', 'أقصى انحدار للطريق (°)'], cTrk: ['Track cost (per km)', 'تكلفة الطريق (للكيلومتر)'],
fN5: ['Least-cost tracks over the DEM from the access point (end of an existing road or camp) to every pad, avoiding grades steeper than the limit and exclusion zones.', 'أقصر الطرق تكلفة على نموذج الارتفاعات من نقطة الوصول (نهاية طريق قائم أو المعسكر) إلى كل منصة، مع تجنب الانحدارات الأشد من الحد والمناطق المحظورة.'],
fH6: ['Flash floods (needs a DEM)', 'السيول (تحتاج نموذج ارتفاعات)'], flood: ['Avoid drainage channels', 'تجنب مجاري السيول'], floodA: ['Channel from catchment (ha)', 'مجرى عند مساحة تصريف (هكتار)'], floodB: ['Buffer (m)', 'مسافة الأمان (م)'],
fN6: ['Drainage channels are traced on the DEM (depressions filled, steepest-descent flow). Pads within the buffer of a channel draining more than the given area are rejected in the best-pad search and flagged otherwise. Wadi floors flood suddenly in desert storms.', 'تُرسم مجاري التصريف من نموذج الارتفاعات (بعد ملء المنخفضات واتباع أشد انحدار). تُستبعد المنصات الواقعة في مسافة الأمان لمجرى يصرّف أكثر من المساحة المحددة في البحث عن أفضل منصة، ويُنبَّه إليها في غيره. بطون الأودية تغمرها السيول فجأة في العواصف الصحراوية.'],
s10: ['Drilled holes: update the structure', 'الآبار المحفورة: تحديث النطاق'],
s10N: ['Enter holes already drilled: collar, azimuth and dip (same azimuth reference as above), and the logged hanging-wall (From) and footwall (To) contacts along the hole. Down-hole surveys can be pasted below. The structure is refitted through the exposure, the trenches and the intercepts.', 'أدخل الآبار المحفورة فعلًا: الفوهة والسمت والميل (بنفس مرجع السمت)، وعمقَي حد الحائط المعلق (من) والحائط السفلي (إلى) على طول البئر من الوصف. يمكن لصق قراءات المسح داخل البئر أدناه. يُعاد حساب النطاق من المكشف والخنادق ونقاط التقاطع.'],
drAdd: ['Add drilled hole', 'إضافة بئر محفور'], svS: ['Down-hole surveys', 'قراءات المسح داخل البئر'], svN: ['One station per line: hole, depth along hole, azimuth, dip (e.g. DD-1 30 301.5 59.2).', 'محطة في كل سطر: اسم البئر، العمق على البئر، السمت، الميل (مثل DD-1 30 301.5 59.2).'],
drZ: ['Elev. (m)', 'المنسوب (م)'], drAz: ['Azimuth (°)', 'السمت (°)'], drInc: ['Dip (°)', 'الميل (°)'], drFrom: ['From (m)', 'من (م)'], drTo: ['To (m)', 'إلى (م)'], drEoh: ['End (m)', 'النهاية (م)'],
drPred: ['Predicted (m)', 'المتوقع (م)'], drDiff: ['Logged − predicted (m)', 'الفعلي − المتوقع (م)'], drVert: ['Vertical difference (m)', 'الفرق الرأسي (م)'], drMissed: ['not met', 'لم يُصَب'],
fitH: ['Structure refitted', 'النطاق بعد إعادة الحساب'], fitFull: ['Best-fit plane through {n} points (exposure, trenches and intercepts).', 'أفضل مستوى يمر بـ {n} نقاط (المكشف والخنادق ونقاط التقاطع).'], fitDip: ['{n} points on one section: dip refitted, dip direction kept.', '{n} نقاط على قطاع واحد: أُعيد حساب الميل مع الإبقاء على اتجاهه.'],
fitRms: ['Fit error (RMS)', 'خطأ المطابقة (RMS)'], fitApply: ['Apply to the plan', 'تطبيق على الخطة'], fitDone: ['Structure updated from the drilled holes.', 'تم تحديث النطاق من الآبار المحفورة.'], fitRes: ['Residual (m)', 'المتبقي (م)'],
vecAdd: ['Add GIS layer (SHP, KML, GeoJSON, CSV)…', 'إضافة طبقة GIS ‏(SHP, KML, GeoJSON, CSV)…'],
vecN: ['Faults, roads, sample points (coloured by a value), licence boundaries or exclusion zones. Select a shapefile with its .dbf and .prj. Polygons set as "licence" or "exclusion" limit where pads may go.', 'فوالق وطرق ونقاط عينات (ملونة حسب قيمة)، وحدود الترخيص أو المناطق المحظورة. اختر ملف shapefile مع ملفيه .dbf و.prj. المضلعات المحددة "ترخيص" أو "محظور" تقيّد أماكن المنصات.'],
vecEmpty: ['no features found', 'لا توجد عناصر'], vecLoaded: ['GIS layer added to the map.', 'أُضيفت طبقة GIS إلى الخريطة.'], vtPoint: ['points', 'نقاط'], vtLine: ['lines', 'خطوط'], vtPolygon: ['polygons', 'مضلعات'], vGis: ['GIS', 'GIS'],
vRole: ['Use', 'الاستخدام'], vr_info: ['Information', 'للعرض'], vr_lic: ['Licence (pads inside)', 'ترخيص (المنصات داخله)'], vr_excl: ['Exclusion (no pads)', 'محظور (بلا منصات)'], vField: ['Colour by', 'التلوين حسب'], vColor: ['Colour', 'اللون'],
fvLong: ['Long section', 'مقطع طولي'], lsGrid: ['Pierce spacing (m)', 'تباعد نقاط الاختراق (م)'], plunge: ['Ore-shoot rake (°)', 'زاوية ميل الجسم الخام (rake)'], plungeDir: ['towards', 'نحو'], pdP: ['right', 'اليمين'], pdM: ['left', 'اليسار'],
lsPlunge: ['rake {r}°', 'rake {r}°'], capLong: ['Long section: vertical projection on the plane of the structure, seen from the hanging wall (left {a}°, right {b}°). Yellow: outcrop of the hanging-wall contact; circles: planned pierce points; blue diamonds: intercepts of drilled holes; squares: trenches.', 'مقطع طولي: إسقاط رأسي على مستوى النطاق كما يُرى من جهة الحائط المعلق (اليسار {a}°، اليمين {b}°). الأصفر: مكشف حد الحائط المعلق؛ الدوائر: نقاط الاختراق المخططة؛ المعينات الزرقاء: تقاطعات الآبار المحفورة؛ المربعات: الخنادق.'],
capLongGrid: [' Grid: {g} m along strike and down dip.', ' الشبكة: {g} م على امتداد المضرب وعلى اتجاه الميل.'], capLongMc: [' Dashed ellipses: {c}% scatter of the pierce point.', ' القطع الناقص المتقطع: تشتت نقطة الاختراق باحتمال {c}%.'],
mcH: ['Probability', 'الاحتمالات'], mcHit: ['cuts the zone before the end of hole', 'يقطع النطاق قبل نهاية البئر'], mcWinP: ['zone and halo inside the core window', 'النطاق والهالة داخل نافذة اللب'], mcWinP2: ['zone and halo inside the core window sized from the simulation (achieved)', 'النطاق والهالة داخل نافذة اللب المحسوبة من المحاكاة (المتحقق)'], mcCont: ['first contact reached before the end of hole', 'بلوغ أول تماس قبل نهاية البئر'], mcExt: ['zone crossed if the hole were deepened ({d} m)', 'يُقطع النطاق لو مُدّ البئر ({d} م)'],
mcEll: ['{c}% pierce ellipse, semi-axes (covers {k}% of runs)', 'قطع ناقص للاختراق {c}%، نصفا المحورين (يغطي {k}% من المحاكاة)'], mcWinR: ['{c}% core window', 'نافذة اللب {c}%'],
devAimed: ['Curved hole: collar set to {a}° / −{i}° so that with a lift of {l}° and drift of {d}° per 100 m it reaches the target.', 'بئر منحنٍ: ضُبطت الفوهة على {a}° / −{i}° ليصل إلى الهدف مع تغير ميل {l}° وانحراف سمت {d}° لكل 100 م.'],
devOn: ['Curved hole from {a}° / −{i}°, lift {l}° and drift {d}° per 100 m (not aimed).', 'بئر منحنٍ من {a}° / −{i}°، تغير ميل {l}° وانحراف سمت {d}° لكل 100 م (دون توجيه).'],
znHits: ['Zones:', 'النطاقات:'], znMain: ['main', 'الرئيسي'], znMissed: ['not reached', 'لا يُصاب'],
exCas: ['Casing', 'التبطين'], exSamp: ['Samples', 'العينات'], exSampV: ['{c} core + {p} percussion + {q} QA/QC', '{c} لب + {p} دقّي + {q} ضبط جودة'], exGam: ['Gamma log', 'التسجيل الإشعاعي'], exNQ: ['NQ core', 'لب NQ'], exDays: ['Rig days', 'أيام الحفار'],
exCont: ['Stop depth if the zone is not met', 'عمق التوقف إذا لم يُصَب النطاق'], exTrk: ['Track to the pad', 'الطريق إلى المنصة'], exFlood: ['Distance to a drainage channel', 'البعد عن مجرى السيل'],
dsOne: ['Driller sheet for this hole', 'ورقة الحفّار لهذا البئر'], dsTitle: ['Drilling instructions', 'تعليمات الحفر'], dsSetup: ['Rig set-up', 'ضبط الحفار'], dsAimed: ['set steeper/rotated to allow for {l}°/100 m lift and {d}°/100 m drift', 'مضبوط لتعويض تغير ميل {l}°/100 م وانحراف سمت {d}°/100 م'],
dsPlanned: ['Planned', 'المخطط'], dsSwitch: ['Core runs', 'مقاطع الحفر اللبّي'], dsLog: ['Planned intervals', 'المقاطع المخططة'], dsWork: ['Method — expected', 'الطريقة — المتوقع'], dsCasing: ['casing through overburden', 'تبطين خلال الغطاء'], dsExp: ['expected', 'المتوقع'], dsRules: ['Rules', 'تعليمات'],
dsR1: ['Drill percussion to {a} m along the hole, then change to core.', 'احفر دقّيًا حتى {a} م على طول البئر، ثم تحول إلى الحفر اللبّي.'],
dsR2: ['If the alteration or the zone has not been met by {a} m, continue coring to {b} m. If it is still not met, stop and call the geologist.', 'إذا لم يظهر التغاير أو النطاق حتى {a} م، استمر في الحفر اللبّي حتى {b} م. إذا لم يظهر بعدها، توقف واستدعِ الجيولوجي.'],
dsRp: ['Drill percussion to the end of hole at {a} m.', 'احفر دقّيًا حتى نهاية البئر عند {a} م.'], dsRc: ['Core the whole hole to {a} m.', 'احفر لبّيًا البئر كله حتى {a} م.'],
dsR2p: ['If the alteration or the zone has not been met by {a} m, continue to {b} m. If it is still not met, stop and call the geologist.', 'إذا لم يظهر التغاير أو النطاق حتى {a} م، استمر حتى {b} م. إذا لم يظهر بعدها، توقف واستدعِ الجيولوجي.'],
dsR3: ['Survey the hole at least every 30 m and at the end of hole; report any change of more than 2° at once.', 'امسح البئر كل 30 م على الأقل وعند نهايته؛ وأبلغ فورًا عن أي تغير يزيد على 2°.'],
dsNQ: ['Reduce core to NQ from {d} m.', 'خفّض قطر اللب إلى NQ من {d} م.'], dsGamma: ['Gamma-log the open hole before casing is pulled.', 'سجّل البئر إشعاعيًا وهو مفتوح قبل سحب التبطين.'],
dsSamp: ['Samples: core every {c} m (honour contacts), percussion every {p} m; insert {q}% blanks, standards and duplicates.', 'العينات: اللب كل {c} م (مع احترام الحدود)، والدقّي كل {p} م؛ أدرج {q}% عينات فارغة وقياسية ومكررة.'],
dsGeo: ['Geologist', 'الجيولوجي'], dsDriller: ['Drilling supervisor', 'مشرف الحفر'], dsDate: ['Date', 'التاريخ'],
mineDone: ['Collar, survey, interval tables and DXF exported.', 'تم تصدير جداول الفوهات والمسح والمقاطع وملف DXF.'], accClick: ['Click the map to set the access point.', 'انقر على الخريطة لتحديد نقطة الوصول.'],
thPhit: ['P(hit)', 'احتمال الإصابة'], thPwin: ['P(in core)', 'احتمال داخل اللب'], thDays: ['Days', 'أيام'], gOnly: ['gamma only', 'إشعاعي فقط'],
kDays: ['rig days', 'أيام الحفار'], kSamples: ['samples', 'عينة'], kTrk: ['new tracks', 'طرق جديدة'],
xCamp: ['Campaign', 'الحملة'], xAssay: ['Assays', 'التحاليل'], xTrkC: ['Track cost', 'تكلفة الطرق'], xExtra: ['Casing, logging, assays', 'التبطين والتسجيل والتحاليل'], xUnc: ['Uncertainty and deviation', 'عدم اليقين والانحراف'],
xAz0: ['Collar azimuth', 'سمت الفوهة'], xInc0: ['Collar dip', 'ميل الفوهة'], xEllA: ['Pierce scatter, strike (m)', 'تشتت الاختراق، المضرب (م)'], xEllB: ['Pierce scatter, dip (m)', 'تشتت الاختراق، الميل (م)'], xWinLo: ['Window from (m)', 'النافذة من (م)'], xWinHi: ['Window to (m)', 'النافذة إلى (م)'],
xNC: ['Core samples', 'عينات اللب'], xNP: ['Percussion samples', 'عينات الدقّي'], xNQ: ['QA/QC samples', 'عينات الضبط'], xCoreWins: ['Core windows (m)', 'نوافذ اللب (م)'], xPlusS: ['Probability and field', 'الاحتمالات والميدان'], xDrl: ['Drilled holes', 'الآبار المحفورة'],
lgDrl: ['Drilled hole and intercept', 'بئر محفور ونقطة التقاطع'], lgTr: ['Trench (strike and dip)', 'خندق (المضرب والميل)'], lgTrk: ['Planned track (grade ≤ {g}°)', 'طريق مخطط (انحدار ≤ {g}°)'], lgFlood: ['Drainage channel > {a} ha and {b} m buffer', 'مجرى سيل > {a} هكتار ومسافة أمان {b} م'],
aimFail: ['The curving hole could not be aimed at the target: check the deviation rates.', 'تعذّر توجيه البئر المنحني إلى الهدف: راجع معدلات الانحراف.'],
devMiss: ['With the expected deviation the hole does not cut the zone.', 'مع الانحراف المتوقع لا يقطع البئر النطاق.'],
mcLow: ['Only {p}% of the simulated holes cut the zone before the end of hole: deepen the hole or reduce the uncertainty.', 'فقط {p}% من الآبار المحاكاة تقطع النطاق قبل نهاية البئر: عمّق البئر أو قلل عدم اليقين.'],
rigDepth: ['End of hole {d} m is beyond the rig capacity of {m} m.', 'نهاية البئر {d} م تتجاوز قدرة الحفار {m} م.'], rigInc: ['Inclination {i}° is flatter than the rig can drill ({m}°).', 'الميل {i}° أقل مما يستطيعه الحفار ({m}°).'],
waterPerc: ['Percussion continues {d} m (vertical) below the water table: wet samples, a booster or earlier coring may be needed.', 'الحفر الدقّي يستمر {d} م (رأسيًا) أسفل منسوب المياه: عينات مبتلة وقد يلزم ضاغط إضافي أو بدء اللب مبكرًا.'],
floodPad: ['The pad is {d} m from a drainage channel draining {a} ha: flash-flood risk.', 'المنصة على بعد {d} م من مجرى يصرّف {a} هكتار: خطر سيول.'],
licOut: ['The collar is outside the licence boundary.', 'الفوهة خارج حدود الترخيص.'], exclIn: ['The collar is inside an exclusion zone.', 'الفوهة داخل منطقة محظورة.'],
trkNo: ['No track within a grade of {g}° reaches this pad from the access point.', 'لا يصل طريق بانحدار ≤ {g}° من نقطة الوصول إلى هذه المنصة.'], trkErr: ['Set the access point inside the DEM.', 'حدد نقطة الوصول داخل نموذج الارتفاعات.'], trkInfo: ['New tracks {k} km reach {n} of {m} pads.', 'طرق جديدة {k} كم تصل إلى {n} من {m} منصات.'],
dipPar: ['Within the dip range (±{d}°) the hole becomes parallel to the zone: no core window covers every dip. Reduce the uncertainty with a pilot hole or change the hole direction.', 'ضمن مدى الميل (±{d}°) يصبح البئر موازيًا للنطاق: لا توجد نافذة لبّية تغطي كل الميول. قلّل عدم اليقين ببئر استطلاعي أو غيّر اتجاه البئر.'], dipPast: ['Within the dip range (±{d}°) the contact passes the collar: for some dips the hole starts beyond the zone. Move the collar or reduce the uncertainty.', 'ضمن مدى الميل (±{d}°) يمر التماس بالفوهة: لبعض الميول يبدأ البئر بعد النطاق. انقل الفوهة أو قلّل عدم اليقين.'], zoneMiss: ['Parallel zone not reached by this hole: {z}.', 'نطاق موازٍ لا يصيبه هذا البئر: {z}.'], ore2: ['Parallel zone', 'نطاق موازٍ']
});
Object.assign(TX, {
mFile: ['File', 'ملف'], mImport: ['Import', 'استيراد'], mExport: ['Export', 'تصدير'], mData: ['Data', 'البيانات'], mPlan: ['Planning', 'التخطيط'], mAnal: ['Analysis', 'التحليل'], mView: ['View', 'عرض'], mHelp: ['Help', 'مساعدة'],
miNew: ['New project…', 'مشروع جديد…'], miOpen: ['Open project…', 'فتح مشروع…'], miRecent: ['Recent projects', 'المشاريع الأخيرة'], miSave: ['Save', 'حفظ'], miSaveAs: ['Save as…', 'حفظ باسم…'], miPrint: ['Print', 'طباعة'], miExample: ['Load the worked example', 'تحميل المثال التوضيحي'],
miImpTable: ['Table (Excel / CSV)…', 'جدول (Excel / CSV)…'], miImpDem: ['Elevation model (DEM)…', 'نموذج الارتفاعات (DEM)…'], miImpSat: ['Satellite image…', 'صورة فضائية…'], miImpGeo: ['Geological map…', 'خريطة جيولوجية…'], miImpGis: ['GIS layer (SHP, KML, GeoJSON, DXF, CSV)…', 'طبقة GIS (SHP و KML و GeoJSON و DXF و CSV)…'], miImpProj: ['Project file (.dhp.json)…', 'ملف مشروع (.dhp.json)…'],
miXlsx: ['Excel report', 'تقرير Excel'], miMine: ['Mining software files (ZIP)', 'ملفات برامج التعدين (ZIP)'], miDrl: ['Driller sheets', 'أوراق الحفّار'], miPng: ['Map image (PNG)', 'صورة الخريطة (PNG)'], miTif: ['Georeferenced map (GeoTIFF)', 'خريطة مرجعة جغرافيًا (GeoTIFF)'], miKml: ['Google Earth (KML)', 'Google Earth (KML)'], miGpx: ['GPS (GPX)', 'GPS (GPX)'],
nExp: ['Site and coordinates', 'الموقع والإحداثيات'], nDem: ['Elevation model', 'نموذج الارتفاعات'], nImg: ['Images and GIS layers', 'الصور وطبقات GIS'], nStr: ['Structure', 'التركيب'], nRd: ['Field readings (dip and dip direction)', 'القراءات الحقلية (الميل واتجاهه)'],
nTr: ['Table: trenches', 'جدول: الخنادق'], nZn: ['Table: parallel zones', 'جدول: النطاقات الموازية'], nDrl: ['Table: drilled holes', 'جدول: الآبار المحفورة'], nSv: ['Table: down-hole surveys', 'جدول: قراءات المسح داخل الآبار'], nAs: ['Table: assays', 'جدول: التحاليل'],
nDrill: ['Drilling setup', 'إعداد الحفر'], nHoles: ['Table: planned holes', 'جدول: الآبار المقترحة'], nCore: ['Coring and cost', 'اللباب والتكلفة'], nField: ['Field logistics', 'التشغيل الحقلي'],
nUnc: ['Uncertainty and deviation', 'عدم اليقين وانحراف البئر'], nFit: ['Drilled holes and structure update', 'الآبار المحفورة وتحديث التركيب'], nRes: ['Results table', 'جدول النتائج'],
miSide: ['Project panel', 'لوحة المشروع'], miProps: ['Hole details panel', 'لوحة تفاصيل البئر'], miGrid: ['Data table', 'جدول البيانات'], miAr: ['العربية', 'العربية'], miEn: ['English', 'English'], miMth: ['Methods and equations', 'الطرق والمعادلات'], miAbout: ['About', 'حول البرنامج'],
tbNew: ['New', 'جديد'], tbOpen: ['Open', 'فتح'], tbSave: ['Save', 'حفظ'], tbImp: ['Import', 'استيراد'], tbMine: ['Mining ZIP', 'ملفات التعدين'], tbDrl: ['Driller sheets', 'أوراق الحفّار'], tbMap: ['Map image', 'صورة الخريطة'],
gt_holes: ['Planned holes', 'الآبار المقترحة'], gt_trenches: ['Trenches', 'الخنادق'], gt_zones2: ['Parallel zones', 'النطاقات الموازية'], gt_drilled: ['Drilled holes', 'الآبار المحفورة'], gt_svRows: ['Surveys', 'المسح داخل الآبار'], gt_assays: ['Assays', 'التحاليل'], gt_results: ['Results', 'النتائج'],
gAdd: ['Row', 'صف'], gCsv: ['Export CSV', 'تصدير CSV'], gClear: ['Clear table', 'مسح الجدول'], gCleared: ['Table cleared (Undo restores it)', 'تم مسح الجدول (التراجع يعيده)'], gEdit: ['Edit in table', 'تحرير في الجدول'], gEmpty: ['No rows yet. Add a row, paste from Excel, or import a file.', 'لا توجد صفوف بعد. أضف صفًا أو الصق من Excel أو استورد ملفًا.'],
gPaste: ['Tip: copy cells in Excel and paste into any cell here.', 'تلميح: انسخ خلايا من Excel والصقها في أي خلية هنا.'], gPasted: ['{n} rows pasted', 'تم لصق الصفوف: {n}'], nRows: ['{n} rows', 'عدد الصفوف: {n}'],
svD: ['Depth (m)', 'العمق (م)'], asVal: ['Value', 'القيمة'], asName: ['Assay name and unit', 'اسم التحليل ووحدته'],
svN2: ['Down-hole surveys and assays are entered in the data table (paste from Excel or import a CSV/XLSX file). Surveys: hole, depth, azimuth, dip. Assays: hole, from, to, value; the length-weighted mean over each logged intercept is shown below, in the long section and in Excel.', 'تُدخل قراءات المسح داخل الآبار والتحاليل في جدول البيانات (بلصقها من Excel أو باستيراد ملف CSV أو XLSX). المسح: البئر والعمق والسمت والميل. التحاليل: البئر ومن وإلى والقيمة، ويظهر المتوسط الموزون بالطول على كل تقاطع مسجل في الجدول أدناه وفي المقطع الطولي وفي Excel.'],
svEdit: ['Edit surveys', 'تحرير المسح'], asEdit: ['Edit assays', 'تحرير التحاليل'],
stHoles: ['{n} of {N} holes planned', 'الآبار المخططة: {n} من {N}'], stMeters: ['Total', 'الإجمالي'], stLayers: ['{n} layers', 'الطبقات: {n}'], untitled: ['Untitled project', 'مشروع بلا اسم'],
close: ['Close', 'إغلاق'], saName: ['Project name (also the file name)', 'اسم المشروع (وهو اسم الملف أيضًا)'], recOpen: ['Open', 'فتح'], recNone: ['No recent projects yet. Projects appear here after you save or open them.', 'لا توجد مشاريع حديثة بعد. تظهر المشاريع هنا بعد حفظها أو فتحها.'],
aboutN: ['Version 2.6 (offline). Islam Azab, Nuclear Materials Authority, Egypt. Free and open source under the MIT licence; cite the Zenodo DOI given in the repository.', 'الإصدار 2.6 (يعمل دون إنترنت). إسلام عزب، هيئة المواد النووية، مصر. برنامج حر مفتوح المصدر برخصة MIT، ويُستشهد به بمعرّف Zenodo المذكور في المستودع.'],
npH: ['New project', 'مشروع جديد'], npN: ['Start a clean project at a new exposure. Trenches, zones, drilled holes, surveys and assays start empty.', 'ابدأ مشروعًا نظيفًا عند مكشف جديد. تبدأ الخنادق والنطاقات والآبار المحفورة والمسح والتحاليل فارغة.'],
npZ0N: ['Leave the elevation empty to read it from the kept elevation model.', 'اترك الارتفاع فارغًا لقراءته من نموذج الارتفاعات المحتفظ به.'], npKeep: ['Keep from the current project', 'احتفظ من المشروع الحالي بـ'], npKCost: ['costs, rig, sampling and logistics settings', 'إعدادات التكلفة والحفّار والعينات والتشغيل'],
npKDem: ['elevation model', 'نموذج الارتفاعات'], npKImg: ['images and maps', 'الصور والخرائط'], npKVec: ['GIS layers', 'طبقات GIS'], npOk: ['Create', 'إنشاء'], npSave: ['Save current, then create', 'احفظ الحالي ثم أنشئ'], npDone: ['New project created', 'تم إنشاء المشروع الجديد'],
ipH: ['Import a table', 'استيراد جدول'], ipPick: ['Choose file…', 'اختر ملفًا…'], ipPickN: ['CSV, TXT, TSV or Excel .xlsx', 'CSV أو TXT أو TSV أو Excel ‏.xlsx'], ipTarget: ['Import as', 'استيراد كـ'], ipSheet: ['Sheet', 'الورقة'], ipHdr: ['First row holds column names', 'الصف الأول أسماء الأعمدة'],
ipMode: ['Existing rows', 'الصفوف الحالية'], ipAppend: ['Keep and add', 'إبقاء والإضافة'], ipReplace: ['Replace', 'استبدال'], ipCoord: ['Coordinates in file', 'الإحداثيات في الملف'], ipUtm: ['UTM easting/northing (zone {z})', 'UTM شرقي/شمالي (النطاق {z})'], ipGeo: ['Longitude/latitude (degrees)', 'خط الطول/خط العرض (درجات)'],
ipCodeVal: ['Code that marks the zone', 'الرمز الدال على النطاق'], ipCode: ['Code / lithology', 'الرمز / نوع الصخر'],
ipIcptN: ['Reads an interval log (hole, from, to, code). For each drilled hole the first From and last To of the rows carrying the chosen code become its logged intercept.', 'يقرأ سجل فترات (البئر، من، إلى، الرمز). لكل بئر محفور يصبح أول «من» وآخر «إلى» للصفوف التي تحمل الرمز المختار هو التقاطع المسجل.'],
ipHolesN: ['With easting and northing the holes are planned from fixed pads; without them, by depth and offset along strike.', 'مع الإحداثيات الشرقية والشمالية تُخطط الآبار من مواقع ثابتة، ودونها بالعمق والإزاحة على امتداد المضرب.'],
ipT_holes: ['Planned holes', 'آبار مقترحة'], ipT_trenches: ['Trenches (structure points)', 'خنادق (نقاط تركيبية)'], ipT_zones2: ['Parallel zones', 'نطاقات موازية'], ipT_drilled: ['Drilled holes (collars)', 'آبار محفورة (رؤوس الآبار)'], ipT_svRows: ['Down-hole surveys', 'مسح داخل الآبار'], ipT_assays: ['Assays', 'تحاليل'], ipT_icpt: ['Intercepts from an interval log', 'تقاطعات من سجل فترات'],
ipCol: ['Column {n}', 'العمود {n}'], ipPrev: ['Preview ({n} data rows); mapped columns are highlighted', 'معاينة (صفوف البيانات: {n})، والأعمدة المربوطة مظللة'], ipOk: ['Import', 'استيراد'],
ipMiss: ['Choose a column for: {f}', 'اختر عمودًا لـ: {f}'], ipNone: ['No usable rows ({s} skipped for missing values).', 'لا توجد صفوف صالحة (تم تخطي {s} لنقص القيم).'], ipDone: ['{n} rows imported, {s} skipped', 'صفوف مستوردة: {n}، ومتخطاة: {s}'],
ipIcptDone: ['Drilled holes updated: {u}; not found: {m}.', 'آبار محفورة محدّثة: {u}، غير موجودة: {m}.'], ipCodeNeed: ['Type the code that marks the zone.', 'اكتب الرمز الدال على النطاق.'],
ipErr: ['Could not read the file: {e}', 'تعذرت قراءة الملف: {e}'], ipEmpty: ['the file has no rows', 'الملف لا يحتوي على صفوف'], ipXls: ['old .xls format; save it as .xlsx or CSV in Excel', 'صيغة ‎.xls القديمة؛ احفظه بصيغة ‎.xlsx أو CSV من Excel']
});
Object.assign(TX, {
sXs: ['Target at a fault intersection', 'هدف عند تقاطع كسرين'], nXs: ['Fault intersection (linear target)', 'تقاطع كسرين (هدف خطي)'],
xOn: ['Ore lenses sit where the main fault meets a second fault', 'العدسات المعدنية عند تقاطع الفالق الرئيسي مع فالق ثانٍ'],
xOnN: ['The main fault is the structure in step 4 (dip, dip direction, exposure). Targets then lie on the line where the two faults meet, at the depth you give each hole; the offset column moves a target across that line inside the main fault (for side holes and fans).', 'الفالق الرئيسي هو التركيب المعرّف في الخطوة 4 (الميل واتجاهه والمكشف). تقع الأهداف عندئذ على خط تقاطع الفالقين عند العمق المحدد لكل بئر، وعمود الإزاحة يحرّك الهدف عرضيًا على جانبي الخط داخل الفالق الرئيسي (للآبار الجانبية والمراوح).'],
xBH: ['Second fault', 'الفالق الثاني'], xDip: ['Dip (°)', 'الميل (°)'], xDd: ['Dip direction (°)', 'اتجاه الميل (°)'],
xpExp: ['Passes through the exposure', 'يمر بالمكشف'], xpPt: ['Passes through a point', 'يمر بنقطة محددة'], xZ: ['Elevation (m, empty = exposure)', 'المنسوب (م، فارغ = المكشف)'],
xLensH: ['Lens size', 'حجم العدسة'], xR: ['Half-width across the line (m)', 'نصف العرض حول الخط (م)'], xLen: ['Length along the plunge (m)', 'الطول على امتداد الانغماس (م)'],
xDirH: ['Hole direction', 'اتجاه البئر'], xaBest: ['Balanced (recommended)', 'متوازن (موصى به)'], xaMain: ['As set in drilling setup', 'كما في إعداد الحفر'],
xDirN: ['Balanced: the drillable direction (within the inclination limits of the best-pad search and the rig) that best keeps at least 60° to the line, 45° to the main fault and 30° to the second fault.', 'المتوازن: الاتجاه القابل للحفر (ضمن حدود الميل في البحث عن أفضل منصة وحدود الحفار) الذي يحقق أفضل توازن بين 60° على الأقل مع الخط و45° مع الفالق الرئيسي و30° مع الفالق الثاني.'],
xiLine: ['Intersection line plunges <b>{p}°</b> towards <b>{t}°</b>; pitch {r}° from strike in the main fault; the faults meet at {d}°.', 'خط التقاطع ينغمس <b>{p}°</b> نحو <b>{t}°</b>، وانحرافه في الفالق الرئيسي {r}° من المضرب، والزاوية بين الفالقين {d}°.'],
xiPs: ['It reaches the exposure level at E {e}, N {n}.', 'يصل إلى منسوب المكشف عند E {e} و N {n}.'],
xiUnc: ['With the dip uncertainties the line direction may be off by up to {u}° (about {m} m sideways per 100 m along the line).', 'مع عدم اليقين في الميول قد ينحرف اتجاه الخط حتى {u}° (نحو {m} م جانبيًا لكل 100 م على الخط).'],
xiNarrow: ['The faults meet at a small angle: measure both carefully, in more than one trench.', 'الفالقان يتقاطعان بزاوية صغيرة: قس كلًا منهما بعناية وفي أكثر من خندق.'],
xiBest: ['Balanced direction: <b>{a}° / −{i}°</b> (to the line {g}°, main fault {ba}°, second fault {bb}°).', 'الاتجاه المتوازن: <b>{a}° / −{i}°</b> (مع الخط {g}°، والفالق الرئيسي {ba}°، والفالق الثاني {bb}°).'],
xiVert: ['Vertical holes: the target is straight below the collar on the line.', 'آبار رأسية: الهدف رأسيًا أسفل الفوهة على الخط.'],
xiStep: ['Suggested spacing along the plunge: {s} {m} (every {z} {m} of depth).', 'الفاصل المقترح على امتداد الانغماس: {s} {m} (كل {z} {m} من العمق).'],
xsPlunge: ['Add 3 targets down the plunge', 'أضف 3 أهداف على امتداد الانغماس'], xsFan: ['Add side holes to the selected hole', 'أضف آبارًا جانبية للبئر المختار'],
xsBtnN: ['Side holes aim 1.5 half-widths either side of the line at the same depth; with fixed pads they are drilled from the same pad as a fan.', 'الآبار الجانبية تستهدف 1.5 من نصف العرض على جانبي الخط عند العمق نفسه، ومع المواقع الثابتة تُحفر من المنصة نفسها كمروحة.'],
xsNeed: ['Turn on the intersection target first.', 'فعّل هدف التقاطع أولًا.'], xsAdded: ['{n} targets added, {z} m deeper each', 'أُضيفت {n} أهداف، كل منها أعمق بـ {z} م'],
xsFanFix: ['Two fan holes added from the same pad, {d} m either side of the line', 'أُضيف بئران في مروحة من المنصة نفسها، على بعد {d} م من جانبي الخط'], xsFanPar: ['Two side holes added, {d} m either side of the line', 'أُضيف بئران جانبيان على بعد {d} م من جانبي الخط'],
xsPar: ['The two faults are almost parallel: their intersection is undefined.', 'الفالقان متوازيان تقريبًا: خط تقاطعهما غير محدد.'],
xsFlat: ['The intersection line is almost horizontal (plunge {p}°): target it with holes across the line, not by depth.', 'خط التقاطع شبه أفقي (انغماس {p}°): استهدفه بآبار عرضية عليه لا بالعمق.'],
xsMiss: ['The hole passes {d} m from the intersection line and misses the lens.', 'البئر يمر على بعد {d} م من خط التقاطع ولا يصيب العدسة.'],
xsGamma: ['The hole runs close to the intersection line ({g}°): a small error in the line misses the lens.', 'البئر قريب من موازاة خط التقاطع ({g}°): خطأ صغير في الخط يفوّت العدسة.'],
xsBetaB: ['The hole is almost parallel to the second fault ({b}°): it will be hard to recognise in the core.', 'البئر شبه موازٍ للفالق الثاني ({b}°): سيصعب التعرف عليه في اللب.'],
xsLow: ['Only {p}% of the simulations pass within the lens (90% within {d} m): add side holes or a fan.', '{p}% فقط من المحاكاات تمر داخل العدسة (90% ضمن {d} م): أضف آبارًا جانبية أو مروحة.'],
xsLab: ['intersection line {p}°', 'خط التقاطع {p}°'], xsName: ['intersection line', 'خط التقاطع'],
xdAng: ['Angles: line · main fault · second fault', 'الزوايا: الخط · الفالق الرئيسي · الفالق الثاني'], xdAngN: ['aim for ≥ 60° · 45° · 30°', 'المستهدف ≥ 60° · 45° · 30°'],
xdDist: ['Closest approach to the line', 'أقرب مسافة إلى الخط'], xdAt: ['at {s} m down the hole', 'عند {s} م على البئر'], xdLens: ['inside the lens (r = {r} m) {a} – {b} m', 'داخل العدسة (r = {r} م) من {a} إلى {b} م'],
xdP: ['Chance of passing through the lens', 'احتمال المرور بالعدسة'], xdPN: ['lens {r} m × {l} m on the line at the target depth; 90% of runs within {d} m of the lens; rejected realizations {k}', 'عدسة {r} م × {l} م على الخط عند عمق الهدف؛ 90% من المحاكاة ضمن {d} م من العدسة؛ محاكاة مرفوضة {k}'],
thGam: ['To line (°)', 'مع الخط (°)'], thDl: ['From line (m)', 'عن الخط (م)'], thPlens: ['P(lens)', 'احتمال العدسة'],
xsPar1: ['Main fault: dip, dip direction', 'الفالق الرئيسي: الميل، اتجاه الميل'], xsPar2: ['Second fault: dip, dip direction', 'الفالق الثاني: الميل، اتجاه الميل'], xsPlg: ['Intersection line: plunge, trend', 'خط التقاطع: الانغماس، الاتجاه'],
xsRake: ['Pitch in the main fault (° from strike)', 'الانحراف في الفالق الرئيسي (° من المضرب)'], xsDih: ['Angle between the faults (°)', 'الزاوية بين الفالقين (°)'], xsPs: ['Line at the exposure level: E, N, elevation', 'الخط عند منسوب المكشف: E، N، المنسوب'],
xsSpread: ['Possible error of the line direction (°)', 'الخطأ المحتمل في اتجاه الخط (°)'], xsBestS: ['Balanced hole direction: azimuth, dip', 'الاتجاه المتوازن للبئر: السمت، الميل']
});
Object.assign(TX, {
fv3d: ['3D', 'ثلاثي الأبعاد'], fvStereo: ['Stereonet', 'الإسقاط الاستريوغرافي'], fvQc: ['QA/QC', 'ضبط الجودة'],
miImpLas: ['Gamma log (LAS)…', 'تسجيل إشعاعي (LAS)…'], miGeoJson: ['GIS: GeoJSON', 'GIS: GeoJSON'], miShp: ['GIS: Shapefile (ZIP)', 'GIS: Shapefile (ZIP)'], miReport: ['Programme report (print / PDF)', 'تقرير البرنامج (طباعة / PDF)'],
miField: ['Field mode (phone GPS)', 'الوضع الميداني (GPS الهاتف)'], miSpacing: ['Spacing study…', 'دراسة التباعد…'], miNext: ['Suggest next holes…', 'اقتراح الآبار التالية…'],
nOc: ['Table: oriented core', 'جدول: اللب الموجَّه'], nQc: ['Table: QA/QC samples', 'جدول: عينات ضبط الجودة'], nCp: ['Table: contact points', 'جدول: نقاط التلامس'], nDp: ['Table: dip with depth', 'جدول: الميل مع العمق'], nIcp: ['Table: significant intercepts', 'جدول: التقاطعات المهمة'],
nSurf: ['Target surface (contact, cupola)', 'سطح الهدف (تلامس، قبة)'], nOcS: ['Oriented core and fracture sets', 'اللب الموجَّه ومجموعات الكسور'], nGam: ['Gamma logs and intercepts', 'التسجيل الإشعاعي والتقاطعات'], nQcS: ['QA/QC', 'ضبط الجودة'],
gt_ocRows: ['Oriented core', 'اللب الموجَّه'], gt_qcRows: ['QA/QC', 'ضبط الجودة'], gt_cpRows: ['Contact points', 'نقاط التلامس'], gt_dipRows: ['Dip with depth', 'الميل مع العمق'], gt_icpts: ['Intercepts', 'التقاطعات'],
ipT_ocRows: ['Oriented core (alpha, beta)', 'لب موجَّه (ألفا، بيتا)'], ipT_qcRows: ['QA/QC samples', 'عينات ضبط الجودة'], ipT_cpRows: ['Contact / surface points', 'نقاط التلامس / السطح'],
// target kinds
xkFault2: ['Two faults', 'فالقان'], xkShoot: ['Ore shoot (slip)', 'جسم خام منغمس (الحركة)'], xkFold: ['Fold hinge', 'مفصل طية'], xkPipe: ['Pipe / breccia', 'أنبوب / بريشيا'],
xkN_fault2: ['Lenses where the main fault meets a second fault: the target is their intersection line.', 'عدسات حيث يلتقي الفالق الرئيسي بفالق ثانٍ: الهدف خط تقاطعهما.'],
xkN_shoot: ['Ore shoots in dilational jogs plunge at right angles to the slip direction, inside the main fault. Give the slickenline rake and the sense of movement.', 'الأجسام الخام في الانحناءات المنفتحة تنغمس عموديًا على اتجاه الحركة داخل الفالق الرئيسي. أدخل زاوية خدوش الحركة واتجاه الحركة.'],
xkN_fold: ['Saddle reefs and hinge-zone ore: the target is the fold axis, the intersection of the two limbs, through a point on the hinge.', 'العروق السرجية وتمعدن منطقة المفصل: الهدف محور الطية، وهو تقاطع الجناحين، مارًا بنقطة على المفصل.'],
xkN_pipe: ['A breccia pipe, chimney or stockwork body: a cylinder of the given radius around a plunging axis. The core window covers the whole chord through it.', 'أنبوب بريشيا أو مدخنة أو جسم شبكي: أسطوانة بنصف القطر المحدد حول محور منغمس. نافذة اللب تغطي الوتر كاملًا.'],
shRake: ['Slickenline rake from strike (°)', 'زاوية الخدوش من المضرب (°)'], shDS: ['Dip-slip sense', 'الحركة على الميل'], shN: ['normal (hanging wall down)', 'عادية (الحائط المعلق لأسفل)'], shR: ['reverse (hanging wall up)', 'معكوسة (الحائط المعلق لأعلى)'],
shSS: ['Strike-slip sense', 'الحركة على المضرب'], shD: ['dextral', 'يمينية'], shS: ['sinistral', 'يسارية'],
fl1Dip: ['Limb 1 dip (°)', 'ميل الجناح 1 (°)'], fl1Dd: ['Limb 1 dip direction (°)', 'اتجاه ميل الجناح 1 (°)'], fl2Dip: ['Limb 2 dip (°)', 'ميل الجناح 2 (°)'], fl2Dd: ['Limb 2 dip direction (°)', 'اتجاه ميل الجناح 2 (°)'],
pPlunge: ['Axis plunge (°)', 'انغماس المحور (°)'], pTrend: ['Axis trend (°)', 'اتجاه المحور (°)'],
xpExpF: ['Hinge at the exposure', 'المفصل عند المكشف'], xpExpP: ['Pipe centre at the exposure', 'مركز الأنبوب عند المكشف'], xRp: ['Pipe radius (m)', 'نصف قطر الأنبوب (م)'], xRf: ['Hinge-zone half-width (m)', 'نصف عرض منطقة المفصل (م)'],
xiShoot: ['Ore-shoot line plunges <b>{p}°</b> towards <b>{t}°</b>, pitch {r}° from strike in the main fault (90° to the slip).', 'خط الجسم الخام ينغمس <b>{p}°</b> نحو <b>{t}°</b>، وانحرافه {r}° من المضرب في الفالق الرئيسي (عمودي على الحركة).'],
xiFold: ['Fold axis plunges <b>{p}°</b> towards <b>{t}°</b>; interlimb angle {d}°.', 'محور الطية ينغمس <b>{p}°</b> نحو <b>{t}°</b>، والزاوية بين الجناحين {d}°.'],
xiPipe: ['Pipe axis plunges <b>{p}°</b> towards <b>{t}°</b>, radius {r} m.', 'محور الأنبوب ينغمس <b>{p}°</b> نحو <b>{t}°</b>، ونصف قطره {r} م.'],
xiBestS: ['Balanced direction: <b>{a}° / −{i}°</b> (to the shoot {g}°, main fault {ba}°).', 'الاتجاه المتوازن: <b>{a}° / −{i}°</b> (مع الجسم الخام {g}°، والفالق الرئيسي {ba}°).'],
xiBestF: ['Balanced direction: <b>{a}° / −{i}°</b> (to the axis {g}°, limb 1 {ba}°, limb 2 {bb}°).', 'الاتجاه المتوازن: <b>{a}° / −{i}°</b> (مع المحور {g}°، والجناح 1 {ba}°، والجناح 2 {bb}°).'],
xiBestP: ['Best direction: <b>{a}° / −{i}°</b> ({g}° to the axis: the most drillable direction across the pipe).', 'أفضل اتجاه: <b>{a}° / −{i}°</b> ({g}° مع المحور: أكثر الاتجاهات القابلة للحفر عرضًا على الأنبوب).'],
xsMissT: ['The hole passes {d} m from the target axis and does not cut the body.', 'البئر يمر على بعد {d} م من محور الهدف ولا يقطع الجسم.'],
jogNone: ['Add trenches (step 4) to see where the fault opens.', 'أضف خنادق (الخطوة 4) لمعرفة أين ينفتح الفالق.'], jogH: ['Opening of the fault for this slip:', 'انفتاح الفالق لهذه الحركة:'],
jogOpen: ['dilational', 'منفتح'], jogClosed: ['compressional', 'منضغط'], jogNeutral: ['neutral', 'محايد'],
// dip with depth, cross-fault, vein sets
dpS: ['Dip changes with depth', 'الميل يتغير مع العمق'], dpOn: ['Use a dip–depth profile instead of a constant dip', 'استخدم منحنى الميل مع العمق بدل الميل الثابت'],
dpN: ['For listric faults and veins that flatten or steepen downwards. Rows: vertical depth below the exposure and the dip there; between rows the dip changes linearly. The ± dip uncertainty shifts the whole profile.', 'للفوالق المنحنية والعروق التي يقل ميلها أو يزيد مع العمق. الصفوف: العمق الرأسي تحت المكشف والميل عنده، وبين الصفوف يتغير الميل خطيًا. عدم اليقين ± في الميل يزيح المنحنى كله.'],
dpEdit: ['Edit dip with depth', 'تحرير الميل مع العمق'], dpFromOc: ['From oriented core', 'من اللب الموجَّه'], dpD: ['Depth below exposure (m)', 'العمق تحت المكشف (م)'],
dpInfo: ['{n} points: dip {a}° near the surface to {b}° at {d} m.', '{n} نقاط: الميل {a}° قرب السطح إلى {b}° عند {d} م.'], dpNone: ['Add at least one row (depth, dip).', 'أضف صفًا واحدًا على الأقل (العمق، الميل).'],
dpFew: ['Fewer than two oriented-core planes lie within 25° of the main structure.', 'أقل من قراءتين من اللب الموجَّه ضمن 25° من التركيب الرئيسي.'], dpDone: ['Dip profile from the core: {n} depth steps', 'منحنى الميل من اللب: {n} خطوات عمق'],
cfS: ['Offset by a cross-fault', 'إزاحة بفالق مستعرض'], cfOn: ['A cross-fault displaces the zone', 'فالق مستعرض يزيح النطاق'],
cfN: ['The block on the dip side of the cross-fault (its hanging wall) is moved by the throw (down) and the heave along the main strike. Targets beyond it move with the block; a hole that crosses the cross-fault before the target gets a warning.', 'الكتلة الواقعة في جهة ميل الفالق المستعرض (حائطه المعلق) تُزاح بمقدار الرمية (لأسفل) والإزاحة على امتداد المضرب الرئيسي. الأهداف خلفه تنتقل مع الكتلة، وينبّه البرنامج إذا عبر البئر الفالق المستعرض قبل الهدف.'],
cfDip: ['Cross-fault dip (°)', 'ميل الفالق المستعرض (°)'], cfDd: ['Dip direction (°)', 'اتجاه الميل (°)'], cfThrow: ['Throw, down (m)', 'الرمية لأسفل (م)'], cfHeave: ['Heave along strike (m)', 'الإزاحة على المضرب (م)'],
cfLab: ['cross-fault', 'فالق مستعرض'], cfCross: ['The hole crosses the cross-fault at {s} m (vertical depth {d} m), before the target: expect broken ground and check the offset.', 'البئر يعبر الفالق المستعرض عند {s} م (عمق رأسي {d} م) قبل الهدف: توقع صخرًا مكسرًا وتحقق من الإزاحة.'],
vgH: ['Generate a vein set', 'توليد مجموعة عروق'], vgN: ['Number of veins', 'عدد العروق'], vgSp: ['Spacing (m)', 'التباعد (م)'], vgT: ['Thickness (m)', 'السمك (م)'], vgStep: ['En-echelon step (m)', 'الإزاحة المتدرجة (م)'], vgLen: ['Vein length (m, 0 = long)', 'طول العرق (م، 0 = طويل)'],
vgGo: ['Fill the parallel zones', 'املأ النطاقات الموازية'], vgNote: ['Veins 2 … N are placed every spacing towards the footwall, each stepped along strike by the en-echelon step; with a length, a hole passing beside a vein does not count it.', 'تُوضع العروق من 2 إلى N كل تباعد نحو الحائط السفلي، وكل منها مزاح على المضرب بمقدار الإزاحة المتدرجة؛ ومع تحديد الطول لا يُحتسب العرق إذا مر البئر بجانبه.'],
vgDone: ['{n} veins in the set', '{n} عروق في المجموعة'], znU: ['Centre along strike (m)', 'المركز على المضرب (م)'], znLen: ['Length (m)', 'الطول (م)'],
// surface
sSurf: ['Target surface (contact or cupola roof)', 'سطح الهدف (تلامس أو سقف قبة)'], sfOn: ['The ore follows a surface, not a plane', 'التمعدن يتبع سطحًا لا مستوًى'],
sfN: ['For mineralisation under a granite cupola roof, along an unconformity or a contact. The surface is interpolated (thin-plate spline) through the contact points, the exposure and the intercepts of drilled holes; the ore lies within the given thickness below or above it.', 'للتمعدن تحت سقف قبة جرانيتية أو على سطح عدم توافق أو تلامس. يُستكمل السطح (بالشرائح الرقيقة) من نقاط التلامس والمكشف وتقاطعات الآبار المحفورة، والخامة ضمن السمك المحدد أسفله أو أعلاه.'],
sfExp: ['Include the exposure', 'ضمّن المكشف'], sfDrl: ['Include drilled-hole intercepts', 'ضمّن تقاطعات الآبار المحفورة'], sfT: ['Ore thickness (m)', 'سمك الخامة (م)'], sfSide: ['Ore lies', 'الخامة تقع'], sfBelow: ['below the surface', 'أسفل السطح'], sfAbove: ['above the surface', 'أعلى السطح'],
sfSm: ['Smoothing', 'التنعيم'], sfUnc: ['Surface uncertainty ± (m)', 'عدم اليقين في السطح ± (م)'], sfGrid: ['Grid spacing (m)', 'تباعد الشبكة (م)'], sfEdit: ['Edit contact points', 'تحرير نقاط التلامس'], sfGridGo: ['Plan a grid of holes', 'خطط شبكة آبار'],
sfHolesN: ['Holes are given by the target position (E, N) on the surface; with fixed pads, by the collar. Empty uncertainty = the leave-one-out error of the surface.', 'تُحدد الآبار بموقع الهدف (E، N) على السطح، ومع المواقع الثابتة بموقع الفوهة. عدم اليقين الفارغ = خطأ الاستبعاد الفردي للسطح.'],
sfHolesPanel: ['Surface target: holes are listed in the data table (target or collar E, N).', 'هدف سطحي: الآبار في جدول البيانات (موقع الهدف أو الفوهة E، N).'],
sfInfo: ['{n} points, typical spacing {s} m; leave-one-out error {lo} m; uncertainty used ±{u} m.', '{n} نقاط، والتباعد المعتاد {s} م؛ خطأ الاستبعاد الفردي {lo} م؛ وعدم اليقين المستخدم ±{u} م.'], sfRange: ['Surface elevations {a} – {b} m.', 'مناسيب السطح {a} – {b} م.'],
sfFew: ['The surface needs at least three points ({n} now).', 'يحتاج السطح إلى ثلاث نقاط على الأقل (الآن {n}).'], sfBad: ['The surface could not be fitted (duplicate points?).', 'تعذر حساب السطح (نقاط مكررة؟).'],
sfOpt: ['The best-pad search is not available for a surface target: choose another rig position.', 'البحث عن أفضل منصة غير متاح لهدف سطحي: اختر وضعًا آخر للماكينة.'], sfNeedXY: ['Give the E and N of the target (or of the collar with fixed pads).', 'أدخل E و N للهدف (أو للفوهة مع المواقع الثابتة).'],
sfNoHit: ['The hole does not reach the surface.', 'البئر لا يصل إلى السطح.'], sfAboveGround: ['The surface is above the exposure level here: nothing to drill to.', 'السطح هنا أعلى من منسوب المكشف: لا يوجد ما يُحفر إليه.'], sfFar: ['The target is {d} m from the nearest control point: the surface is extrapolated here.', 'الهدف على بعد {d} م من أقرب نقطة تحكم: السطح هنا مستقرأ.'],
sfGridDone: ['{n} holes planned on a {s} m grid', 'خُطط {n} بئرًا على شبكة {s} م'], sfGridNone: ['No grid node lies near the control points within the rig depth.', 'لا توجد عقدة شبكة قرب نقاط التحكم ضمن عمق الحفار.'], sfLab: ['target surface', 'سطح الهدف'], sfTE: ['Target E', 'E الهدف'], sfTN: ['Target N', 'N الهدف'],
// oriented core
sOc: ['Oriented core and fracture sets', 'اللب الموجَّه ومجموعات الكسور'],
ocN: ['Enter alpha (core axis to plane) and beta (clockwise looking down the hole, from the reference line to the lowest point of the ellipse) for each measured plane. The hole direction at that depth comes from its surveys (drilled holes) or the plan.', 'أدخل ألفا (بين محور اللب والمستوى) وبيتا (باتجاه عقارب الساعة بالنظر إلى أسفل البئر، من خط المرجع إلى أدنى نقطة في القطع الناقص) لكل مستوى مقيس. يُؤخذ اتجاه البئر عند ذلك العمق من قراءات المسح (للآبار المحفورة) أو من الخطة.'],
ocBoh: ['Reference: bottom of hole', 'المرجع: أسفل البئر'], ocToh: ['Reference: top of hole', 'المرجع: أعلى البئر'], ocEdit: ['Edit oriented core', 'تحرير اللب الموجَّه'], ocNet: ['Stereonet', 'الإسقاط الاستريوغرافي'],
ocA: ['Alpha (°)', 'ألفا (°)'], ocB: ['Beta (°)', 'بيتا (°)'], ocSet: ['Set', 'المجموعة'], ocRes: ['Dip / dip direction', 'الميل / اتجاه الميل'], ocNoHole: ['hole not found', 'البئر غير موجود'],
ocUseMain: ['Use as main', 'استخدم كرئيسي'], ocUseB: ['As second fault', 'كفالق ثانٍ'], ocNone: ['No oriented-core planes yet.', 'لا توجد قراءات لب موجَّه بعد.'], ocBad: ['{n} rows refer to holes that are not in the plan or the drilled-hole table.', '{n} صفوف تشير إلى آبار ليست في الخطة ولا في جدول الآبار المحفورة.'],
ocUsedMain: ['Main structure set to {d}° / {a}°', 'تم ضبط التركيب الرئيسي على {d}° / {a}°'], ocUsedB: ['Second fault set to {d}° / {a}°', 'تم ضبط الفالق الثاني على {d}° / {a}°'],
// stereonet
stK: ['Fracture sets (k-means, 0 = off)', 'مجموعات الكسور (k-means، 0 = إيقاف)'], stDen: ['Pole density', 'كثافة الأقطاب'], stTitle: ['Lower hemisphere, equal area', 'نصف الكرة السفلي، مساحة متساوية'],
stMain: ['main structure', 'التركيب الرئيسي'], stLine: ['second fault / limbs and target line', 'الفالق الثاني / الجناحان وخط الهدف'], stRd: ['field readings', 'قراءات حقلية'], stTr: ['trenches', 'خنادق'], stOc: ['oriented core', 'لب موجَّه'],
stHolesDir: ['planned hole directions', 'اتجاهات الآبار المخططة'], stN: ['{n} planes (poles plotted)', '{n} مستويات (مرسومة بأقطابها)'], stSet: ['set {k}: n = {n}, {d}° / {a}°', 'المجموعة {k}: n = {n}، {d}° / {a}°'],
stUseMain: ['Set {k} as main', 'المجموعة {k} كرئيسي'], stUseB: ['Set {k} as second fault', 'المجموعة {k} كفالق ثانٍ'],
// gamma logs and intercepts
sGam: ['Gamma logs and significant intercepts', 'التسجيل الإشعاعي والتقاطعات المهمة'],
gamN: ['Import down-hole gamma logs (LAS 2.0): the count rate is corrected for dead time, background is removed and the calibration factor gives eU. Intercepts are picked from the logs and from the assay table with a cut-off, a minimum length and a maximum internal dilution.', 'استورد تسجيلات أشعة جاما داخل الآبار (LAS 2.0): يُصحح معدل العد لزمن الموت، ويُطرح الخلفي، ويعطي معامل المعايرة قيمة eU. تُلتقط التقاطعات من التسجيلات ومن جدول التحاليل بحد أدنى للتركيز وطول أدنى وحد أقصى للتخفيف الداخلي.'],
gK: ['K factor (ppm eU per cps)', 'معامل المعايرة K (جزء في المليون eU لكل cps)'], gTau: ['Dead time (µs)', 'زمن الموت (ميكروثانية)'], gBg: ['Background (cps)', 'الخلفية (cps)'],
icH: ['Significant intercepts', 'التقاطعات المهمة'], icCut: ['Cut-off', 'الحد الأدنى للتركيز'], icMin: ['Minimum length (m)', 'الطول الأدنى (م)'], icDil: ['Max. internal waste (m)', 'أقصى تخفيف داخلي (م)'],
icLog: ['From gamma logs', 'من التسجيل الإشعاعي'], icAs: ['From assays', 'من التحاليل'], icEdit: ['Intercepts table', 'جدول التقاطعات'], icToDrl: ['Set drilled-hole intercepts from the best', 'اضبط تقاطعات الآبار المحفورة من الأفضل'],
lasNone: ['No logs imported.', 'لم تُستورد تسجيلات.'], lasCurve: ['Count curve', 'منحنى العد'], lasCps: ['unit {u} is missing or unknown: tick only if this curve is a raw count rate (cps)', 'الوحدة {u} مفقودة أو غير معروفة: علّم فقط إذا كان المنحنى معدل عدّ خام (cps)'], lasNoEU: ['unit {u} is not a count rate: not converted to eU (choose a cps curve; API units need a documented calibration outside the program)', 'الوحدة {u} ليست معدل عدّ: لا تُحوَّل إلى eU (اختر منحنى cps؛ وحدات API تحتاج معايرة موثقة خارج البرنامج)'], lasSat: ['{n} readings saturated (not used)', '{n} قراءة مشبعة (لا تُستخدم)'], lasDone: ['{n} logs imported', 'استُورد {n} تسجيل'], lasErr: ['{f}: {e}', '{f}: {e}'],
icInfo: ['{n} intercepts in {h} holes. Best: {m}', '{n} تقاطعات في {h} آبار. الأفضل: {m}'], icNone: ['No intercept above the cut-off.', 'لا يوجد تقاطع فوق الحد الأدنى.'],
icSrc: ['Source', 'المصدر'], icLen: ['Length (m)', 'الطول (م)'], icTT: ['True thickness (m)', 'السمك الحقيقي (م)'], icAvg: ['Average', 'المتوسط'], icGridN: ['Read-only: computed from the logs and assays.', 'للقراءة فقط: محسوبة من التسجيلات والتحاليل.'],
icNoMatch: ['No intercept matches a drilled-hole name.', 'لا يوجد تقاطع يطابق اسم بئر محفور.'], drPick: ['Contacts from', 'مصدر التماسات'], icSetN: ['{n} contacts now come from a grade cut-off, not from the geological log; they are marked in the drilled-holes table.', '{n} تماسات مأخوذة الآن من حد قطع للتركيز، لا من الوصف الجيولوجي؛ وهي معلَّمة في جدول الآبار المحفورة.'], icSet: ['{n} drilled holes updated', 'حُدّث {n} بئرًا محفورًا'],
// QA/QC
sQc: ['QA/QC of assays', 'ضبط جودة التحاليل'], qcN: ['Rows: sample id, type (STD, BLK or DUP), standard name, certified value and SD (standards), result, and original result (duplicates).', 'الصفوف: رقم العينة، والنوع (STD أو BLK أو DUP)، واسم المعيار، والقيمة المعتمدة وانحرافها (للمعايير)، والنتيجة، والنتيجة الأصلية (للمكررات).'],
qcBlk: ['Blank limit', 'حد الفراغ'], qcEdit: ['Edit QA/QC table', 'تحرير جدول ضبط الجودة'], qcCharts: ['Control charts', 'رسوم التحكم'],
qcId: ['Sample', 'العينة'], qcType: ['Type', 'النوع'], qcRef: ['Standard', 'المعيار'], qcExp: ['Certified', 'المعتمدة'], qcSd: ['SD', 'الانحراف'], qcVal: ['Result', 'النتيجة'], qcOrig: ['Original', 'الأصلية'],
qcStd: ['Standard {r}: n = {n}, bias {b}%, {i} within ±2 SD, {o} beyond ±3 SD.', 'المعيار {r}: n = {n}، الانحياز {b}%، {i} ضمن ±2 انحراف، و{o} خارج ±3.'], qcBlkR: ['Blanks: n = {n}, {f} above the limit {l}.', 'الفراغات: n = {n}، و{f} فوق الحد {l}.'],
qcDupR: ['Duplicates: n = {n}; HARD ≤ 10 % for {a}, ≤ 20 % for {b}.', 'المكررات: n = {n}؛ HARD ≤ 10% لـ {a}، و≤ 20% لـ {b}.'], qcNone: ['No QA/QC samples yet.', 'لا توجد عينات ضبط جودة بعد.'],
qcStdT: ['Standards (z-score)', 'المعايير (الدرجة المعيارية)'], qcBlkT: ['Blanks', 'الفراغات'], qcDupT: ['Duplicates (±10 %, ±20 %)', 'المكررات (±10%، ±20%)'], qcBias: ['bias', 'الانحياز'],
// long section GT, 3D
lsGT: ['Grade × thickness', 'التركيز × السمك'], gtNone: ['No intercepts to contour (gamma logs or assays).', 'لا توجد تقاطعات لرسم الكنتور (تسجيلات أو تحاليل).'], gtLeg: ['grade × true thickness', 'التركيز × السمك الحقيقي'],
gtTrend: ['The higher grade × thickness values line up at {a}° from horizontal, deepening to the {s} in this view.', 'القيم الأعلى للتركيز × السمك تصطف بزاوية {a}° من الأفقي، وتتعمق نحو {s} في هذا المنظر.'], gtLeft: ['left', 'اليسار'], gtRight: ['right', 'اليمين'],
gtCmp: ['Geometric target line: plunge {p}°.', 'خط الهدف الهندسي: انغماس {p}°.'],
v3Ex: ['Vertical exaggeration', 'المبالغة الرأسية'], v3Dem: ['Terrain', 'التضاريس'], v3Pl: ['Structure planes', 'مستويات التركيب'], v3Reset: ['Reset view', 'إعادة المنظر'], v3N: ['Drag to rotate, wheel to zoom.', 'اسحب للتدوير، والعجلة للتكبير.'],
v3Info: ['view from {a}°, {e}° above · exaggeration ×{x}', 'منظر من {a}°، بارتفاع {e}° · مبالغة ×{x}'],
// spacing, next holes
spH: ['Spacing study', 'دراسة التباعد'], spN: ['Chance that a lens of the given size, placed anywhere, contains at least one pierce point of a square grid in the plane of the structure; and the cost of drilling the target area at each spacing.', 'احتمال أن تحتوي عدسة بالحجم المحدد، في أي موقع، على نقطة اختراق واحدة على الأقل من شبكة مربعة في مستوى التركيب، وتكلفة حفر منطقة الهدف عند كل تباعد.'],
spLenA: ['Lens length (m)', 'طول العدسة (م)'], spLenB: ['Lens width (m)', 'عرض العدسة (م)'], spRot: ['Lens pitch from strike (°)', 'انحراف العدسة عن المضرب (°)'], spAreaA: ['Target area along strike (m)', 'منطقة الهدف على المضرب (م)'], spAreaB: ['Target area down dip (m)', 'منطقة الهدف على الميل (م)'],
spList: ['Spacings to test (m)', 'التباعدات المختبرة (م)'], spRun: ['Calculate', 'احسب'], spSp: ['Grid (m)', 'الشبكة (م)'], spHoles: ['Holes', 'الآبار'], spP: ['P(find)', 'احتمال الاكتشاف'], spMean: ['Pierce points per lens', 'نقاط الاختراق لكل عدسة'], spCost: ['Cost', 'التكلفة'],
spAxis: ['grid spacing (m) · blue: chance of finding the lens · red: cost', 'التباعد (م) · الأزرق: احتمال اكتشاف العدسة · الأحمر: التكلفة'], spFoot: ['Average cost per hole from the current plan: {c}.', 'متوسط تكلفة البئر من الخطة الحالية: {c}.'],
nhH: ['Suggested next holes', 'الآبار التالية المقترحة'], nhN: ['Candidate targets are scored by how far they are from existing pierce points (planned and drilled), times a prior (closeness to the target line, or grade × thickness from intercepts), divided by their cost. A heuristic to help choose, not a resource estimate.', 'تُقيَّم الأهداف المرشحة ببعدها عن نقاط الاختراق الموجودة (المخططة والمحفورة)، مضروبًا في وزن مسبق (القرب من خط الهدف، أو التركيز × السمك من التقاطعات)، مقسومًا على تكلفتها. أداة مساعدة للاختيار وليست تقديرًا للموارد.'],
nhNoMode: ['Not available with fixed pads or a surface target.', 'غير متاح مع المواقع الثابتة أو الهدف السطحي.'], nhNone: ['No candidate could be planned.', 'تعذر تخطيط أي مرشح.'],
nhGap: ['Gap', 'الفجوة'], nhPrior: ['Prior', 'الوزن'], nhScore: ['Score', 'الدرجة'], nhAdd: ['Add', 'أضف'], nhAdded: ['Hole added to the plan', 'أُضيف البئر إلى الخطة'], nhAcross: ['Across the line (m)', 'عرضيًا على الخط (م)'],
nhFoot: ['Candidates every half spacing ({s} m); at most one suggestion per half spacing.', 'المرشحون كل نصف تباعد ({s} م)؛ واقتراح واحد على الأكثر لكل نصف تباعد.'],
// field mode
fdH: ['Field mode', 'الوضع الميداني'], fdN: ['Open this file on a phone with location turned on. Walk to the collar; record the position when you are on it.', 'افتح هذا الملف على هاتف مع تفعيل الموقع. سر إلى الفوهة وسجّل الموقع عند الوصول.'],
fdRec: ['Record as drilled collar', 'سجّل كفوهة محفورة'], fdTarget: ['Planned collar', 'الفوهة المخططة'], fdHere: ['You are at', 'أنت عند'], fdGo: ['Walk', 'سر'], fdTo: ['towards', 'نحو'],
fdWait: ['Waiting for a GPS position…', 'في انتظار موقع GPS…'], fdNo: ['This device or browser gives no location.', 'هذا الجهاز أو المتصفح لا يعطي الموقع.'], fdErr: ['Location error: {e}', 'خطأ في الموقع: {e}'],
fdDone: ['{h}: collar recorded ({d} m from the plan)', '{h}: سُجّلت الفوهة (على بعد {d} م من المخطط)'],
// exports and report
gisDone: ['GIS file saved', 'حُفظ ملف GIS'], rpDone: ['Report saved; use Print → Save as PDF', 'حُفظ التقرير؛ استخدم طباعة ← حفظ كـ PDF'],
rpH: ['Drilling programme', 'برنامج الحفر'], rpSum: ['Summary', 'الملخص'], rpHoles: ['Holes', 'الآبار'], rpIcp: ['Significant intercepts', 'التقاطعات المهمة'], rpSched: ['Schedule (rig days, one rig)', 'الجدول الزمني (أيام الحفار، حفار واحد)'], rpWarn: ['Warnings', 'التنبيهات'],
rpStruct: ['Main structure: dip {d}° towards {a}°, true thickness {t} m.', 'التركيب الرئيسي: ميل {d}° نحو {a}°، وسمك حقيقي {t} م.'], rpLine: ['Target line plunges {p}° towards {a}°.', 'خط الهدف ينغمس {p}° نحو {a}°.'], rpSurf: ['Target surface from {n} points.', 'سطح الهدف من {n} نقطة.'],
rpFoot: ['Prepared with Drill Hole Planner (offline). Check every collar and direction in the field before drilling.', 'أُعد ببرنامج مخطط آبار الحفر (دون إنترنت). تحقق من كل فوهة واتجاه في الحقل قبل الحفر.']
});
let LG = 'ar';
const tr = (k, v) => { const e = TX[k]; let s = e ? e[LG === 'ar' ? 1 : 0] : k; if (v) for (const [a, b] of Object.entries(v)) s = s.split('{' + a + '}').join(b); return s; };

/* ================= state ================= */
const EX = { v: 2, name: 'Trench T-3 (example)', cs: 'geo', lat: '27.1020', lon: '33.2550', zone: 36, hemi: 'N', e0: 525277.1, n0: 2997758.4, z0: 300, ref: 'true', decl: 4.5,
  dip: 70, dd: 120, t: 1.0, haloHW: 1.5, haloFW: 1.0, dDip: 3, vertical: false, inc: 60, azMode: 'hw', az: 300, pm: 'slope', g: 0,
  method: 'hybrid', margin: 1.5, tail: 5, tailMethod: 'perc', cur: 'USD', cPerc: 45, cCore: 140, cHole: 1500, gf: 25, gt: 100, gs: 25, go: '0', gz: '', dref: 'exp',
  demCrs: 'auto', demZone: '', demOrder: 'xyz', demRad: 600, demOff: 0, pad: 20, maxSlope: 10, srad: 250, shift: 25, incMin: 45, incMax: 85, azDev: 30, betaMin: 30, depthTol: 2, allowFW: false, earth: 6, fv: 'sec', imgCrs: 'utm', imgZone: '', imgRad: 2000, imgBands: '', mapShade: true, mapCont: true, mapGrid: 'utm', expSize: 'a4',
  readings: '', trenches: [], zones2: [], dDd: 5, dT: 20, dXY: 2, dZ: 1, lift: 0, drift: 0, devR: 1, aim: true, mc: true, mcN: '1000', mcConf: '90', mcWin: false,
  rigMax: 0, rigMinInc: 0, ovb: 0, cCas: 25, water: 0, nqFrom: 0, cCoreNQ: 120, gamma: false, cGamma: 4, gCal: 0, sCore: 1, sPerc: 2, qaqc: 10, cAssay: 35, rPerc: 60, rCore: 20, shifts: 2, move: 0.5, mob: 0, mobDays: 0, contPct: 15, contMin: 10,
  trk: false, accE: '', accN: '', trkGrade: 12, cTrk: 2000, flood: false, floodA: 5, floodB: 15, drilled: [], surveys: '', svRows: [], assays: [], assayName: '', pid: '', xOn: false, xDip: 60, xDd: 200, xPt: 'exp', xE: '', xN: '', xZ: '', xR: 4, xLen: 20, xAz: 'best', xKind: 'fault2', shRake: 30, shDS: 'n', shSS: 'd', fl1Dip: 55, fl1Dd: 100, fl2Dip: 50, fl2Dd: 240, pPlunge: 75, pTrend: 150, dpOn: false, dipRows: [], cfOn: false, cfDip: 80, cfDd: 90, cfE: '', cfN: '', cfThrow: 10, cfHeave: 0, sfOn: false, cpRows: [], sfExp: true, sfDrl: true, sfT: 2, sfSide: 'below', sfSm: 0, sfUnc: '', sfGrid: 50, ocRows: [], ocRef: 'BOH', gLogs: [], lasSel: 0, gK: 1, gTau: 5, gBg: 0, icCut: 100, icMin: 0.5, icDil: 1, icLog: true, icAs: true, qcRows: [], qcBlk: 5, lsGT: false, v3Ex: 1, v3Dem: true, v3Pl: true, stK: 0, stDen: true, spA: 20, spB: 10, spRot: 0, spAA: 300, spAB: 150, spList: '20,30,40,50,70,100', lsGrid: 50, plunge: 0, plungeDir: 'p',
  holes: [{ name: 'DH-1', D: 25, pz: 300, off: 0 }, { name: 'DH-2', D: 50, pz: 300, off: 0 }, { name: 'DH-3', D: 75, pz: 300, off: 0 }], sel: 1 };
const clone = o => JSON.parse(JSON.stringify(o));
let S = clone(EX), hist = [];
const KEY = 'dhp2-state';
try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v && v.v === 2 && Array.isArray(v.holes)) S = Object.assign(clone(EX), v); } catch (e) {}
migrate(S);
function migrate(o) {
  if (!Array.isArray(o.svRows)) o.svRows = [];
  if (String(o.surveys || '').trim()) { for (const l of String(o.surveys).split(/\n/)) { const p = l.trim().split(/[\s,;]+/); if (p.length < 4) continue; const d = +p[1], az = +p[2], inc = +p[3]; if ([d, az, inc].every(Number.isFinite)) o.svRows.push({ hole: p[0], d, az, inc: Math.abs(inc) }); } }
  o.surveys = ''; if (!Array.isArray(o.assays)) o.assays = []; if (o.assayName == null) o.assayName = ''; return o;
}
try { const l = localStorage.getItem('dhp2-lang'); if (l === 'en' || l === 'ar') LG = l; } catch (e) {}
const $ = id => document.getElementById(id);
const fmt = (v, d = 1) => Number.isFinite(v) ? v.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d }) : '–';
const r2 = v => Math.round(v * 100) / 100;
const norm360 = DH.norm360;

/* ================= coordinates ================= */
let G = { ok: false, conv: 0 };
function geo() {
  if (S.cs === 'geo') {
    const la = DH.parseAngle(S.lat), lo = DH.parseAngle(S.lon);
    if (!(Math.abs(la) < 84 && Math.abs(lo) <= 180)) return (G = { ok: false, conv: 0 });
    const z = DH.zoneOf(lo), u = DH.ll2utm(la, lo, z); G = { ok: true, zone: z, south: la < 0, E: u.E, N: u.N, conv: u.conv, lat: la, lon: lo };
  } else {
    if (!(S.zone >= 1 && S.zone <= 60 && S.e0 > 100000 && S.e0 < 900000 && S.n0 >= 0 && S.n0 < 1e7)) return (G = { ok: false, conv: 0 });
    const b = DH.utm2ll(+S.e0, +S.n0, +S.zone, S.hemi === 'S'), u = DH.ll2utm(b.lat, b.lon, +S.zone);
    G = { ok: true, zone: +S.zone, south: S.hemi === 'S', E: +S.e0, N: +S.n0, conv: u.conv, lat: b.lat, lon: b.lon };
  }
  return G;
}
const toGrid = a => a + (S.ref === 'mag' ? (+S.decl || 0) : 0) - (S.ref === 'grid' ? 0 : G.conv);
const fromGrid = a => a - (S.ref === 'mag' ? (+S.decl || 0) : 0) + (S.ref === 'grid' ? 0 : G.conv);
const strikeAz = () => norm360(S.dd - 90);

/* ================= compute ================= */
function params() {
  const ddG = toGrid(+S.dd);
  const azG = S.azMode === 'fw' ? ddG : S.azMode === 'hw' ? ddG + 180 : toGrid(+S.az);
  return { dip: +S.dip, dd: ddG, t: +S.t, vertical: !!S.vertical, inc: +S.inc, az: azG, azMode: S.azMode, pm: S.pm, g: +S.g, z0: +S.z0,
    haloHW: Math.max(0, +S.haloHW || 0), haloFW: Math.max(0, +S.haloFW || 0), dDip: Math.max(0, +S.dDip || 0), margin: Math.max(0, +S.margin || 0),
    tail: Math.max(0, +S.tail || 0), tailMethod: S.tailMethod, method: S.method, cPerc: +S.cPerc || 0, cCore: +S.cCore || 0, cHole: +S.cHole || 0,
    zones: (S.zones2 || []).filter(z => numOk(z.o) && +z.t > 0).map(z => ({ name: z.name || '', o: +z.o, t: +z.t, u: numOk(z.u) ? +z.u : 0, len: numOk(z.len) ? +z.len : 0 })), ...xsParams(ddG), ...v26Params(ddG) };
}
/* target at the intersection of the main fault with a second fault */
let XSI = null;
const XSCOL = '#7c3aed';
function xsSeg() { if (!XSI || !XSI.X) return null; const X = XSI.X, ok = RES.filter(r => r.ok), Dm = Math.max(60, ...ok.map(r => r.D + 15)); return [X.Ps, DH.xsTarget(X, Dm, 0)]; }
function xsParams(ddG) {
  XSI = null; if (!S.xOn) return {};
  const kind = S.xKind || 'fault2';
  const PB = S.xPt === 'pt' && numOk(S.xE) && numOk(S.xN) && G.ok ? [+S.xE - G.E, +S.xN - G.N, (numOk(S.xZ) ? +S.xZ : +S.z0) - (+S.z0)] : [0, 0, 0];
  const e1 = +S.dDip || 0, e2 = +S.dDd || 0, eXY = +S.dXY || 0, r = Math.max(0.5, +S.xR || 4);
  let X, remake;
  if (kind === 'shoot') {
    const mk = (dip, dd, rk, P0) => DH.shootLine(dip, dd, Math.min(90, Math.max(0, rk)), S.shDS, S.shSS, P0);
    X = mk(+S.dip, ddG, +S.shRake, PB); remake = (g, sd) => mk(+S.dip + g() * sd(e1), ddG + g() * sd(e2), +S.shRake + g() * sd(2 * e1), [PB[0] + g() * sd(eXY), PB[1] + g() * sd(eXY), PB[2]]);
  } else if (kind === 'fold') {
    const mk = (a, b, c, d, H0) => { const Y = DH.xsLine(a, b, c, d, H0, DH.normal(a, b).reduce((s2, v, k) => s2 + v * H0[k], 0)); if (!Y.err) Y.only = true; return Y; };
    const d1 = toGrid(+S.fl1Dd), d2 = toGrid(+S.fl2Dd);
    X = mk(+S.fl1Dip, d1, +S.fl2Dip, d2, PB); remake = (g, sd) => mk(+S.fl1Dip + g() * sd(e1), d1 + g() * sd(e2), +S.fl2Dip + g() * sd(e1), d2 + g() * sd(e2), [PB[0] + g() * sd(eXY), PB[1] + g() * sd(eXY), PB[2]]);
  } else if (kind === 'pipe') {
    const tg = toGrid(+S.pTrend), mk = (t, pl, P0) => { const Y = DH.xsFromLine(t, Math.min(90, pl), P0); if (!Y.err) Y.only = true; return Y; };
    X = mk(tg, +S.pPlunge, PB); remake = (g, sd) => mk(tg + g() * sd(e2), +S.pPlunge - Math.abs(g() * sd(e1)), [PB[0] + g() * sd(eXY), PB[1] + g() * sd(eXY), PB[2]]);
  } else {
    const dd2 = toGrid(+S.xDd);
    X = DH.xsLine(+S.dip, ddG, +S.xDip, dd2, PB); if (!X.err) Object.assign(X, { dip2: +S.xDip, dd2, PB });
    remake = (g, sd) => DH.xsLine(+S.dip + g() * sd(e1), ddG + g() * sd(e2), +S.xDip + g() * sd(e1), dd2 + g() * sd(e2), [PB[0] + g() * sd(eXY), PB[1] + g() * sd(eXY), PB[2]]);
  }
  if (X.err) { XSI = { err: X.err, v: X, kind }; return { xsErr: X.err, xsErrV: { p: X.plunge || 0 } }; }
  Object.assign(X, { r, PB, kind, remake: (g, sd) => { const Y = remake(g, sd); if (!Y.err) Object.assign(Y, { r }); return Y; } });
  const iMin = Math.max(+S.incMin || 45, +S.rigMinInc || 0), iMax = Math.max(iMin, Math.min(89, +S.incMax || 85));
  const best = DH.xsBestDir(X, iMin, iMax, 60, kind === 'pipe' ? 0 : 45, kind === 'fault2' || kind === 'fold' ? 30 : 0);
  // possible error of the line direction: 95th percentile over 400 repeatable draws
  let seed = 99; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const gs = () => { let u = 0; while (u === 0) u = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rnd()); }, sd = v => (+v || 0) / 2, A = [];
  for (let k = 0; k < 400; k++) { const Y = remake(gs, sd); if (!Y.err) A.push(Math.acos(Math.min(1, Math.abs(Y.l[0] * X.l[0] + Y.l[1] * X.l[1] + Y.l[2] * X.l[2]))) / RAD); }
  A.sort((a, b) => a - b); const spread = A.length ? A[Math.floor(0.95 * (A.length - 1))] : 0;
  XSI = { X, best, spread, kind };
  const o = { xs: X };
  if (S.xAz === 'best' && !S.vertical) Object.assign(o, { az: best.az, inc: best.inc, azMode: 'custom' });
  return o;
}
function renderXsInfo() {
  const el = $('xsinfo'); if (!el) return; const kind = S.xKind || 'fault2'; $('xsbox').hidden = !S.xOn; $('xptrow').hidden = S.xPt !== 'pt';
  pressed('xp-exp', S.xPt !== 'pt'); pressed('xp-pt', S.xPt === 'pt'); pressed('xa-best', S.xAz !== 'main'); pressed('xa-main', S.xAz === 'main'); $('xOn').checked = !!S.xOn;
  ['fault2', 'shoot', 'fold', 'pipe'].forEach(k => { pressed('xk-' + k, kind === k); $('xkb-' + k).hidden = kind !== k; });
  $('xknote').textContent = tr('xkN_' + kind); $('xp-exp').textContent = tr(kind === 'fold' ? 'xpExpF' : kind === 'pipe' ? 'xpExpP' : 'xpExp');
  document.querySelector('#xR').previousElementSibling.textContent = tr(kind === 'pipe' ? 'xRp' : kind === 'fold' ? 'xRf' : 'xR');
  $('joginfo').innerHTML = kind === 'shoot' ? jogInfo() : '';
  if (!S.xOn || !XSI) { el.innerHTML = ''; return; }
  if (XSI.err) { el.innerHTML = `<b>${tr(XSI.err, fmtV({ p: XSI.v.plunge || 0 }))}</b>`; return; }
  const X = XSI.X, b = XSI.best, step = 0.75 * (+S.xLen || 20), m = tr('m'), tq = norm360(fromGrid(X.trend));
  const head = kind === 'fault2' ? tr('xiLine', { p: fmt(X.plunge, 1), t: fmt(tq, 0), r: fmt(X.rake, 0), d: fmt(X.dihedral, 0) })
    : kind === 'shoot' ? tr('xiShoot', { p: fmt(X.plunge, 1), t: fmt(tq, 0), r: fmt(X.rake, 0) })
    : kind === 'fold' ? tr('xiFold', { p: fmt(X.plunge, 1), t: fmt(tq, 0), d: fmt(180 - X.dihedral, 0) }) : tr('xiPipe', { p: fmt(X.plunge, 1), t: fmt(tq, 0), r: fmt(X.r, 1) });
  const bestTxt = S.vertical ? tr('xiVert') : kind === 'pipe' ? tr('xiBestP', { a: fmt(norm360(fromGrid(b.az)), 0), i: fmt(b.inc, 0), g: fmt(b.gamma, 0) })
    : kind === 'shoot' ? tr('xiBestS', { a: fmt(norm360(fromGrid(b.az)), 0), i: fmt(b.inc, 0), g: fmt(b.gamma, 0), ba: fmt(b.betaA, 0) })
    : tr(kind === 'fold' ? 'xiBestF' : 'xiBest', { a: fmt(norm360(fromGrid(b.az)), 0), i: fmt(b.inc, 0), g: fmt(b.gamma, 0), ba: fmt(b.betaA, 0), bb: fmt(b.betaB, 0) });
  el.innerHTML = [head, G.ok ? tr('xiPs', { e: fmt(G.E + X.Ps[0], 1), n: fmt(G.N + X.Ps[1], 1) }) : '',
    tr('xiUnc', { u: fmt(XSI.spread, 1), m: fmt(100 * Math.tan(XSI.spread * RAD), 0) }) + (kind === 'fault2' && X.dihedral < 35 ? ' ' + tr('xiNarrow') : ''),
    bestTxt, kind === 'pipe' ? '' : tr('xiStep', { s: fmt(step, 0), z: fmt(step * Math.sin(X.plunge * RAD), 0), m })].filter(Boolean).map(x => `<div>${x}</div>`).join('');
}
// opening of the main fault at each trench for the slip given (dilational jogs host the shoots)
function jogInfo() {
  const L = trenchList(); if (!L.length) return tr('jogNone');
  const sv = DH.slipVector(+S.dip, toGrid(+S.dd), +S.shRake || 0, S.shDS, S.shSS);
  const rows = [{ name: tr('exposure'), dip: +S.dip, dd: toGrid(+S.dd) }, ...L].map(t => ({ t, o: DH.jogOpening(sv, t.dip, t.dd) }));
  return tr('jogH') + ' ' + rows.map(({ t, o }) => `<b>${esc(t.name)}</b>: ${o > 0.02 ? tr('jogOpen') : o < -0.02 ? tr('jogClosed') : tr('jogNeutral')} (${o > 0 ? '+' : ''}${fmt(o, 2)})`).join(' · ');
}
function xsSheet(h) {
  const X = XSI.X, b = XSI.best, n2 = v => Number.isFinite(v) ? { v: Math.round(v * 100) / 100, s: 'n2' } : '', rows = [
    [tr('xsPar1'), n2(+S.dip), n2(+S.dd)], [tr('xsPar2'), n2(+S.xDip), n2(+S.xDd)], [tr('xsPlg'), n2(X.plunge), n2(norm360(fromGrid(X.trend)))], [tr('xsRake'), n2(X.rake)], [tr('xsDih'), n2(X.dihedral)],
    [tr('xsPs'), n2(G.E + X.Ps[0]), n2(G.N + X.Ps[1]), n2(+S.z0)], [tr('xsSpread'), n2(XSI.spread)], [tr('xsBestS'), n2(norm360(fromGrid(b.az))), n2(-b.inc)], [tr('xR'), n2(+S.xR)], [tr('xLen'), n2(+S.xLen)], [],
    [tr('thHole'), tr('thD'), tr('thGam'), 'βA', 'βB', tr('thDl'), tr('thPlens')].map(h)];
  for (const r of RES) if (r.ok && r.xs) rows.push([r.name, n2(r.D), n2(r.xs.gamma), n2(r.xs.betaA), n2(r.xs.betaB), n2(r.xs.dMin), r.xmc ? n2(r.xmc.pHit * 100) : '']);
  return rows;
}
function xsAddPlunge() {
  if (!XSI || !XSI.X) { toast(tr('xsNeed')); return; }
  push(); const dz = 0.75 * (+S.xLen || 20) * Math.sin(XSI.X.plunge * RAD), ok = RES.filter(r => r.ok), Dmax = ok.length ? Math.max(...ok.map(r => r.D)) : 30, last = S.holes[S.holes.length - 1] || { pz: S.z0, off: 0 };
  for (let k = 1; k <= 3; k++) { const D = Dmax + k * dz; S.holes.push({ ...last, name: 'XS-' + (S.holes.length + 1), D: Math.round((S.dref === 'elev' ? +S.z0 - D : D) * 10) / 10, off: 0 }); }
  optCache.clear(); renderInputs(); run(); toast(tr('xsAdded', { n: 3, z: fmt(dz, 1) }));
}
function xsAddFan() {
  const H = S.holes[S.sel]; if (!H || !XSI || !XSI.X) { toast(tr('xsNeed')); return; }
  push(); const d = 1.5 * (+S.xR || 4), i = S.sel;
  S.holes.splice(i + 1, 0, { ...H, name: H.name + 'a', off: (+H.off || 0) - d }, { ...H, name: H.name + 'b', off: (+H.off || 0) + d });
  optCache.clear(); renderInputs(); run(); toast(tr(S.pm === 'fix' ? 'xsFanFix' : 'xsFanPar', { d: fmt(d, 1) }));
}
function holeIn(H) {
  const o = { name: H.name, D: +H.D, pz: +H.pz, off: +H.off || 0 };
  if (S.pm === 'fix') {
    let E, N;
    if (S.cs === 'geo') { const la = DH.parseAngle(H.plat), lo = DH.parseAngle(H.plon); if (Math.abs(la) < 84 && Math.abs(lo) <= 180) { const u = DH.ll2utm(la, lo, G.zone); E = u.E; N = u.N; } }
    else { E = +H.pe; N = +H.pn; if (!(E > 0 && N > 0)) E = N = undefined; }
    if (E !== undefined) { o.x = E - G.E; o.y = N - G.N; const a = toGrid(+S.dd) * Math.PI / 180; o.off = -o.x * Math.cos(a) + o.y * Math.sin(a); } // target on the pad's own section
  }
  return o;
}
let RES = [], P = null;
/* ---------- DEM ---------- */
let DSRC = null, DNAME = '', GRID = null, GSTAMP = 0, GV = null, DEMERR = '';
function gridView() { if (!GRID || !G.ok) return null; if (GRID.zone !== G.zone || !!GRID.south !== !!G.south) return null; return Object.assign({}, GRID, { x0: GRID.x0 + GRID.E0 - G.E, y0: GRID.y0 + GRID.N0 - G.N }); }
function demCrs() { const c = S.demCrs; if (c === 'auto') return DSRC && DSRC.crs || null; if (c === 'utm') return { kind: 'utm', zone: +S.demZone || G.zone, south: G.south }; if (c === 'geo') return { kind: 'geo' }; if (c === 'local') return { kind: 'local' }; return DEM.crsFromEpsg(+c); }
function rebuildGrid() {
  if (!DSRC || !G.ok) return; DEMERR = '';
  const crs = demCrs(); if (!crs) { GRID = null; GSTAMP++; DEMERR = 'crs'; return; }
  try { const g = DEM.buildWorkingGrid(DSRC, crs, { E: G.E, N: G.N, zone: G.zone, south: G.south }, { radius: +S.demRad || 600, zOffset: +S.demOff || 0 });
    GRID = Object.assign(g, { E0: G.E, N0: G.N, zone: G.zone, south: G.south, name: DNAME }); }
  catch (e) { GRID = null; DEMERR = e.message || String(e); }
  GSTAMP++; saveGridIDB();
}
const IDB = {
  open() { return new Promise((res, rej) => { try { const q = indexedDB.open('dhp2', 1); q.onupgradeneeded = () => q.result.createObjectStore('kv'); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); } catch (e) { rej(e); } }); },
  async put(k, v) { try { const db = await IDB.open(); db.transaction('kv', 'readwrite').objectStore('kv').put(v, k); } catch (e) {} },
  async get(k) { try { const db = await IDB.open(); return await new Promise(res => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }); } catch (e) { return null; } }
};
function saveGridIDB() { IDB.put('grid', GRID || null); }
const optCache = new Map();
function optOpts() { return { padSize: +S.pad || 20, maxSlope: +S.maxSlope, radius: +S.srad || 250, shift: +S.shift || 0, incMin: +S.incMin, incMax: +S.incMax, azDev: +S.azDev, betaMin: +S.betaMin, allowFW: !!S.allowFW, earthCost: +S.earth || 0, depthTol: +S.depthTol }; }
const failR = (name, err, errv) => ({ name, ok: false, err, errv: errv || {}, warn: [] });
function planAny0(o, H, PP, GG) {
  const pm = S.pm;
  if (pm === 'dem' || pm === 'opt') {
    if (!GG) return failR(o.name, 'needDem');
    if (pm === 'dem') return TERRAIN.planOnTerrain(PP, o, GG, PP.z0, +S.pad || 20);
    const key = JSON.stringify([PP, o.D, o.off, optOpts(), GSTAMP, GG.x0, GG.y0, S.flood, S.floodA, S.floodB, VSTAMP, S.rigMax, S.rigMinInc]); let res = optCache.get(key);
    if (!res) { const oo = optOpts(), ax = GV.x0 - GG.x0, ay = GV.y0 - GG.y0, so = siteOkFn(); if (so) oo.siteOk = (x, y) => so(x + ax, y + ay); oo.rigOk = rigOkFn(); res = TERRAIN.bestPads(PP, o, GG, PP.z0, oo); optCache.set(key, res); if (optCache.size > 300) optCache.delete(optCache.keys().next().value); }
    const pick = Math.max(0, Math.min(+H.pick || 0, res.top.length - 1)), r0 = res.top[pick];
    if (!r0) { const c = res.counts; return failR(o.name, 'noPad', { n: res.n, s: c[2], i: c[4], a: c[5], b: c[6], f: c[7], d: c[8], o: c[1] + c[3], z: c[9] || 0, r: c[10] || 0 }); }
    return Object.assign({}, r0, { warn: r0.warn.slice(), opt: res, pickIdx: pick, name: o.name });
  }
  if (pm === 'fix' && GG && Number.isFinite(o.x) && (H.pz === '' || H.pz == null)) { const zz = DEM.zAt(GG, o.x, o.y); if (Number.isFinite(zz)) o.pz = zz; }
  const r = DH.plan(PP, o);
  if (r.ok && GG) { const zg = DEM.zAt(GG, r.C[0], r.C[1]); if (Number.isFinite(zg)) { const d = PP.z0 + r.zc - zg; if (Math.abs(d) > 2) r.warn.push({ k: 'offGround', v: { d: Math.abs(d), w: d > 0 ? 'above' : 'below' } }); const ps = DEM.padStats(GG, r.C[0], r.C[1], +S.pad || 20); if (ps) r.pad = ps; } }
  return r;
}
function planAny(o, H) {
  if (!SM || P.xs || P.profs || P.cf) return planAny0(o, H, P, GV);
  let u = +o.off || 0; if (Number.isFinite(o.x)) { const a = P.dd * RAD; u = -o.x * Math.cos(a) + o.y * Math.sin(a); }
  const L = SM(u), A = L.A, azG = S.azMode === 'fw' ? L.dd : S.azMode === 'hw' ? L.dd + 180 : P.az;
  const Pl = Object.assign({}, P, { dip: L.dip, dd: L.dd, az: norm360(azG), z0: P.z0 + A[2] }), ol = Object.assign({}, o, { D: o.D + A[2], off: 0 });
  if (Number.isFinite(o.x)) { ol.x = o.x - A[0]; ol.y = o.y - A[1]; }
  const GVl = GV ? Object.assign({}, GV, { x0: GV.x0 - A[0], y0: GV.y0 - A[1] }) : null;
  return shiftRes(planAny0(ol, H, Pl, GVl), A, Pl, L);
}
// the core works with D below the exposure; convert from the reference the user chose
function planRef(H) {
  const o = holeIn(H); let ref = S.vertical && S.pm === 'fix' ? 'exp' : S.dref || 'exp'; if (S.pm === 'opt' && ref === 'pad') ref = 'exp';
  if (ref === 'elev') o.D = P.z0 - (+H.D);
  if (ref === 'pad') {
    if (S.pm === 'pad' || S.pm === 'fix') o.D = (+H.D) + (P.z0 - (+H.pz));
    else { let D = +H.D, r; for (let k = 0; k < 40; k++) { r = planAny({ ...o, D }, H); if (!r.ok) break; const Dn = (+H.D) - r.zc; if (Math.abs(Dn - D) < 1e-6) break; D = Dn; } o.D = D; }
  }
  const r = planAny(o, H);
  if (!r.ok && r.err === 'targetAbovePad') { const dh = P.z0 - (+H.pz); if (ref === 'exp' && dh > 0) r.errv = { h: dh }; else r.err = 'targetAbovePad2'; }
  return r;
}
function compute() {
  geo(); P = params(); GV = gridView();
  buildSM(); const P0 = P; drilledModel(); surfModel();
  RES = S.holes.map((H, k) => {
    const cal = S.gamma && +S.gCal > 0 && S.method === 'hybrid' && (k % +S.gCal) !== 0; P = cal ? Object.assign({}, P0, { method: 'perc' }) : P0;
    const r = P.xsErr ? failR(H.name, P.xsErr, P.xsErrV) : S.sfOn ? planSurf(H) : planRef(H); r.H = H; r.P = P; r.gammaOnly = cal;
    if (r.ok) { postHole(r, P); r.E = G.E + r.C[0]; r.N = G.N + r.C[1]; const b = DH.utm2ll(r.E, r.N, G.zone, G.south); r.lat = b.lat; r.lon = b.lon; r.elev = P0.z0 + r.zc; r.azR = norm360(fromGrid(r.azG)); r.bearR = norm360(fromGrid(r.bearG)); r.log = DH.intervals(P, r); }
    P = P0; return r; });
  drilledModel(); ocModel(); icModel(); qcModel();
  const TK = trackModel(); if (TK && TK.paths) RES.filter(r => r.ok).forEach((r, i) => { if (!TK.paths[i]) r.warn.push({ k: 'trkNo', v: { g: +S.trkGrade || 12 } }); else r.trkLen = TK.len[i]; });
  const ti = $('trkinfo'); if (ti) ti.textContent = !S.trk ? '' : !TK ? '' : TK.err ? tr('trkErr') : tr('trkInfo', { k: fmt(TK.newLen / 1000, 2), n: TK.paths.filter(Boolean).length, m: TK.paths.length });
}
function check() {
  const bad = []; document.querySelectorAll('#inputs input').forEach(x => x.classList.remove('bad'));
  const m = (id, ok) => { if (!ok) { bad.push(id); const el = $(id); if (el) el.classList.add('bad'); } };
  m('dip', S.dip > 0 && S.dip < 90); m('t', S.t > 0); m('dd', Number.isFinite(+S.dd) && S.dd !== ''); m('z0', Number.isFinite(+S.z0) && S.z0 !== '');
  if (!S.vertical) m('inc', S.inc > 0 && S.inc < 90);
  if (S.pm === 'slope') m('g', Math.abs(S.g) < 60);
  m('haloHW', S.haloHW >= 0); m('haloFW', S.haloFW >= 0); m('dDip', S.dDip >= 0 && S.dDip <= 30); m('margin', S.margin >= 0); m('tail', S.tail >= 0);
  if (S.ref === 'mag') m('decl', Number.isFinite(+S.decl) && Math.abs(S.decl) < 40);
  if (S.cs === 'geo') { m('lat', Math.abs(DH.parseAngle(S.lat)) < 84); m('lon', Math.abs(DH.parseAngle(S.lon)) <= 180); }
  else { m('zone', S.zone >= 1 && S.zone <= 60); m('e0', S.e0 > 100000 && S.e0 < 900000); m('n0', S.n0 >= 0 && S.n0 < 1e7); }
  return bad;
}

/* ================= render: inputs ================= */
function setText() {
  document.documentElement.lang = LG; document.documentElement.dir = LG === 'ar' ? 'rtl' : 'ltr';
  document.title = tr('title');
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = tr(el.dataset.t); });
  $('ty-v').innerHTML = `${tr('tyV')}<span>${tr('tyVs')}</span>`; $('ty-i').innerHTML = `${tr('tyI')}<span>${tr('tyIs')}</span>`;
  $('lg-ar').setAttribute('aria-pressed', LG === 'ar'); $('lg-en').setAttribute('aria-pressed', LG === 'en');
  const eqs = [
    ['x<sub>c</sub> = D cot δ', LG === 'ar' ? 'بعد فوهة البئر الرأسي عن المكشف' : 'collar distance of a vertical hole from the exposure'],
    ['β = 90° − δ', LG === 'ar' ? 'زاوية تقاطع البئر الرأسي' : 'intersection angle of a vertical hole'],
    ['X<sub>c</sub> = D cot δ + (D − Δh) cot i', LG === 'ar' ? 'بعد فوهة البئر المائل، والمنصة أخفض من المكشف بـ Δh' : 'inclined hole, pad Δh below the exposure'],
    ['L<sub>h</sub> = (D − Δh) / sin i', LG === 'ar' ? 'الطول حتى حد الحائط المعلق' : 'length to the hanging-wall contact'],
    ['β = 180° − δ − i  ·  β = δ − i', LG === 'ar' ? 'من جهة الحائط المعلق · من جهة الحائط السفلي (i < δ)' : 'from the hanging wall · from the footwall (i < δ)'],
    ['l<sub>c</sub> = t / sin β', LG === 'ar' ? 'طول التقاطع في اللبّ؛ والسمك الحقيقي t = l<sub>c</sub> sin β' : 'core intercept; true thickness t = l<sub>c</sub> sin β'],
    ['core: [s<sub>in</sub> − h<sub>1</sub>/sin β − m , s<sub>out</sub> + h<sub>2</sub>/sin β + m]', LG === 'ar' ? 'نافذة اللبّ: الهالة h والهامش m، لأبكر دخول وآخر خروج عند δ ± Δδ' : 'core window: halo h and margin m, earliest entry and latest exit over δ ± Δδ'],
    ['cost = n·C<sub>h</sub> + m<sub>p</sub>·C<sub>p</sub> + m<sub>c</sub>·C<sub>c</sub>', LG === 'ar' ? 'التكلفة: لكل بئر + أمتار الدقّي + أمتار اللبّي' : 'cost: per hole + percussion metres + core metres']];
  $('eqs').innerHTML = eqs.map(([a, b]) => `<div class="eq"><b>${a}</b><span>${b}</span></div>`).join('');
}
const pressed = (id, on) => $(id).setAttribute('aria-pressed', !!on);
function renderInputs() {
  const set = (id, v) => { const el = $(id); if (el && document.activeElement !== el) el.value = v ?? ''; };
  ['nm:name', 'lat', 'lon', 'zone', 'hemi', 'e0', 'n0', 'z0', 'decl', 'dip', 'dd', 't', 'haloHW', 'haloFW', 'dDip', 'inc', 'az', 'g', 'margin', 'tail', 'cur', 'cPerc', 'cCore', 'cHole', 'gf', 'gt', 'gs', 'go', 'gz', 'demCrs', 'demZone', 'demOrder', 'demRad', 'demOff', 'pad', 'maxSlope', 'srad', 'shift', 'incMin', 'incMax', 'azDev', 'betaMin', 'depthTol', 'earth']
    .forEach(k => { const [id, key] = k.split(':'); set(id, S[key || id]); });
  pressed('cs-geo', S.cs === 'geo'); pressed('cs-utm', S.cs === 'utm'); $('geo').hidden = S.cs !== 'geo'; $('utm').hidden = S.cs !== 'utm';
  ['true', 'mag', 'grid'].forEach(r => pressed('rf-' + r, S.ref === r)); $('dclrow').hidden = S.ref !== 'mag';
  pressed('ty-v', S.vertical); pressed('ty-i', !S.vertical); $('incbox').hidden = S.vertical; $('tynote').textContent = tr(S.vertical ? 'tyVn' : 'tyIn');
  ['hw', 'fw', 'c'].forEach(a => pressed('az-' + a, (a === 'c' ? 'custom' : a) === S.azMode)); $('azl').hidden = S.azMode !== 'custom';
  geo(); const hasG = !!gridView();
  ['slope', 'pad', 'fix', 'dem', 'opt'].forEach(p => pressed('pm-' + p, S.pm === p)); $('gbox').hidden = S.pm !== 'slope';
  ['dem', 'opt'].forEach(p => { $('pm-' + p).disabled = !hasG && S.pm !== p; $('pm-' + p).title = hasG ? '' : tr('needDem'); });
  $('pmnote').textContent = tr(S.pm === 'slope' ? 'pmSlopeN' : S.pm === 'pad' ? 'pmPadN' : S.pm === 'dem' ? 'pmDemN' : S.pm === 'opt' ? 'pmOptN' : S.vertical ? 'pmFixNv' : 'pmFixNi') + (S.pm === 'fix' && hasG ? ' ' + tr('mapHint') : '');
  $('optbox').hidden = S.pm !== 'opt'; $('optInc').hidden = S.vertical; $('allowFWl').hidden = S.vertical; $('optVert').hidden = !S.vertical; $('padsz').hidden = !hasG;
  $('allowFW').checked = !!S.allowFW;
  $('dembox').hidden = !GRID && !DSRC; $('demcrsrow').hidden = !DSRC; $('demradrow').hidden = !DSRC; $('demZoneL').hidden = S.demCrs !== 'utm'; $('demOrderL').hidden = !(DSRC && DSRC.text);
  $('dem-del').disabled = !GRID && !DSRC; $('dr-pad').hidden = S.pm === 'opt';
  pressed('fv-sec', !['map', 'long', '3d', 'stereo', 'qc'].includes(S.fv)); pressed('fv-map', S.fv === 'map'); pressed('fv-long', S.fv === 'long'); pressed('fv-3d', S.fv === '3d'); pressed('fv-stereo', S.fv === 'stereo'); pressed('fv-qc', S.fv === 'qc'); $('lstools').hidden = S.fv !== 'long'; $('v3tools').hidden = S.fv !== '3d'; $('sttools').hidden = S.fv !== 'stereo';
  ['readings', 'dDd', 'dT', 'dXY', 'dZ', 'lift', 'drift', 'devR', 'mcN', 'mcConf', 'rigMax', 'rigMinInc', 'ovb', 'cCas', 'water', 'nqFrom', 'cCoreNQ', 'cGamma', 'gCal', 'sCore', 'sPerc', 'qaqc', 'cAssay', 'rPerc', 'rCore', 'shifts', 'move', 'mob', 'mobDays', 'contPct', 'contMin', 'accE', 'accN', 'trkGrade', 'cTrk', 'floodA', 'floodB', 'lsGrid', 'plunge', 'plungeDir'].forEach(k => set(k, S[k]));
  ['aim', 'mc', 'mcWin', 'gamma', 'trk', 'flood', 'xOn'].forEach(k => { $(k).checked = !!S[k]; });
  ['xDip', 'xDd', 'xE', 'xN', 'xZ', 'xR', 'xLen', 'shRake', 'shDS', 'shSS', 'fl1Dip', 'fl1Dd', 'fl2Dip', 'fl2Dd', 'pPlunge', 'pTrend', 'cfDip', 'cfDd', 'cfE', 'cfN', 'cfThrow', 'cfHeave', 'sfT', 'sfSide', 'sfSm', 'sfUnc', 'sfGrid', 'gK', 'gTau', 'gBg', 'icCut', 'icMin', 'icDil', 'qcBlk', 'v3Ex', 'stK'].forEach(k => set(k, S[k]));
  ['dpOn', 'cfOn', 'sfOn', 'sfExp', 'sfDrl', 'icLog', 'icAs', 'lsGT', 'v3Dem', 'v3Pl', 'stDen'].forEach(k => { const el = $(k); if (el) el.checked = S[k] !== false && !!S[k]; });
  $('accbox').hidden = !GRID; $('flood').closest('details').hidden = !GRID; $('mcWin').disabled = !S.mc;
  renderReadings(); renderRows('trlist', 'trenches', [['name', 'hName', 'text'], ['e', 'hE', 'number', '0.1'], ['n', 'hN', 'number', '0.1'], ['z', 'drZ', 'number', '0.1'], ['dip', 'dip', 'number', '1'], ['dd', 'dd', 'number', '1']]);
  renderRows('znlist', 'zones2', [['name', 'hName', 'text'], ['o', 'znO', 'number', '0.5'], ['t', 'znT', 'number', '0.1']]); renderDrilled();
  ['imgCrs', 'imgZone', 'imgRad', 'imgBands', 'mapGrid', 'expSize'].forEach(k => set(k, S[k])); $('mapShade').checked = S.mapShade !== false; $('mapCont').checked = S.mapCont !== false;
  document.querySelectorAll('[data-ddip]').forEach(b => { const on = +b.dataset.ddip === +S.dDip; b.closest('tr').classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
  $('imgzonelab').hidden = S.imgCrs !== 'utm'; $('maptools').hidden = S.fv !== 'map'; $('mapexp').hidden = S.fv !== 'map'; $('map-fiti').disabled = !visLayers().length;
  $('mapShade').closest('label').hidden = !GRID; $('mapCont').closest('label').hidden = !GRID; renderLayers(); renderVec();
  ['hybrid', 'core', 'perc'].forEach(m => pressed('m-' + m, S.method === m)); $('hybbox').hidden = S.method !== 'hybrid';
  $('mnote').textContent = tr(S.method === 'hybrid' ? 'mHybN' : S.method === 'core' ? 'mCoreN' : 'mPercN');
  pressed('tm-perc', S.tailMethod !== 'core'); pressed('tm-core', S.tailMethod === 'core');
  const ref = S.dref || 'exp';
  ['exp', 'pad', 'elev'].forEach(k => pressed('dr-' + k, ref === k)); $('drefrow').hidden = S.pm === 'fix' && S.vertical;
  let note = S.pm === 'fix' ? tr('s4nf') : ref === 'pad' ? tr('s4nPad') : ref === 'elev' ? tr('s4nElev') : tr('s4n', { s: fmt(strikeAz(), 0) });
  if (S.pm === 'pad' && ref === 'exp') { const dh = Math.max(0, ...S.holes.map(H => (+S.z0) - (+H.pz)).filter(Number.isFinite)); if (dh > 0) note += ' ' + tr('s4nLow', { h: fmt(dh, 1) }); }
  $('s4n').textContent = note;
  $('genbox').hidden = S.pm === 'fix';
  $('gzl').hidden = S.pm !== 'pad';
  renderHoles();
}
function renderInputsLists() { listSummary('trlist', 'trenches'); listSummary('znlist', 'zones2'); listSummary('drlist', 'drilled'); }
function renderHoles() {
  if (S.sfOn) { $('holes').innerHTML = `<p class="note">${tr('sfHolesPanel')}</p><div class="row"><button type="button" data-act="g:holes">${tr('gEdit')}</button></div>`; return; }
  const fix = S.pm === 'fix', geoCs = S.cs === 'geo', showD = !(fix && S.vertical);
  $('holes').innerHTML = S.holes.map((H, k) => {
    const f = (key, lab, cls = '', type = 'number', step = '1', ph = '') => `<label>${lab}<input data-i="${k}" data-k="${key}" type="${type}" ${type === 'number' ? `step="${step}"` : 'dir="ltr"'} class="${cls}" value="${H[key] ?? ''}"${ph ? ` placeholder="${ph}"` : ''}></label>`;
    let s = `<div class="hrow${k === S.sel ? ' sel' : ''}">` + f('name', tr('hName'), 'nm', 'text');
    if (showD) s += f('D', tr(S.dref === 'pad' ? 'hDp' : S.dref === 'elev' ? 'hDe' : 'hD'), '', 'number', '5');
    if (S.pm === 'pad' || fix) s += f('pz', tr('hPz'), '', 'number', '0.5', fix && GRID ? 'DEM' : '');
    if (fix) s += geoCs ? f('plat', tr('lat'), 'll', 'text') + f('plon', tr('lon'), 'll', 'text') : f('pe', tr('hE'), 'wide', 'number', '0.1') + f('pn', tr('hN'), 'wide', 'number', '0.1');
    else s += f('off', tr('hOff'), '', 'number', '5');
    return s + `<button type="button" class="pick" data-pick="${k}" title="${tr('pick')}" aria-label="${tr('pick')}">◉</button><button type="button" class="x" data-del="${k}" title="${tr('del')}" aria-label="${tr('del')} ${H.name}">×</button></div>`;
  }).join('');
}

/* ================= render: results ================= */
function run() {
  const bad = check(); geo();
  if (DSRC && G.ok && (!GRID ? DEMERR === '' : (GRID.zone !== G.zone || Math.hypot(G.E - GRID.E0, G.N - GRID.N0) > (+S.demRad || 600) / 4))) rebuildGrid();
  compute();
  const im = $('imsg'); im.innerHTML = '';
  if (bad.length) im.innerHTML = `<li class="e">${tr('badIn')}</li>`;
  if (!G.ok) im.innerHTML += `<li class="e">${tr('badCoord')}</li>`;
  $('conv').textContent = G.ok ? tr('convTxt', { z: G.zone, h: G.south ? 'S' : 'N', e: fmt(G.E, 1), n: fmt(G.N, 1), c: fmt(G.conv, 2), r: tr(S.ref === 'true' ? 'tn' : S.ref === 'mag' ? 'mn' : 'gn') }) : '';
  if (S.sel >= S.holes.length) S.sel = S.holes.length - 1;
  demInfo(); drawKpis(); drawFig(); drawDetail(); drawTable();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  afterRun();
}
function totals() {
  const ok = RES.filter(r => r.ok), sum = k => ok.reduce((s, r) => s + r[k], 0);
  const ew = ok.reduce((s, r) => s + (r.earthCost || 0), 0);
  const ex = ok.reduce((s, r) => s + (r.ex ? r.ex.extra : 0), 0), days = ok.reduce((s, r) => s + (r.ex ? r.ex.days : 0), 0) + (+S.mobDays || 0), T = trackModel(), trkM = T && T.paths ? T.newLen : 0, trkC = trkM / 1000 * (+S.cTrk || 0), fix = (+S.mob || 0) + trkC;
  return { n: ok.length, N: RES.length, total: sum('eoh'), core: sum('coreM'), perc: sum('percM'), cost: sum('cost') + ew + ex + fix, all: sum('costAllCore') + ew + ex + fix, drill: sum('cost'), ew, ex, days, trkM, trkC, mob: +S.mob || 0,
    samples: ok.reduce((s, r) => s + (r.ex ? r.ex.nS + r.ex.nQ : 0), 0), assay: ok.reduce((s, r) => s + (r.ex ? r.ex.assay : 0), 0), gammaM: ok.reduce((s, r) => s + (r.ex ? r.ex.gamma : 0), 0), casing: ok.reduce((s, r) => s + (r.ex ? r.ex.casing : 0), 0) };
}
function drawKpis() {
  const T = totals(), m = tr('m'), cur = S.cur || '', hasCost = (+S.cPerc || +S.cCore || +S.cHole) > 0;
  const pc = T.total > 0 ? Math.round(100 * T.core / T.total) : 0, sv = T.all - T.cost, sp = T.all > 0 ? Math.round(100 * sv / T.all) : 0;
  $('kpis').innerHTML = `<div><b>${T.n}${T.n < T.N ? ' / ' + T.N : ''}</b><span>${tr('kHoles')}</span></div>
<div><b>${fmt(T.total, 1)} ${m}</b><span>${tr('kTotal')}</span></div>
<div class="c"><b>${fmt(T.core, 1)} ${m}</b><span>${tr('kCore', { p: pc })}</span></div>
<div class="p"><b>${fmt(T.perc, 1)} ${m}</b><span>${tr('kPerc')}</span></div>
${hasCost ? `<div><b>${fmt(T.cost, 0)} ${cur}</b><span>${tr('kCost')}</span></div><div class="s"><b>${fmt(sv, 0)} ${cur}</b><span>${tr('kSave', { p: sp })}</span></div>` : ''}
${T.days > 0 ? `<div><b>${fmt(T.days, 1)}</b><span>${tr('kDays')}</span></div>` : ''}${T.samples > 0 ? `<div><b>${T.samples.toLocaleString('en-US')}</b><span>${tr('kSamples')}</span></div>` : ''}${T.trkM > 0 ? `<div><b>${fmt(T.trkM / 1000, 2)} km</b><span>${tr('kTrk')}</span></div>` : ''}`;
}
function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }
function drawFig() { if (S.fv === '3d') { $('mapinfo').textContent = ''; draw3D(); } else if (S.fv === 'stereo') { $('mapinfo').textContent = ''; drawStereo(); } else if (S.fv === 'qc') { $('mapinfo').textContent = ''; drawQC(); } else if (S.fv === 'map') drawMap(); else if (S.fv === 'long') { $('mapinfo').textContent = ''; drawLong(); } else { $('mapinfo').textContent = ''; drawSection(); } }
function stackLabels(items) { // move labels up until they clear the ones already placed
  const placed = [], out = new Map();
  items.slice().sort((a, b) => a.x - b.x).forEach(it => { let y = it.y; for (let k = 0; k < 12; k++) { if (placed.every(p => Math.abs(p.x - it.x) >= (p.w + it.w) / 2 || Math.abs(p.y - y) >= 14)) break; y -= 14; } placed.push({ x: it.x, y, w: it.w }); out.set(it.r, { x: it.x, y }); });
  return out;
}
function drawSection() {
  const box = $('fig'), W = box.clientWidth || 700, Hh = box.clientHeight || 500;
  const ok = RES.filter(r => r.ok);
  const d = (+S.dip) * Math.PI / 180, ddG = P.dd * Math.PI / 180, dh = [Math.sin(ddG), Math.cos(ddG), 0];
  const sec = X => [X[0] * dh[0] + X[1] * dh[1], X[2]];
  // extent
  let us = [0], zs = [0];
  ok.forEach(r => { const a = sec(r.C), b = sec(ptAt(r, r.eoh)); us.push(a[0], b[0]); zs.push(a[1], b[1]); });
  const sk = [-dh[1], dh[0]], rs = RES[S.sel], vsel = rs && rs.ok ? rs.C[0] * sk[0] + rs.C[1] * sk[1] : 0, ox0 = vsel * sk[0], oy0 = vsel * sk[1];
  if (GV) { const lo = Math.min(...us) - 30, hi = Math.max(...us) + 30; TERRAIN.profile(GV, P.z0, ox0, oy0, dh[0], dh[1], lo, hi, 120).forEach(p => { if (Number.isFinite(p[1])) zs.push(p[1]); }); }
  let u0 = Math.min(...us), u1 = Math.max(...us), z0 = Math.min(...zs), z1 = Math.max(...zs);
  const span = Math.max(u1 - u0, z1 - z0, 20); u0 -= span * 0.12; u1 += span * 0.12; z1 += span * 0.1; z0 -= span * 0.06;
  const padL = 14, padR = 14, padT = 26, padB = 30, sc = Math.min((W - padL - padR) / (u1 - u0), (Hh - padT - padB) / (z1 - z0));
  const ox = padL + ((W - padL - padR) - sc * (u1 - u0)) / 2, oy = padT;
  const X = u => ox + (u - u0) * sc, Y = z => oy + (z1 - z) * sc;
  const uL = u0 - span, uR = u1 + span;
  // ground profile
  let gp;
  if (GV) { gp = TERRAIN.profile(GV, P.z0, ox0, oy0, dh[0], dh[1], uL, uR, 400).filter(p => Number.isFinite(p[1])); if (gp.length < 2) gp = [[uL, 0], [uR, 0]]; else { gp.unshift([uL, gp[0][1]]); gp.push([uR, gp[gp.length - 1][1]]); } }
  else if (S.pm === 'slope') { const g = Math.tan((+S.g || 0) * Math.PI / 180); gp = [[uL, g * uL], [uR, g * uR]]; }
  else { const pts = [[0, 0], ...ok.map(r => sec(r.C))].sort((a, b) => a[0] - b[0]); gp = [[uL, pts[0][1]], ...pts, [uR, pts[pts.length - 1][1]]]; }
  const gpath = gp.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' ');
  const rock = gpath + ` L${X(uR).toFixed(1)} ${Y(z0 - span).toFixed(1)} L${X(uL).toFixed(1)} ${Y(z0 - span).toFixed(1)} Z`;
  // structure band: HW contact z = -u tan d ; FW contact offset vertically t/cos d
  const tn = Math.tan(d), vt = (+S.t) / Math.cos(d), vh1 = (+S.haloHW || 0) / Math.cos(d), vh2 = (+S.haloFW || 0) / Math.cos(d);
  const uA = -span * 0.02, uB = (z1 - z0 + span) / tn + span; // from just above the exposure to deep
  const band = (top, bot) => `M${X(uA)} ${Y(-uA * tn + top)} L${X(uB)} ${Y(-uB * tn + top)} L${X(uB)} ${Y(-uB * tn - bot)} L${X(uA)} ${Y(-uA * tn - bot)} Z`;
  const clip = `<clipPath id="cg"><path d="${rock}"/></clipPath>`;
  let svg = `<svg viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(tr('capS', { s: fmt(strikeAz(), 0) }))}"><defs>${clip}</defs>`;
  svg += `<path d="${rock}" fill="var(--rock)"/>`;
  svg += `<g clip-path="url(#cg)"><path d="${band(vh1, -0)}" fill="var(--halo)" opacity=".85"/><path d="${band(-vt, vt + vh2)}" fill="var(--halo)" opacity=".85"/><path d="${band(0, vt)}" fill="var(--yel)"/>`;
  for (const z of P.zones || []) svg += `<path d="${band(-z.o / Math.cos(d), (z.o + z.t) / Math.cos(d))}" fill="var(--yel)" opacity=".8"/>`;
  if (+S.dDip > 0) { [(+S.dip) - (+S.dDip), (+S.dip) + (+S.dDip)].forEach(dk => { const tk = Math.tan(Math.max(1, Math.min(89.5, dk)) * Math.PI / 180); svg += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(uB)}" y2="${Y(-uB * tk)}" stroke="var(--yel)" stroke-width="1.4" stroke-dasharray="6 5"/>`; }); }
  svg += `</g><path d="${gpath}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
  // holes
  const selR = RES[S.sel], lab = stackLabels(ok.map(r => ({ r, x: X(sec(r.C)[0]), y: Y(sec(r.C)[1]) - 10, w: 7.2 * String(r.name).length + 6 })));
  ok.forEach(r => {
    const isSel = r === selR, P3 = s => sec(ptAt(r, s));
    for (const iv of r.log) {
      const core = iv.method === 'core', nn = r.path ? Math.max(1, Math.ceil((iv.to - iv.from) / 3)) : 1, pp = []; for (let q = 0; q <= nn; q++) pp.push(P3(iv.from + (iv.to - iv.from) * q / nn));
      svg += `<polyline fill="none" points="${pp.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}" stroke="${core ? 'var(--red)' : 'var(--perc)'}" stroke-width="${(core ? 5 : 2) + (isSel ? 1.5 : 0)}" stroke-linecap="butt" ${core ? '' : (isSel ? '' : 'stroke-dasharray="7 4"')} opacity="${isSel ? 1 : .75}"/>`;
    }
    const c = P3(0), e = P3(r.eoh);
    svg += `<rect x="${X(c[0]) - 5}" y="${Y(c[1]) - 5}" width="10" height="10" fill="${isSel ? 'var(--red)' : 'var(--ink)'}"/>`;
    const L = lab.get(r); if (L.y !== Y(c[1]) - 10) svg += `<line x1="${X(c[0])}" y1="${Y(c[1]) - 6}" x2="${L.x}" y2="${L.y + 3}" stroke="var(--mut)" stroke-width="0.8"/>`;
    svg += `<text x="${L.x}" y="${L.y}" text-anchor="middle" font-weight="${isSel ? 700 : 400}">${esc(r.name)}</text>`;
    if (isSel) {
      const f = P3(r.coreFrom), t2 = P3(r.coreTo);
      if (r.P.method === 'hybrid') { svg += `<text x="${X(f[0]) + 9}" y="${Y(f[1]) + 4}">${fmt(r.coreFrom, 1)} m</text><text x="${X(t2[0]) + 9}" y="${Y(t2[1]) + 4}">${fmt(r.coreTo, 1)} m</text>`; }
      svg += `<text x="${X(e[0]) + 8}" y="${Y(e[1]) + 14}">EOH ${fmt(r.eoh, 1)} m</text>`;
    }
  });
  if (DRL) for (const h of DRL.holes) { const pp = h.path.filter(st => st.s <= h.eoh + 1e-9).map(st => sec(st.p)); svg += `<polyline fill="none" points="${pp.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}" stroke="#1d4ed8" stroke-width="2.5"/><circle cx="${X(pp[0][0])}" cy="${Y(pp[0][1])}" r="4.5" fill="#1d4ed8"/><text x="${X(pp[0][0])}" y="${Y(pp[0][1]) - 9}" text-anchor="middle" fill="#1d4ed8" font-weight="600">${esc(h.name)}</text>`;
    if (h.hw) { const q = sec(h.hw); svg += `<path d="M${X(q[0])} ${Y(q[1]) - 6}L${X(q[0]) + 6} ${Y(q[1])}L${X(q[0])} ${Y(q[1]) + 6}L${X(q[0]) - 6} ${Y(q[1])}Z" fill="#1d4ed8" stroke="#fff"/>`; } }
  svg += `<circle cx="${X(0)}" cy="${Y(0)}" r="5.5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="${X(0)}" y="${Y(0) - 11}" text-anchor="middle">${tr('exposure')}</text>`;
  // labels for walls
  // wall labels near the bottom of the section, clear of collars and hole ends
  const zl = z0 + (z1 - z0) * 0.08, ul = -zl / tn;
  svg += `<text x="${X(ul) + 14}" y="${Y(zl)}" font-style="italic" fill="var(--mut)">${tr('hw')} →</text><text x="${X(ul) - 14}" y="${Y(zl)}" text-anchor="end" font-style="italic" fill="var(--mut)">← ${tr('fw')}</text>`;
  // scale bar
  const nice = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500].find(v => v * sc > 60) || 1000;
  svg += `<g transform="translate(${W - 20 - nice * sc},${Hh - 14})"><line x1="0" y1="0" x2="${nice * sc}" y2="0" stroke="var(--ink)" stroke-width="3"/><text x="${nice * sc / 2}" y="-6" text-anchor="middle">${nice} m</text></g>`;
  if (S.sfOn && SURF && SURF.f) { const pts = []; for (let k = 0; k <= 120; k++) { const u = u0 + (u1 - u0) * k / 120; pts.push(X(u).toFixed(1) + ',' + Y(SURF.f(ox0 + u * dh[0], oy0 + u * dh[1])).toFixed(1)); } svg += `<polyline points="${pts.join(' ')}" fill="none" stroke="#c26a2e" stroke-width="3"/><text x="${X(u1) - 4}" y="${Y(SURF.f(ox0 + u1 * dh[0], oy0 + u1 * dh[1])) - 6}" text-anchor="end" font-size="12" fill="#c26a2e">${tr('sfLab')}</text>`; }
  if (P.profs) { const f = P.profs[0], pts = []; for (let D = 0; D <= z1 - z0 + span; D += Math.max(1, (z1 - z0) / 80)) pts.push(X(f.X(D)).toFixed(1) + ',' + Y(-D).toFixed(1)); svg += `<polyline points="${pts.join(' ')}" fill="none" stroke="#8a6510" stroke-width="2.4" stroke-dasharray="7 4"/>`; }
  if (P.cf) { const n = P.cf.n, a2 = n[0] * dh[0] + n[1] * dh[1], b2 = n[2], c2 = P.cf.c - n[0] * ox0 - n[1] * oy0; if (Math.abs(a2) > 1e-6) { const xu = z => (c2 - b2 * z) / a2; svg += `<line x1="${X(xu(z1)).toFixed(1)}" y1="${Y(z1).toFixed(1)}" x2="${X(xu(z0 - span)).toFixed(1)}" y2="${Y(z0 - span).toFixed(1)}" stroke="#64748b" stroke-width="2.4" stroke-dasharray="3 3"/><text x="${(X(xu(z1)) + 4).toFixed(1)}" y="${(Y(z1) + 14).toFixed(1)}" font-size="12" fill="#64748b">${tr('cfLab')}</text>`; } }
  { const sg = xsSeg(); if (sg) { const a = sec(sg[0]), b = sec(sg[1]); svg += `<line x1="${X(a[0]).toFixed(1)}" y1="${Y(a[1]).toFixed(1)}" x2="${X(b[0]).toFixed(1)}" y2="${Y(b[1]).toFixed(1)}" stroke="${XSCOL}" stroke-width="2.2" stroke-dasharray="8 5"/><text x="${(X(b[0]) + 6).toFixed(1)}" y="${(Y(b[1]) - 4).toFixed(1)}" font-size="12" fill="${XSCOL}">${tr('xsLab', { p: fmt(XSI.X.plunge, 0) })}</text>`; } }
  svg += `<text x="12" y="18" font-weight="600">${esc(S.name || '')}</text></svg>`;
  box.innerHTML = svg;
  $('cap').textContent = tr('capS', { s: fmt(norm360(strikeAz()), 0) }) + (GV ? tr('capSecDem') : '');
}
function drawDetail() {
  const r = RES[S.sel], el = $('det');
  if (!r) { el.innerHTML = ''; return; }
  if (!r.ok) { el.innerHTML = `<h2>${tr('detH', { h: esc(r.name) })}</h2><ul class="msgs"><li class="e">${tr(r.err, fmtV(r.errv))}</li></ul>`; return; }
  const m = tr('m'), cur = S.cur || '', hasCost = (+S.cPerc || +S.cCore || +S.cHole) > 0;
  const dir = S.vertical ? tr('vertical') : tr('azinc', { a: fmt(r.azR, 1), i: fmt(r.inc, 1) });
  const S_ = S; void S_;
  const perc = r.P.method === 'core' ? tr('none') : r.P.method === 'perc' ? `0 – ${fmt(r.eoh, 1)} ${m}` : `0 – ${fmt(r.coreFrom, 1)}${r.tail > 0 && S.tailMethod !== 'core' ? ' · ' + fmt(r.coreTo, 1) + ' – ' + fmt(r.eoh, 1) : ''} ${m}`;
  const core = r.P.method === 'perc' ? tr('none') : (r.windows || []).length > 1 ? r.windows.map(w => `${fmt(w[0], 1)} – ${fmt(w[1], 1)}`).join(' · ') + ' ' + m : `${fmt(r.coreFrom, 1)} – ${fmt(r.P.method === 'core' || S.tailMethod === 'core' ? r.eoh : r.coreTo, 1)} ${m}`;
  el.innerHTML = `<h2>${tr('detH', { h: esc(r.name) })}</h2>
<div class="dl">
<div><span>${tr('collar')}</span><b>${fmt(r.E, 1)} E · ${fmt(r.N, 1)} N</b><span>${fmt(r.elev, 1)} m · ${tr('fromExp', { d: fmt(r.xc, 1), b: fmt(r.bearR, 0) })}</span></div>
<div><span>${tr('dir')}</span><b>${dir}</b></div>
<div><span>${tr('percInt')}</span><b>${perc}</b></div>
<div><span>${tr('coreInt')}</span><b>${core}</b></div>
<div><span>${tr('zoneAt')}</span><b>${fmt(r.entry, 1)} – ${fmt(r.exit, 1)} ${m}</b><span>${tr('zoneDepth', { a: fmt(r.depthEntry, 1), b: fmt(r.depthExit, 1) })}</span></div>
<div><span>${tr('eoh')}</span><b>${fmt(r.eoh, 1)} ${m}</b></div>
<div><span>${tr('beta')}</span><b>${fmt(r.beta, 1)}°</b></div>
<div><span>${tr('lc')}</span><b>${fmt(r.lc, 2)} / ${fmt(+S.t, 2)} ${m}</b></div>
${r.xs ? `<div><span>${tr('xdAng')}</span><b>${fmt(r.xs.gamma, 0)}° · ${fmt(r.xs.betaA, 0)}° · ${fmt(r.xs.betaB, 0)}°</b><span>${tr('xdAngN')}</span></div><div><span>${tr('xdDist')}</span><b>${fmt(r.xs.dMin, 1)} ${m}</b><span>${tr('xdAt', { s: fmt(r.xs.sMin, 1) })}${Number.isFinite(r.xs.s0) ? ' · ' + tr('xdLens', { a: fmt(Math.max(0, r.xs.s0), 1), b: fmt(r.xs.s1, 1), r: fmt(+S.xR || 4, 1) }) : ''}</span></div>${r.xmc ? `<div><span>${tr('xdP')}</span><b>${Math.round(r.xmc.pHit * 100)}%</b><span>${tr('xdPN', { d: fmt(r.xmc.d90, 1), r: fmt(r.xmc.r, 1), l: fmt(r.xmc.len, 0), k: r.xmc.rejected || 0 })}</span></div>` : ''}` : ''}
${hasCost ? `<div><span>${tr('cost')}</span><b>${fmt(r.cost + (r.earthCost || 0) + (r.ex ? r.ex.extra : 0), 0)} ${cur}</b>${r.earthCost ? `<span>${tr('earthC', { c: fmt(r.earthCost, 0) + ' ' + cur })}</span>` : ''}</div>` : ''}
${r.pad ? `<div><span>${tr('pad')} (${+S.pad || 20} × ${+S.pad || 20} m)</span><b>${tr('padInfo', { s: fmt(r.pad.slope, 1), c: fmt(r.pad.cut, 0), f: fmt(r.pad.fill, 0) })}</b></div>` : ''}
</div>${detPlus(r)}${r.opt ? altTable(r) : ''}
<h2 style="font-size:16px;margin-top:6px">${tr('logH')}</h2>${logSvg(r)}
<div class="legend"><span><i style="background:var(--ink);opacity:.18"></i>${tr('hostHW')} / ${tr('hostFW')}</span><span><i style="background:var(--halo)"></i>${tr('halo')}</span><span><i style="background:var(--yel)"></i>${tr('ore')}</span><span><i style="background:var(--red)"></i>${tr('lgCore')}</span><span><i style="background:var(--perc)"></i>${tr('lgPerc')}</span></div>
${r.warn.length ? `<ul class="msgs">${r.warn.map(w => `<li>${tr(w.k, fmtV(w.v))}</li>`).join('')}</ul>` : ''}`;
}
function fmtV(v) { const o = {}; if (v) for (const [k, x] of Object.entries(v)) o[k] = typeof x === 'number' ? fmt(x, k === 'lc' || k === 't' || k === 'd' ? (k === 'd' ? 1 : 2) : k === 'v' ? 1 : 0) : (TX[x] ? tr(x) : x); return o; }
function altTable(r) {
  const res = r.opt, cur = S.cur || '', m = tr('m');
  return `<h2 style="font-size:16px;margin-top:10px">${tr('altH')}</h2><p class="note">${tr('optCount', { n: res.n.toLocaleString('en-US'), k: res.nOk.toLocaleString('en-US') })}</p><div class="scroll"><table class="alt"><thead><tr><th>#</th><th>${tr('thE')}</th><th>${tr('thN')}</th><th>${tr('thZ')}</th><th>${tr('thDir')}</th><th>${tr('thEoh')}</th><th>${tr('thPad')}</th><th>${tr('thEw')}</th><th>${tr('altCost')} (${esc(cur)})</th><th></th></tr></thead><tbody>${res.top.map((c, k) => `<tr${k === r.pickIdx ? ' class="sel"' : ''}><td>${k + 1}</td><td class="n">${fmt(G.E + c.C[0], 1)}</td><td class="n">${fmt(G.N + c.C[1], 1)}</td><td class="n">${fmt(P.z0 + c.C[2], 1)}</td><td class="n">${S.vertical ? tr('vertical') : fmt(norm360(fromGrid(c.azG)), 0) + '° / −' + fmt(c.inc, 0) + '°'}</td><td class="n">${fmt(c.eoh, 1)} ${m}</td><td class="n">${fmt(c.pad.slope, 1)}</td><td class="n">${fmt(c.pad.cut, 0)} / ${fmt(c.pad.fill, 0)}</td><td class="n">${fmt(c.totalCost, 0)}</td><td>${k === r.pickIdx ? '✓' : `<button type="button" data-alt="${k}" style="min-height:30px;padding:2px 10px">${tr('altUse')}</button>`}</td></tr>`).join('')}</tbody></table></div>`;
}
function logSvg(r) {
  const W = Math.max(320, ($('det').clientWidth || 600) - 34), H = 74, L = 6, Rr = W - 6, sc = (Rr - L) / r.eoh, X = s => L + s * sc;
  const col = { hostHW: 'color-mix(in srgb,var(--ink) 16%,transparent)', hostFW: 'color-mix(in srgb,var(--ink) 16%,transparent)', halo: 'var(--halo)', ore: 'var(--yel)', ore2: '#e0a800' };
  let s = `<svg class="log" viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="${tr('logH')}">`;
  for (const iv of r.log) { s += `<rect x="${X(iv.from)}" y="8" width="${Math.max(.8, (iv.to - iv.from) * sc)}" height="26" fill="${col[iv.unit]}"/>`; s += `<rect x="${X(iv.from)}" y="36" width="${Math.max(.8, (iv.to - iv.from) * sc)}" height="${iv.method === 'core' ? 10 : 5}" fill="${iv.method === 'core' ? 'var(--red)' : 'var(--perc)'}"/>`; }
  const ticks = [0, ...(r.P.method === 'hybrid' ? (r.windows || [[r.coreFrom, r.coreTo]]).flat() : []), r.eoh].filter((v, i, a) => a.indexOf(v) === i);
  // labels: keep the first and last; drop a middle label that would collide with a kept neighbour
  const keep = ticks.map(() => true), xs = ticks.map(X), gap = 46;
  for (let i = 1; i < ticks.length - 1; i++) { let p = i - 1; while (p > 0 && !keep[p]) p--; if (xs[i] - xs[p] < gap || xs[ticks.length - 1] - xs[i] < gap) keep[i] = false; }
  ticks.forEach((v, i) => { const x = xs[i], anchor = i === 0 ? 'start' : i === ticks.length - 1 ? 'end' : 'middle'; s += `<line x1="${x}" y1="6" x2="${x}" y2="50" stroke="var(--ink)" stroke-width="1"/>` + (keep[i] ? `<text x="${x}" y="66" text-anchor="${anchor}">${fmt(v, 1)}</text>` : ''); });
  return s + '</svg>';
}
function drawTable() {
  const m = tr('m'), hasCost = (+S.cPerc || +S.cCore || +S.cHole) > 0, fix = S.pm === 'fix', padCols = !!GV;
  const cols = [
    ['thHole', r => esc(r.name), 0], ...(fix ? [] : [['thOff', r => fmt(+r.H.off || 0, 0)]]),
    ['thD', r => `${fmt(r.D, 1)} / ${fmt(r.D + r.zc, 1)}`], ['thCol', r => `${fmt(r.xc, 1)} m · ${fmt(r.bearR, 0)}°`], ['thE', r => fmt(r.E, 1)], ['thN', r => fmt(r.N, 1)], ['thZ', r => fmt(r.elev, 1)],
    ['thDir', r => S.vertical ? tr('vertical') : fmt(r.azR, 0) + '° / −' + fmt(r.inc, 0) + '°'],
    ['thPerc', r => fmt(r.percM, 1), T => fmt(T.perc, 1)],
    ['thCore', r => r.P.method === 'perc' ? (r.gammaOnly ? tr('gOnly') : '–') : (r.windows || []).length > 1 ? r.windows.map(w => fmt(w[0], 1) + '–' + fmt(w[1], 1)).join(', ') : fmt(r.coreFrom, 1) + ' – ' + fmt(r.P.method === 'core' || S.tailMethod === 'core' ? r.eoh : r.coreTo, 1), T => fmt(T.core, 1) + ' ' + m],
    ['thZone', r => `${fmt(r.entry, 1)} – ${fmt(r.exit, 1)}`], ['thB', r => fmt(r.beta, 0)], ['thLc', r => fmt(r.lc, 2)], ['thEoh', r => fmt(r.eoh, 1), T => fmt(T.total, 1)],
    ...(padCols ? [['thPad', r => r.pad ? fmt(r.pad.slope, 1) : '–'], ['thEw', r => r.pad ? fmt(r.pad.cut, 0) + ' / ' + fmt(r.pad.fill, 0) : '–']] : []),
    ...(S.mc ? [['thPhit', r => r.mc ? Math.round(MCF(r).pHit * 100) + '%' : '–'], ['thPwin', r => r.mc ? Math.round(MCF(r).pInWindow * 100) + '%' : '–']] : []),
    ...(XSI && XSI.X ? [['thGam', r => r.xs ? fmt(r.xs.gamma, 0) : '–'], ['thDl', r => r.xs ? fmt(r.xs.dMin, 1) : '–'], ...(S.mc ? [['thPlens', r => r.xmc ? Math.round(r.xmc.pHit * 100) + '%' : '–']] : [])] : []),
    ['thDays', r => r.ex ? fmt(r.ex.days, 1) : '–', T => fmt(T.days, 1)],
    ...(hasCost ? [['thCost', r => fmt(r.cost + (r.earthCost || 0) + (r.ex ? r.ex.extra : 0), 0), T => fmt(T.cost, 0)]] : [])];
  let h = `<thead><tr>${cols.map(c => `<th>${tr(c[0])}${c[0] === 'thCost' ? ' (' + esc(S.cur) + ')' : ''}</th>`).join('')}</tr></thead><tbody>`;
  RES.forEach((r, k) => {
    const cls = k === S.sel ? ' class="sel"' : '';
    if (!r.ok) { h += `<tr data-row="${k}"${cls}><td>${esc(r.name)}</td><td class="err" colspan="${cols.length - 1}">${tr(r.err, fmtV(r.errv))}</td></tr>`; return; }
    h += `<tr data-row="${k}"${cls}>${cols.map((c, i) => i === 0 ? `<td>${c[1](r)}</td>` : `<td class="n">${c[1](r)}</td>`).join('')}</tr>`;
  });
  const T = totals();
  h += `</tbody><tfoot><tr>${cols.map((c, i) => i === 0 ? `<td><b>${tr('total')}</b></td>` : `<td class="n">${c[2] ? '<b>' + c[2](T) + '</b>' : ''}</td>`).join('')}</tr></tfoot>`;
  $('tab').innerHTML = h;
  const W = []; RES.forEach(r => { if (r.ok) r.warn.forEach(w => W.push(`<li><b>${esc(r.name)}:</b> ${tr(w.k, fmtV(w.v))}</li>`)); });
  $('wmsg').innerHTML = W.join('');
}

/* ================= DEM panel ================= */
function demInfo() {
  const el = $('deminfo'), ms = [];
  if (!GRID) el.textContent = DSRC ? '' : tr('demNone');
  else {
    let zmin = Infinity, zmax = -Infinity; for (const v of GRID.z) if (Number.isFinite(v)) { if (v < zmin) zmin = v; if (v > zmax) zmax = v; }
    const mt = GRID.meta || {}, base = { n: GRID.nx, dx: fmt(GRID.dx, 2), zmin: fmt(zmin, 0), zmax: fmt(zmax, 0) };
    el.textContent = mt.demo ? tr('demDemoInfo') : !DSRC ? tr('demInfoSaved', { ...base, name: GRID.name || '' }) : DSRC.points ? tr('demInfoPts', { ...base, f: mt.format, crs: mt.crs, np: (mt.nPoints || 0).toLocaleString('en-US'), used: (mt.used || 0).toLocaleString('en-US') }) : tr('demInfo', { ...base, f: mt.format, crs: mt.crs, w: mt.W, h: mt.H, res: fmt(mt.native, mt.native < 10 ? 2 : 1) });
    if (!mt.demo && mt.native) ms.push(`<li>${tr(mt.native <= 2.5 ? 'demRes1' : mt.native <= 13 ? 'demRes2' : 'demRes3', { r: fmt(mt.native, mt.native < 10 ? 2 : 1) })}</li>`);
    if (GV) { const zd = DEM.zAt(GV, 0, 0); if (!Number.isFinite(zd)) ms.push(`<li class="e">${tr('demNoExp')}</li>`);
      else if (Math.abs(zd - +S.z0) > 2) ms.push(`<li>${tr('demZ0', { zd: fmt(zd, 1), z0: fmt(+S.z0, 1), d: fmt(zd - +S.z0, 1) })} <button type="button" id="dem-z0" style="min-height:32px;padding:3px 10px;margin-inline-start:6px">${tr('demUseZ0')}</button></li>`); }
    else if (G.ok) ms.push(`<li class="e">${tr('demZoneMis')}</li>`);
  }
  if (DEMERR === 'crs') ms.push(`<li class="e">${tr('demCrsAsk')}</li>`); else if (DEMERR) ms.push(`<li class="e">${tr('demErr', { e: esc(DEMERR) })}</li>`);
  $('demmsg').innerHTML = ms.join('');
}

/* ================= imagery layers (satellite images, geological maps) ================= */
let LAYERS = [], IMGERR = '', IMGKIND = 'sat', MAPV = null, MAPTF = null;
function imgCrsSel() { const c = S.imgCrs; if (c === 'utm') return { kind: 'utm', zone: +S.imgZone || G.zone, south: G.south }; if (c === 'geo') return { kind: 'geo' }; if (c === 'local') return { kind: 'local' }; return DEM.crsFromEpsg(+c); }
function layerPos(L) { if (!G.ok || L.zone !== G.zone || !!L.south !== !!G.south) return null; return { x0: L.E0 - G.E, y1: L.N0 - G.N }; }
function rgbaCanvas(w, h, rgba) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(rgba.buffer, rgba.byteOffset, w * h * 4), w, h), 0, 0); return cv; }
async function jpegDecode(bytes) { const bm = await createImageBitmap(new Blob([bytes], { type: 'image/jpeg' })), cv = document.createElement('canvas'); cv.width = bm.width; cv.height = bm.height; const c = cv.getContext('2d'); c.drawImage(bm, 0, 0); if (bm.close) bm.close(); return c.getImageData(0, 0, cv.width, cv.height); }
async function decodeBrowser(blob, maxPx) {
  let bm = await createImageBitmap(blob); const W = bm.width, H = bm.height; let w = W, h = H;
  if (Math.max(W, H) > maxPx) { const f = maxPx / Math.max(W, H); w = Math.max(1, Math.round(W * f)); h = Math.max(1, Math.round(H * f)); if (bm.close) bm.close(); bm = await createImageBitmap(blob, { resizeWidth: w, resizeHeight: h, resizeQuality: 'high' }); }
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const c = cv.getContext('2d'); c.drawImage(bm, 0, 0, w, h); if (bm.close) bm.close();
  return { W, H, w, h, rgba: c.getImageData(0, 0, w, h).data };
}
const scaleAff = (a, fx, fy) => [a[0], a[1] * fx, a[2] * fy, a[3], a[4] * fx, a[5] * fy];
const fbase = n => n.replace(/\.[^.]+$/, '').toLowerCase(), fext = n => ((n.match(/\.([^.]+)$/) || [])[1] || '').toLowerCase();
const WORLDX = /^(tfw|tifw|tiffw|jgw|jpgw|jpegw|pgw|pngw|gfw|gifw|bpw|bmpw|wld|j2w)$/;
async function loadImageFiles(files, kind) {
  geo(); if (!G.ok) { IMGERR = tr('badCoord'); renderLayers(); return; }
  const all = [...files], mains = all.filter(f => /^(tif|tiff|jpg|jpeg|png|gif|webp|bmp|kml|kmz)$/.test(fext(f.name)));
  if (!mains.length) { IMGERR = tr('imgNoMain'); renderLayers(); return; }
  IMGERR = ''; toast(tr('imgLoading')); let added = 0;
  // a KML that points to an image selected with it: do not load that image twice
  const skip = new Set();
  for (const f of mains) if (fext(f.name) === 'kml') { try { const o = IMG.parseKML(await f.text()); if (o.href) skip.add(o.href.split(/[\\/]/).pop().toLowerCase()); } catch (e) {} }
  for (const f of mains) {
    if (skip.has(f.name.toLowerCase())) continue;
    try {
      const side = all.filter(g => g !== f && fbase(g.name) === fbase(f.name)), wf = side.find(g => WORLDX.test(fext(g.name))), prj = side.find(g => fext(g.name) === 'prj');
      let aff = wf ? IMG.parseWorld(await wf.text()) : null, crs = prj ? IMG.crsFromWkt(await prj.text()) : null, src, fmtName, name = f.name, chosen = false;
      const e = fext(f.name), maxPx = 6000, radius = +S.imgRad || 2000;
      if (e === 'kmz' || e === 'kml') {
        let kml, getImg;
        if (e === 'kmz') { const z = await IMG.unzip(await f.arrayBuffer()), kn = [...z.keys()].find(n => /\.kml$/i.test(n)); if (!kn) throw new Error('no KML inside the KMZ'); kml = new TextDecoder().decode(await z.get(kn)());
          getImg = async href => { const k = [...z.keys()].find(n => n === href || n.toLowerCase().endsWith('/' + href.toLowerCase()) || n.toLowerCase() === href.toLowerCase()); if (!k) throw new Error(tr('imgKmlImg', { f: href })); return new Blob([await z.get(k)()]); }; }
        else { kml = await f.text(); getImg = async href => { const nm = href.split(/[\\/]/).pop().toLowerCase(), g = all.find(x => x.name.toLowerCase() === nm); if (!g) throw new Error(tr('imgKmlImg', { f: nm })); return g; }; }
        const o = IMG.parseKML(kml); if (!o.href) throw new Error('the GroundOverlay has no image');
        const d = await decodeBrowser(await getImg(o.href), maxPx); src = { w: d.w, h: d.h, rgba: d.rgba, aff: scaleAff(IMG.kmlAffine(o, d.W, d.H), d.W / d.w, d.H / d.h) }; crs = { kind: 'geo' }; fmtName = 'Google Earth overlay'; if (o.name) name = o.name;
      } else if (e === 'tif' || e === 'tiff') {
        const buf = await f.arrayBuffer(), gk = DEM.tiffGeo(DEM.tiffTags(buf).tags), a = aff || gk.aff;
        let c = crs || gk.crs; if (a && !c) { c = imgCrsSel(); chosen = true; }
        const bands = String(S.imgBands || '').split(/[,\s]+/).map(Number).filter(v => v >= 1);
        src = await IMG.readImageTIFF(buf, { aff: a, maxPx, bands: bands.length === 3 ? bands : null, jpeg: jpegDecode, window: a ? (af, W, H) => IMG.windowFor(af, W, H, c, G, radius) : null });
        src = { w: src.w, h: src.h, rgba: src.rgba, aff: src.aff }; crs = c; fmtName = gk.aff ? 'GeoTIFF' : aff ? 'TIFF + world file' : 'TIFF';
      } else {
        const d = await decodeBrowser(f, maxPx); src = { w: d.w, h: d.h, rgba: d.rgba, aff: aff ? scaleAff(aff, d.W / d.w, d.H / d.h) : null };
        fmtName = e.toUpperCase() + (aff ? ' + world file' : ''); if (aff && !crs) { crs = imgCrsSel(); chosen = true; }
      }
      if (!src.aff) { openGCP({ src, kind, name, fmt: fmtName }); continue; }
      addLayer(src, crs, kind, name, fmtName, { chosen }); added++;
    } catch (err) { IMGERR = tr('imgErr', { f: f.name, e: err && err.message || String(err) }); }
  }
  if (added) { toast(tr('imgLoaded')); MAPV = null; S.fv = 'map'; }
  renderInputs(); run(); saveLayers();
}
function addLayer(src, crs, kind, name, fmtName, extra = {}, replace) {
  const L0 = IMG.warp(src, crs, { E: G.E, N: G.N, zone: G.zone, south: G.south }, { radius: +S.imgRad || 2000 });
  const L = { id: replace ? replace.id : 'L' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), kind, name, E0: L0.E0, N0: L0.N0, px: L0.px, w: L0.w, h: L0.h, zone: L0.zone, south: L0.south,
    canvas: rgbaCanvas(L0.w, L0.h, L0.rgba), op: replace ? replace.op : kind === 'sat' ? 1 : 0.65, vis: true, info: Object.assign({ fmt: fmtName, crs: crs ? DEM.crsName(crs) : '', native: L0.native }, extra), src, crs };
  if (replace) LAYERS[LAYERS.indexOf(replace)] = L;
  else if (kind === 'sat') { const i = LAYERS.findIndex(x => x.kind !== 'sat'); LAYERS.splice(i < 0 ? LAYERS.length : i, 0, L); } else LAYERS.push(L);
  return L;
}
function layerDesc(L) { const i = L.info || {}; return [i.fmt, i.crs, i.native ? tr('lRes', { r: fmt(i.native, i.native < 10 ? 2 : 1) }) : '', i.rms != null ? tr('lRms', { r: fmt(i.rms, 1), n: i.n }) : ''].filter(Boolean).join(' · '); }
function renderLayers() {
  const rows = []; for (let k = LAYERS.length - 1; k >= 0; k--) { const L = LAYERS[k], pos = layerPos(L);
    rows.push(`<div class="lay"><input type="checkbox" data-lv="${k}" ${L.vis ? 'checked' : ''} aria-label="${esc(tr('lVis'))}"><div class="nm"><span class="badge">${tr(L.kind === 'sat' ? 'lSat' : 'lGeo')}</span>${esc(L.name)}<small>${esc(layerDesc(L))}${pos ? '' : ' · ' + esc(tr('lZone'))}</small></div><div class="bt">${k < LAYERS.length - 1 ? `<button type="button" data-lup="${k}" title="${esc(tr('lUp'))}" aria-label="${esc(tr('lUp'))}">▲</button>` : ''}${k > 0 ? `<button type="button" data-ldn="${k}" title="${esc(tr('lDn'))}" aria-label="${esc(tr('lDn'))}">▼</button>` : ''}${L.src && L.info && L.info.chosen ? `<button type="button" data-lcrs="${k}">${tr('lCrs')}</button>` : ''}${L.src ? `<button type="button" data-lgcp="${k}">${tr('lGcp')}</button>` : ''}<button type="button" data-ldel="${k}">${tr('del')}</button></div><input type="range" min="0" max="100" step="5" value="${Math.round(L.op * 100)}" data-lop="${k}" aria-label="${esc(tr('lOp'))}"></div>`); }
  $('layers').innerHTML = rows.join('');
  $('imgmsg').innerHTML = IMGERR ? `<li class="e">${esc(IMGERR)}</li>` : '';
}
const lmeta = L => ({ id: L.id, kind: L.kind, name: L.name, E0: L.E0, N0: L.N0, px: L.px, w: L.w, h: L.h, zone: L.zone, south: L.south, op: L.op, vis: L.vis, info: L.info, gcp: L.gcp });
let lsT; function saveLayers() { clearTimeout(lsT); lsT = setTimeout(async () => { const out = []; for (const L of LAYERS) { if (!L.blob) L.blob = await new Promise(r => L.canvas.toBlob(r, 'image/png')); out.push(Object.assign(lmeta(L), { blob: L.blob })); } IDB.put('layers', out); }, 500); }
async function layerFromStored(o, img) { const bm = await createImageBitmap(img), cv = document.createElement('canvas'); cv.width = o.w; cv.height = o.h; cv.getContext('2d').drawImage(bm, 0, 0, o.w, o.h); if (bm.close) bm.close(); return Object.assign(lmeta(o), { canvas: cv, blob: img instanceof Blob ? img : null }); }
async function layersFromProject(arr) { const out = []; for (const o of arr || []) { try { out.push(await layerFromStored(o, await (await fetch(o.data)).blob())); } catch (e) {} } return out; }
const layersForProject = () => LAYERS.map(L => Object.assign(lmeta(L), { data: L.canvas.toDataURL('image/webp', 0.9) }));

/* ---------- control-point georeferencing ---------- */
let GCP = null;
function gcpCrs() { const c = $('gcpCrs').value; if (c === 'utm') return { kind: 'utm', zone: G.zone, south: G.south }; if (c === 'geo') return { kind: 'geo' }; return DEM.crsFromEpsg(+c); }
function openGCP(o) {
  GCP = Object.assign({ pts: o.replace && o.replace.gcp ? o.replace.gcp.map(p => Object.assign({}, p)) : [], img: rgbaCanvas(o.src.w, o.src.h, o.src.rgba), view: null }, o);
  $('gcpCrs').options[0].textContent = `WGS 84 / UTM ${tr('zone')} ${G.zone}${G.south ? 'S' : 'N'}`;
  $('gcpCrs').value = o.replace && o.replace.gcpCrs || (S.cs === 'geo' ? 'geo' : 'utm'); $('gcp').hidden = false; document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => { drawGCP(); renderGCP(); });
}
function closeGCP() { GCP = null; $('gcp').hidden = true; document.body.style.overflow = ''; }
function drawGCP() {
  if (!GCP) return; const cv = $('gcpcv'), box = cv.parentNode, W = box.clientWidth, H = box.clientHeight, dpr = window.devicePixelRatio || 1;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (!GCP.view) { const s = Math.min(W / GCP.src.w, H / GCP.src.h); GCP.view = { s, ox: (W - GCP.src.w * s) / 2, oy: (H - GCP.src.h * s) / 2 }; }
  const v = GCP.view; c.fillStyle = cssCol('--soft'); c.fillRect(0, 0, W, H); c.imageSmoothingEnabled = v.s < 2; c.drawImage(GCP.img, v.ox, v.oy, GCP.src.w * v.s, GCP.src.h * v.s);
  const red = cssCol('--red');
  GCP.pts.forEach((p, k) => { const x = v.ox + p.c * v.s, y = v.oy + p.r * v.s; c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 10, y); c.lineTo(x + 10, y); c.moveTo(x, y - 10); c.lineTo(x, y + 10); c.stroke(); c.strokeStyle = red; c.lineWidth = 2; c.stroke();
    c.font = '700 13px Archivo, sans-serif'; c.lineWidth = 4; c.strokeStyle = '#fff'; c.strokeText(String(k + 1), x + 7, y - 7); c.fillStyle = red; c.fillText(String(k + 1), x + 7, y - 7); });
}
function gcpParse(v, isGeo) { if (v === '' || v == null) return NaN; return isGeo ? DH.parseAngle(String(v)) : +v; }
function gcpFit() {
  const isGeo = $('gcpCrs').value === 'geo', crs = gcpCrs(), pts = GCP.pts.map(p => ({ c: p.c, r: p.r, X: gcpParse(p.x, isGeo), Y: gcpParse(p.y, isGeo) }));
  if (isGeo && pts.some(p => Math.abs(p.Y) > 90 || Math.abs(p.X) > 180)) throw new Error(tr('gcpGeoRange'));
  const good = pts.filter(p => Number.isFinite(p.X) && Number.isFinite(p.Y)); if (good.length < 2) return null;
  const f = IMG.fitAffine(good), T = IMG.localFrom(crs, G), res = pts.map(p => { if (!Number.isFinite(p.X) || !Number.isFinite(p.Y)) return NaN; const q = IMG.applyAff(f.aff, p.c, p.r), a = T(q[0], q[1]), b = T(p.X, p.Y); return Math.hypot(a[0] - b[0], a[1] - b[1]); });
  const rr = res.filter(Number.isFinite); return { aff: f.aff, crs, res, n: good.length, rms: Math.sqrt(rr.reduce((s, v) => s + v * v, 0) / rr.length) };
}
function gcpStatus() {
  let F = null; try { F = gcpFit(); } catch (e) { $('gcprms').textContent = e.message; $('gcp-ok').disabled = true; return; }
  GCP.pts.forEach((p, k) => { const el = $('gres' + k); if (el) el.textContent = tr('gcpRes', { c: fmt(p.c, 0), r: fmt(p.r, 0), d: F && Number.isFinite(F.res[k]) && F.n > 2 ? fmt(F.res[k], 1) : '–' }); });
  $('gcprms').textContent = F ? tr('gcpRms', { n: F.n, r: F.n > 2 ? fmt(F.rms, 1) : '0' }) : tr('gcpNeed'); $('gcp-ok').disabled = !F;
}
function renderGCP() {
  const isGeo = $('gcpCrs').value === 'geo', lx = isGeo ? tr('lon') : tr('hE'), ly = isGeo ? tr('lat') : tr('hN');
  $('gcplist').innerHTML = GCP.pts.map((p, k) => `<div class="gp"><b>${k + 1}</b><input data-gx="${k}" dir="ltr" placeholder="${esc(lx)}" aria-label="${esc(lx)} ${k + 1}" value="${esc(p.x ?? '')}"><input data-gy="${k}" dir="ltr" placeholder="${esc(ly)}" aria-label="${esc(ly)} ${k + 1}" value="${esc(p.y ?? '')}"><button type="button" data-gdel="${k}" aria-label="${esc(tr('del'))}">×</button><small id="gres${k}"></small></div>`).join('');
  gcpStatus(); drawGCP();
}
function gcpApply() {
  let F = null; try { F = gcpFit(); } catch (e) { return; } if (!F) return;
  const o = GCP, src = Object.assign({}, o.src, { aff: F.aff });
  try { const L = addLayer(src, F.crs, o.kind, o.name, (o.fmt || '').replace(/ \+ control points$/, '') + ' + control points', { rms: F.n > 2 ? F.rms : null, n: F.n }, o.replace);
    L.gcp = o.pts.map(p => ({ c: p.c, r: p.r, x: p.x, y: p.y })); L.gcpCrs = $('gcpCrs').value; IMGERR = ''; toast(tr('imgLoaded')); }
  catch (err) { IMGERR = tr('imgErr', { f: o.name, e: err.message }); }
  closeGCP(); MAPV = null; S.fv = 'map'; renderInputs(); run(); saveLayers();
}
function wireGCP() {
  const cv = $('gcpcv'); let drag = null;
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  cv.addEventListener('pointerdown', e => { if (!GCP) return; const [x, y] = pos(e); drag = { x, y, ox: GCP.view.ox, oy: GCP.view.oy, moved: false }; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag || !GCP) return; const [x, y] = pos(e); if (drag.moved || Math.hypot(x - drag.x, y - drag.y) > 4) { drag.moved = true; GCP.view.ox = drag.ox + x - drag.x; GCP.view.oy = drag.oy + y - drag.y; drawGCP(); } });
  cv.addEventListener('pointerup', e => { if (!GCP) return; const d = drag; drag = null; if (!d || d.moved) return; const [x, y] = pos(e), v = GCP.view, c = (x - v.ox) / v.s, r = (y - v.oy) / v.s;
    if (c < 0 || r < 0 || c > GCP.src.w || r > GCP.src.h) return; GCP.pts.push({ c, r, x: '', y: '' }); renderGCP(); const el = document.querySelector(`[data-gx="${GCP.pts.length - 1}"]`); if (el) el.focus(); });
  cv.addEventListener('wheel', e => { if (!GCP) return; e.preventDefault(); const [x, y] = pos(e), v = GCP.view, f = Math.exp(-e.deltaY * 0.0015), s = Math.min(40, Math.max(0.01, v.s * f)); v.ox = x - (x - v.ox) * s / v.s; v.oy = y - (y - v.oy) * s / v.s; v.s = s; drawGCP(); }, { passive: false });
  $('gcp').addEventListener('input', e => { const t = e.target; if (!GCP) return; if (t.dataset.gx != null) GCP.pts[+t.dataset.gx].x = t.value; else if (t.dataset.gy != null) GCP.pts[+t.dataset.gy].y = t.value; else return; gcpStatus(); });
  $('gcpCrs').addEventListener('change', () => { if (GCP) renderGCP(); });
  $('gcp').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !GCP) return; if (b.dataset.gdel != null) { GCP.pts.splice(+b.dataset.gdel, 1); renderGCP(); } else if (b.id === 'gcp-ok') gcpApply(); else if (b.id === 'gcp-no') closeGCP(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && GCP) closeGCP(); });
}

/* ================= map ================= */
const SHADE = { stamp: -1, canvas: null, cont: null, contStamp: -1, ci: 0 };
function cssCol(v) { const d = document.createElement('i'); d.style.color = `var(${v})`; document.body.appendChild(d); const c = getComputedStyle(d).color; d.remove(); return c; }
function isDark() { return cssCol('--bg').replace(/\s/g, '') !== 'rgb(255,255,255)'; }
function shade(g) {
  const dark = isDark(), stamp = GSTAMP + (dark ? 0.5 : 0);
  if (SHADE.stamp === stamp && SHADE.canvas) return SHADE;
  const n = g.nx, m = g.ny, cv = document.createElement('canvas'); cv.width = n; cv.height = m;
  const ctx = cv.getContext('2d'), img = ctx.createImageData(n, m);
  let zmin = Infinity, zmax = -Infinity; for (const v of g.z) if (Number.isFinite(v)) { if (v < zmin) zmin = v; if (v > zmax) zmax = v; }
  const az = 315 * Math.PI / 180, alt = 45 * Math.PI / 180, L = [Math.sin(az) * Math.cos(alt), Math.cos(az) * Math.cos(alt), Math.sin(alt)];
  const Z = (i, j) => g.z[Math.min(m - 1, Math.max(0, j)) * n + Math.min(n - 1, Math.max(0, i))];
  const gray = SHADE.gray = new Uint8ClampedArray(n * m * 4);
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
    const z = g.z[j * n + i], o = ((m - 1 - j) * n + i) * 4;
    if (!Number.isFinite(z)) { img.data[o + 3] = 0; continue; }
    const fz = v => Number.isFinite(v) ? v : z, dzdx = (fz(Z(i + 1, j)) - fz(Z(i - 1, j))) / (2 * g.dx), dzdy = (fz(Z(i, j + 1)) - fz(Z(i, j - 1))) / (2 * g.dx);
    const sh = Math.max(0, (-dzdx * L[0] - dzdy * L[1] + L[2]) / Math.hypot(dzdx, dzdy, 1)), t = (z - zmin) / Math.max(1e-6, zmax - zmin);
    const base = dark ? [70 + 45 * t, 66 + 36 * t, 58 + 26 * t] : [238 - 34 * t, 229 - 48 * t, 210 - 66 * t], f = 0.42 + 0.78 * sh;
    img.data[o] = Math.min(255, base[0] * f); img.data[o + 1] = Math.min(255, base[1] * f); img.data[o + 2] = Math.min(255, base[2] * f); img.data[o + 3] = 255;
    const gv = Math.min(255, 255 * (0.35 + 0.75 * sh)); gray[o] = gray[o + 1] = gray[o + 2] = gv; gray[o + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const gc = document.createElement('canvas'); gc.width = n; gc.height = m; gc.getContext('2d').putImageData(new ImageData(gray, n, m), 0, 0);
  const rng = zmax - zmin, ci = [1, 2, 5, 10, 20, 25, 50, 100, 200].find(v => rng / v <= 25) || 500;
  Object.assign(SHADE, { stamp, canvas: cv, grayCanvas: gc, zmin, zmax, ci, cont: null }); return SHADE;
}
function isoSegs(F, n, m, lev, st) {
  const segs = [], at = (i, j) => F[j * n + i];
  for (let j = 0; j + st < m; j += st) for (let i = 0; i + st < n; i += st) {
    const a = at(i, j), b = at(i + st, j), c = at(i + st, j + st), d = at(i, j + st);
    if (!(Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(c) && Number.isFinite(d))) continue;
    const pts = [], e = (v1, v2, x1, y1, x2, y2) => { if ((v1 < lev) !== (v2 < lev)) { const t = (lev - v1) / (v2 - v1); pts.push([x1 + t * (x2 - x1), y1 + t * (y2 - y1)]); } };
    e(a, b, i, j, i + st, j); e(b, c, i + st, j, i + st, j + st); e(c, d, i + st, j + st, i, j + st); e(d, a, i, j + st, i, j);
    if (pts.length === 2) segs.push(pts); else if (pts.length === 4) { segs.push([pts[0], pts[1]]); segs.push([pts[2], pts[3]]); }
  }
  return segs;
}
function dms(v, isLat, iv) {
  const h = isLat ? (v < 0 ? 'S' : 'N') : (v < 0 ? 'W' : 'E'), a = Math.abs(v); let d = Math.floor(a), m = Math.floor((a - d) * 60), s = (a - d - m / 60) * 3600;
  if (iv !== undefined && iv >= 1 / 60 - 1e-9) { let mm = Math.round((a - d) * 60); if (mm === 60) { d++; mm = 0; } return `${d}°${String(mm).padStart(2, '0')}′${h}`; }
  const dec = iv === undefined ? 1 : 0; s = +s.toFixed(dec); if (s >= 60) { s = 0; m++; } if (m >= 60) { m = 0; d++; }
  return `${d}°${String(m).padStart(2, '0')}′${s.toFixed(dec).padStart(dec ? 4 : 2, '0')}″${h}`;
}
const visLayers = () => LAYERS.filter(L => L.vis && layerPos(L));
function fitView(W, Hh, layersToo) {
  const ok = RES.filter(r => r.ok), sel = RES[S.sel], pts = [[0, 0]];
  ok.forEach(r => { pts.push([r.C[0], r.C[1]], [r.C[0] + r.eoh * r.h[0], r.C[1] + r.eoh * r.h[1]]); });
  if (sel && sel.opt && S.pm === 'opt') { const o = sel.opt; o.top.forEach(c => pts.push([c.C[0], c.C[1]])); const best = o.top.length ? o.top[0].totalCost : 0; for (let k = 0; k < o.cost.length; k += 3) if (o.cost[k] <= best * 1.15) pts.push([o.xs[k], o.ys[k]]); }
  if (layersToo) visLayers().forEach(L => { const p = layerPos(L); pts.push([p.x0, p.y1], [p.x0 + L.w * L.px, p.y1 - L.h * L.px]); });
  const x0 = Math.min(...pts.map(p => p[0])), x1 = Math.max(...pts.map(p => p[0])), y0 = Math.min(...pts.map(p => p[1])), y1 = Math.max(...pts.map(p => p[1]));
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  if (layersToo) return { cx, cy, sc: Math.min(W / ((x1 - x0) * 1.04 + 1), Hh / ((y1 - y0) * 1.04 + 1)) };
  const span = Math.max(Math.max(x1 - x0, y1 - y0) * 1.35 + 40, 160); return { cx, cy, sc: Math.min(W, Hh) / span };
}
const UTMIV = [5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000, 20000, 25000, 50000, 100000];
const LLIV = [1, 2, 5, 10, 15, 30].map(s => s / 3600).concat([1, 2, 5, 10, 15, 30].map(m => m / 60), [1, 2, 5, 10]);
function gridGeom(W, Hh, V, mode, nmax) {
  const X = x => W / 2 + (x - V.cx) * V.sc, Y = y => Hh / 2 - (y - V.cy) * V.sc, gx0 = V.cx - W / 2 / V.sc, gx1 = V.cx + W / 2 / V.sc, gy0 = V.cy - Hh / 2 / V.sc, gy1 = V.cy + Hh / 2 / V.sc;
  const lines = [], ticks = []; nmax = nmax || 6;
  if (mode === 'utm') {
    const iv = UTMIV.find(v => Math.max(gx1 - gx0, gy1 - gy0) / v <= nmax) || 200000, lab = v => Math.round(v).toLocaleString('en-US');
    for (let k = Math.ceil((G.E + gx0) / iv); k * iv <= G.E + gx1; k++) { const E = k * iv, sx = X(E - G.E); lines.push([[sx, 0], [sx, Hh]]); ticks.push({ side: 'top', p: sx, text: lab(E) }, { side: 'bottom', p: sx, text: lab(E) }); }
    for (let k = Math.ceil((G.N + gy0) / iv); k * iv <= G.N + gy1; k++) { const N = k * iv, sy = Y(N - G.N); lines.push([[0, sy], [W, sy]]); ticks.push({ side: 'left', p: sy, text: lab(N) }, { side: 'right', p: sy, text: lab(N) }); }
    return { lines, ticks, iv, label: iv + ' m' };
  }
  const cs = [[gx0, gy0], [gx1, gy0], [gx0, gy1], [gx1, gy1], [(gx0 + gx1) / 2, gy0], [(gx0 + gx1) / 2, gy1], [gx0, (gy0 + gy1) / 2], [gx1, (gy0 + gy1) / 2]].map(([x, y]) => llOf(x, y));
  const la0 = Math.min(...cs.map(c => c.lat)), la1 = Math.max(...cs.map(c => c.lat)), lo0 = Math.min(...cs.map(c => c.lon)), lo1 = Math.max(...cs.map(c => c.lon));
  const iv = LLIV.find(v => Math.max(la1 - la0, lo1 - lo0) / v <= nmax) || 20;
  const toS = (lat, lon) => { const u = DH.ll2utm(lat, lon, G.zone); return [X(u.E - G.E), Y((G.south && lat >= 0 ? u.N + 1e7 : u.N) - G.N)]; };
  const cross = (pl, axis, val) => { for (let i = 1; i < pl.length; i++) { const a = pl[i - 1][axis], b = pl[i][axis]; if ((a - val) * (b - val) <= 0 && a !== b) { const t = (val - a) / (b - a); return pl[i - 1][1 - axis] + t * (pl[i][1 - axis] - pl[i - 1][1 - axis]); } } return null; };
  const pad = iv;
  for (let k = Math.ceil(lo0 / iv); k * iv <= lo1 + 1e-12; k++) { const lon = k * iv, pl = []; for (let j = 0; j <= 24; j++) pl.push(toS(la0 - pad + (la1 - la0 + 2 * pad) * j / 24, lon)); lines.push(pl);
    const t = cross(pl, 1, 0), b = cross(pl, 1, Hh), txt = dms(lon, false, iv); if (t !== null) ticks.push({ side: 'top', p: t, text: txt }); if (b !== null) ticks.push({ side: 'bottom', p: b, text: txt }); }
  for (let k = Math.ceil(la0 / iv); k * iv <= la1 + 1e-12; k++) { const lat = k * iv, pl = []; for (let j = 0; j <= 24; j++) pl.push(toS(lat, lo0 - pad + (lo1 - lo0 + 2 * pad) * j / 24)); lines.push(pl);
    const l = cross(pl, 0, 0), r = cross(pl, 0, W), txt = dms(lat, true, iv); if (l !== null) ticks.push({ side: 'left', p: l, text: txt }); if (r !== null) ticks.push({ side: 'right', p: r, text: txt }); }
  return { lines, ticks, iv, label: iv >= 1 / 60 - 1e-9 ? Math.round(iv * 60) + '′' : Math.round(iv * 3600) + '″' };
}
// draws the whole map into ctx (W x Hh px) for view V = {cx, cy, sc px/m}; o.k scales lines and text; o.export: no on-map scale bar or north arrow
function renderMap(ctx, W, Hh, V, o = {}) {
  const k = o.k || 1, F = (s, w) => `${w ? w + ' ' : ''}${(s * k).toFixed(1)}px Archivo, "Noto Sans Arabic", sans-serif`;
  const ink = o.ink || cssCol('--ink'), mut = cssCol('--mut'), red = cssCol('--red'), yel = cssCol('--yel'), perc = cssCol('--perc'), bg = o.bg || cssCol('--bg');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, Hh);
  const ok = RES.filter(r => r.ok), sel = RES[S.sel], { cx, cy, sc } = V, X = x => W / 2 + (x - cx) * sc, Y = y => Hh / 2 - (y - cy) * sc;
  const vl = visLayers(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
  for (const L of vl) { const p = layerPos(L); ctx.globalAlpha = L.op; ctx.drawImage(L.canvas, X(p.x0), Y(p.y1), L.w * L.px * sc, L.h * L.px * sc); }
  ctx.globalAlpha = 1;
  if (GV) {
    const sh = shade(GV), g = GV, dx = X(g.x0 - g.dx / 2), dy = Y(g.y0 + (g.ny - 0.5) * g.dx), dw = g.nx * g.dx * sc, dh = g.ny * g.dx * sc;
    if (S.mapShade !== false) { if (vl.length) { ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = 0.55; ctx.drawImage(sh.grayCanvas, dx, dy, dw, dh); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1; } else ctx.drawImage(sh.canvas, dx, dy, dw, dh); }
    if (S.mapCont !== false) {
      if (!SHADE.cont || SHADE.contStamp !== GSTAMP) { const st = Math.max(1, Math.round(Math.max(g.nx, g.ny) / 300)), L = []; for (let lev = Math.ceil(SHADE.zmin / SHADE.ci) * SHADE.ci; lev <= SHADE.zmax; lev += SHADE.ci) L.push([lev, isoSegs(g.z, g.nx, g.ny, lev, st)]); SHADE.cont = L; SHADE.contStamp = GSTAMP; }
      const gx = i => X(g.x0 + i * g.dx), gy = j => Y(g.y0 + j * g.dx), cc = vl.length ? '#5a3a1a' : ink;
      for (const [lev, segs] of SHADE.cont) { const major = Math.round(lev / SHADE.ci) % 5 === 0; ctx.strokeStyle = cc; ctx.globalAlpha = major ? (vl.length ? 0.7 : 0.42) : (vl.length ? 0.4 : 0.2); ctx.lineWidth = (major ? 1.1 : 0.6) * k; ctx.beginPath();
        for (const [p, q] of segs) { ctx.moveTo(gx(p[0]), gy(p[1])); ctx.lineTo(gx(q[0]), gy(q[1])); } ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
    const nrm = DH.normal(P.dip, P.dd), Fv = new Float32Array(g.nx * g.ny), gx = i => X(g.x0 + i * g.dx), gy = j => Y(g.y0 + j * g.dx);
    for (let j = 0; j < g.ny; j++) for (let i = 0; i < g.nx; i++) { const z = g.z[j * g.nx + i]; Fv[j * g.nx + i] = Number.isFinite(z) ? nrm[0] * (g.x0 + i * g.dx) + nrm[1] * (g.y0 + j * g.dx) + nrm[2] * (z - P.z0) : NaN; }
    if (vl.length) { ctx.strokeStyle = '#000'; ctx.globalAlpha = 0.5; ctx.lineWidth = 5 * k; ctx.beginPath(); for (const [p, q] of isoSegs(Fv, g.nx, g.ny, 0, 1)) { ctx.moveTo(gx(p[0]), gy(p[1])); ctx.lineTo(gx(q[0]), gy(q[1])); } ctx.stroke(); ctx.globalAlpha = 1; }
    ctx.strokeStyle = yel; ctx.lineWidth = 3 * k; ctx.beginPath(); for (const [p, q] of isoSegs(Fv, g.nx, g.ny, 0, 1)) { ctx.moveTo(gx(p[0]), gy(p[1])); ctx.lineTo(gx(q[0]), gy(q[1])); } ctx.stroke();
    ctx.lineWidth = 1.4 * k; ctx.setLineDash([5 * k, 4 * k]); ctx.beginPath(); for (const [p, q] of isoSegs(Fv, g.nx, g.ny, -(+S.t || 1), 1)) { ctx.moveTo(gx(p[0]), gy(p[1])); ctx.lineTo(gx(q[0]), gy(q[1])); } ctx.stroke(); ctx.setLineDash([]);
  } else {
    const dd = P.dd * Math.PI / 180, sk = [-Math.cos(dd), Math.sin(dd)], span = 4 * Math.max(W, Hh) / sc;
    if (vl.length) { ctx.strokeStyle = '#000'; ctx.globalAlpha = 0.5; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.moveTo(X(-sk[0] * span), Y(-sk[1] * span)); ctx.lineTo(X(sk[0] * span), Y(sk[1] * span)); ctx.stroke(); ctx.globalAlpha = 1; }
    ctx.strokeStyle = yel; ctx.lineWidth = 3 * k; ctx.beginPath(); ctx.moveTo(X(-sk[0] * span), Y(-sk[1] * span)); ctx.lineTo(X(sk[0] * span), Y(sk[1] * span)); ctx.stroke();
  }
  // coordinate grid
  let grid = null;
  if (S.mapGrid !== 'off' && G.ok && !o.noGrid) {
    grid = gridGeom(W, Hh, V, S.mapGrid === 'll' ? 'll' : 'utm', o.export ? 7 : 6);
    ctx.strokeStyle = vl.length ? '#ffffff' : ink; ctx.globalAlpha = vl.length ? 0.55 : 0.22; ctx.lineWidth = 0.8 * k; ctx.beginPath();
    for (const pl of grid.lines) { ctx.moveTo(pl[0][0], pl[0][1]); for (let i = 1; i < pl.length; i++) ctx.lineTo(pl[i][0], pl[i][1]); } ctx.stroke(); ctx.globalAlpha = 1;
    if (!o.export) { ctx.font = F(10.5); ctx.lineWidth = 3.5; ctx.strokeStyle = bg; ctx.fillStyle = ink;
      for (const t of grid.ticks) { if (t.side === 'top') { if (t.p < 30 || t.p > W - 60) continue; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.strokeText(t.text, t.p, 3); ctx.fillText(t.text, t.p, 3); }
        else if (t.side === 'left') { if (t.p < 20 || t.p > Hh - 30) continue; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.strokeText(t.text, 3, t.p); ctx.fillText(t.text, 3, t.p); } } }
  }
  mapOverlays(ctx, X, Y, k, sc, o);
  // pad search for the selected hole
  if (sel && sel.opt && S.pm === 'opt') {
    const op = sel.opt, fin = []; for (let q = 0; q < op.cost.length; q++) if (Number.isFinite(op.cost[q])) fin.push(op.cost[q]);
    fin.sort((a, b) => a - b); const lo = fin[0], hi = fin[Math.floor(fin.length * 0.95)] || lo;
    const step = op.n > 1 ? Math.max(...[1, 2, 3, 4].map(q => Math.hypot(op.xs[q] - op.xs[q - 1], op.ys[q] - op.ys[q - 1])).filter(Number.isFinite).map(v => Math.min(v, 50))) : 2, px = Math.max(1.5 * k, step * sc);
    for (let q = 0; q < op.cost.length; q++) { const c = op.cost[q]; if (!Number.isFinite(c)) continue; const t = Math.min(1, (c - lo) / Math.max(1e-9, hi - lo)); ctx.fillStyle = `rgba(37,99,235,${0.85 - 0.6 * t})`; ctx.fillRect(X(op.xs[q]) - px / 2, Y(op.ys[q]) - px / 2, px, px); }
    op.top.forEach((c, q) => { const x = X(c.C[0]), y = Y(c.C[1]); ctx.beginPath(); ctx.arc(x, y, 9 * k, 0, 7); ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = (q === sel.pickIdx ? 3 : 1.5) * k; ctx.strokeStyle = q === sel.pickIdx ? red : ink; ctx.stroke(); ctx.fillStyle = ink; ctx.font = F(11, 600); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(q + 1), x, y + 0.5 * k); });
  }
  // holes
  ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.font = F(12);
  const mlab = stackLabels(ok.map(r => ({ r, x: X(r.C[0]), y: Y(r.C[1]) - 8 * k, w: ctx.measureText(r.name).width + 8 * k })));
  ok.forEach(r => {
    const isSel = r === sel && !o.export, P3 = s => ptAt(r, s);
    if (S.vertical) { ctx.beginPath(); ctx.arc(X(r.C[0]), Y(r.C[1]), (isSel ? 9 : 7) * k, 0, 7); ctx.strokeStyle = red; ctx.lineWidth = 2 * k; ctx.stroke(); }
    else { const seg = (s0, s1) => { const n = Math.max(1, Math.ceil((s1 - s0) / 4)); ctx.beginPath(); for (let q = 0; q <= n; q++) { const p = P3(s0 + (s1 - s0) * q / n); q ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1])); } ctx.stroke(); };
      if (vl.length) { ctx.strokeStyle = '#fff'; ctx.lineWidth = (isSel ? 5 : 4) * k; seg(0, r.eoh); }
      ctx.strokeStyle = vl.length ? '#555' : perc; ctx.lineWidth = (isSel ? 3 : 2) * k; seg(0, r.eoh);
      if (r.P.method !== 'perc') { ctx.strokeStyle = red; ctx.lineWidth = (isSel ? 6 : 4.5) * k; for (const w of r.windows || []) seg(w[0], w[1]); } }
    if (vl.length) { ctx.fillStyle = '#fff'; ctx.fillRect(X(r.C[0]) - 6.5 * k, Y(r.C[1]) - 6.5 * k, 13 * k, 13 * k); }
    ctx.fillStyle = isSel ? red : (vl.length ? '#111' : ink); ctx.fillRect(X(r.C[0]) - 5 * k, Y(r.C[1]) - 5 * k, 10 * k, 10 * k);
    const L = mlab.get(r); if (L.y !== Y(r.C[1]) - 8 * k) { ctx.strokeStyle = mut; ctx.lineWidth = 0.8 * k; ctx.beginPath(); ctx.moveTo(X(r.C[0]), Y(r.C[1]) - 5 * k); ctx.lineTo(L.x, L.y); ctx.stroke(); }
    ctx.font = F(12, isSel || o.export ? 700 : ''); ctx.lineWidth = 4 * k; ctx.strokeStyle = vl.length ? '#fff' : bg; ctx.strokeText(r.name, L.x, L.y); ctx.fillStyle = vl.length ? '#111' : ink; ctx.fillText(r.name, L.x, L.y);
  });
  // exposure with strike and dip symbol
  const dd = P.dd * Math.PI / 180, sk = [-Math.cos(dd), Math.sin(dd)], dv = [Math.sin(dd), Math.cos(dd)], ex = X(0), ey = Y(0), sym = vl.length ? '#111' : ink, hal = vl.length ? '#fff' : bg;
  const strikeSym = () => { ctx.beginPath(); ctx.moveTo(ex - sk[0] * 16 * k, ey + sk[1] * 16 * k); ctx.lineTo(ex + sk[0] * 16 * k, ey - sk[1] * 16 * k); ctx.moveTo(ex, ey); ctx.lineTo(ex + dv[0] * 9 * k, ey - dv[1] * 9 * k); ctx.stroke(); };
  if (vl.length) { ctx.strokeStyle = hal; ctx.lineWidth = 5.5 * k; strikeSym(); }
  ctx.strokeStyle = sym; ctx.lineWidth = 2.5 * k; strikeSym();
  ctx.beginPath(); ctx.arc(ex, ey, 4.5 * k, 0, 7); ctx.fillStyle = hal; ctx.fill(); ctx.lineWidth = 2 * k; ctx.stroke();
  ctx.font = F(12, 600); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineWidth = 4 * k; ctx.strokeStyle = hal;
  const tx = ex + dv[0] * 14 * k + 2 * k, ty = ey - dv[1] * 14 * k; ctx.strokeText(String(Math.round(+S.dip)), tx, ty); ctx.fillStyle = sym; ctx.fillText(String(Math.round(+S.dip)), tx, ty);
  if (!o.export) {
    const box = (x, y, w, h) => { if (!vl.length) return; ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fillRect(x, y, w, h); };
    box(W - 44, 8, 36, 50); ctx.fillStyle = vl.length ? '#111' : ink; ctx.beginPath(); ctx.moveTo(W - 26, 16); ctx.lineTo(W - 33, 36); ctx.lineTo(W - 26, 31); ctx.lineTo(W - 19, 36); ctx.closePath(); ctx.fill();
    ctx.font = F(12, 600); ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText('N', W - 26, 39);
    const nice = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000].find(v => v * sc > 70) || 20000, lab = nice >= 1000 ? nice / 1000 + ' km' : nice + ' m';
    box(W - 30 - nice * sc, Hh - 40, nice * sc + 20, 34); ctx.fillStyle = vl.length ? '#111' : ink; ctx.fillRect(W - 20 - nice * sc, Hh - 18, nice * sc, 3); ctx.textBaseline = 'bottom'; ctx.fillText(lab, W - 20 - nice * sc / 2, Hh - 21);
    if (GV && S.mapCont !== false) { box(4, Hh - 22, 60, 18); ctx.textAlign = 'left'; ctx.fillStyle = vl.length ? '#333' : mut; ctx.font = F(11); ctx.fillText(`${SHADE.ci} m`, 10, Hh - 8); }
  }
  return { grid };
}
let MAPRAF = 0; function drawMapSoon() { if (!MAPRAF) MAPRAF = requestAnimationFrame(() => { MAPRAF = 0; drawMap(); }); }
function mapHint() { return MAPMODE === 'acc' ? tr('accClick') : S.pm === 'fix' ? tr('mapHint') : ''; }
function showAt(x, y) { const z = GV ? DEM.zAt(GV, x, y) : NaN, ll = llOf(x, y); $('mapinfo').textContent = tr('mapAt', { e: fmt(G.E + x, 1), n: fmt(G.N + y, 1), lat: dms(ll.lat, true), lon: dms(ll.lon, false), z: Number.isFinite(z) ? fmt(z, 1) : '–' }); }
let MAPMODE = '';
function mapClick(x, y) {
  if (MAPMODE === 'acc') { MAPMODE = ''; push(); S.accE = r2(G.E + x); S.accN = r2(G.N + y); S.trk = true; renderInputs(); run(); return; }
  if (S.pm !== 'fix' || !S.holes[S.sel]) return;
  push(); const H = S.holes[S.sel], E = G.E + x, N = G.N + y, ll = DH.utm2ll(E, N, G.zone, G.south); H.pe = r2(E); H.pn = r2(N); H.plat = ll.lat.toFixed(6); H.plon = ll.lon.toFixed(6); H.pz = GV ? '' : (H.pz === '' ? S.z0 : H.pz); renderHoles(); run();
}
function wireMap(cv) {
  let drag = null;
  const pos = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const ground = (mx, my) => [MAPTF.cx + (mx - MAPTF.W / 2) / MAPTF.sc, MAPTF.cy - (my - MAPTF.Hh / 2) / MAPTF.sc];
  cv.addEventListener('pointerdown', e => { if (!MAPTF) return; const [mx, my] = pos(e); drag = { mx, my, cx: MAPTF.cx, cy: MAPTF.cy, moved: false }; try { cv.setPointerCapture(e.pointerId); } catch (er) {} });
  cv.addEventListener('pointermove', e => { if (!MAPTF) return; const [mx, my] = pos(e);
    if (drag && (drag.moved || Math.hypot(mx - drag.mx, my - drag.my) > 4)) { drag.moved = true; cv.style.cursor = 'grabbing'; MAPV = { cx: drag.cx - (mx - drag.mx) / MAPTF.sc, cy: drag.cy + (my - drag.my) / MAPTF.sc, sc: MAPTF.sc }; drawMapSoon(); return; }
    showAt(...ground(mx, my)); });
  cv.addEventListener('pointerup', e => { cv.style.cursor = ''; const d = drag; drag = null; if (d && !d.moved && MAPTF) { const [mx, my] = pos(e); mapClick(...ground(mx, my)); } });
  cv.addEventListener('pointercancel', () => { drag = null; cv.style.cursor = ''; });
  cv.addEventListener('pointerleave', () => { if (!drag) $('mapinfo').textContent = mapHint(); });
  cv.addEventListener('wheel', e => { if (!MAPTF) return; e.preventDefault(); const [mx, my] = pos(e), [gx, gy] = ground(mx, my), f = Math.exp(-Math.max(-300, Math.min(300, e.deltaY)) * 0.002), sc = Math.min(500, Math.max(0.0005, MAPTF.sc * f));
    MAPV = { sc, cx: gx - (mx - MAPTF.W / 2) / sc, cy: gy + (my - MAPTF.Hh / 2) / sc }; drawMapSoon(); }, { passive: false });
}
function drawMap() {
  const box = $('fig'), W = box.clientWidth || 700, Hh = box.clientHeight || 500, dpr = window.devicePixelRatio || 1;
  let cv = box.querySelector('canvas.map'); if (!cv) { box.innerHTML = '<canvas class="map" role="img"></canvas>'; cv = box.firstChild; wireMap(cv); }
  cv.setAttribute('aria-label', tr('fvMap'));
  const pw = Math.round(W * dpr), ph = Math.round(Hh * dpr); if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
  const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const V = MAPV || fitView(W, Hh, false); MAPTF = { cx: V.cx, cy: V.cy, sc: V.sc, W, Hh };
  renderMap(ctx, W, Hh, V, {});
  const sel = RES[S.sel], vl = visLayers();
  $('cap').textContent = tr('capMap') + (sel && sel.opt && S.pm === 'opt' ? tr('capMapOpt') : '') + (vl.length ? tr('capMapImg', { l: vl.map(L => L.name).reverse().join('; ') }) : '') + tr('capMapNav');
  if (!$('mapinfo').textContent) $('mapinfo').textContent = mapHint();
}

/* ================= map export: framed PNG and GeoTIFF ================= */
const fileBase = () => (S.name || 'drilling_plan').replace(/[^\p{L}\p{N}_-]+/gu, '_');
function ensureMapView() { if (S.fv !== 'map') { S.fv = 'map'; renderInputs(); run(); } if (!MAPTF) drawMap(); return MAPTF; }
async function exportMapPNG() {
  compute(); if (!G.ok) return; const T = ensureMapView(); if (!T) return;
  const size = { a4: [3508, 2480, 'A4'], a3: [4961, 3508, 'A3'], a4p: [2480, 3508, 'A4'] }[S.expSize] || [3508, 2480, 'A4'], [PW, PH, paper] = size, u = Math.min(PW, PH) / 2480;
  const cv = document.createElement('canvas'); cv.width = PW; cv.height = PH; const ctx = cv.getContext('2d');
  const ink = '#111111', mut = '#555555', red = cssCol('--red'), yel = cssCol('--yel'), perc = '#8a8a8a', fz = 30 * u, k = fz / 12, FT = (s, w) => `${w ? w + ' ' : ''}${(s * u).toFixed(1)}px Archivo, "Noto Sans Arabic", sans-serif`;
  const rtl = LG === 'ar';
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, PW, PH);
  const M = 170 * u, top = 230 * u, FH = (PW > PH ? 560 : 760) * u, fx = M, fy = top, fw = PW - 2 * M, fh = PH - top - FH - 120 * u;
  // a standard scale that shows at least what is on the screen
  const need = Math.max((T.W / T.sc) / fw, (T.Hh / T.sc) / fh) * 300 / 0.0254;
  const N = [250, 500, 1000, 1500, 2000, 2500, 5000, 7500, 10000, 15000, 20000, 25000, 50000, 75000, 100000, 150000, 200000, 250000, 500000, 1000000].find(v => v >= need * 0.999) || Math.ceil(need / 1e5) * 1e5;
  const V = { cx: T.cx, cy: T.cy, sc: 1 / (N * 0.0254 / 300) };
  ctx.save(); ctx.translate(fx, fy); ctx.beginPath(); ctx.rect(0, 0, fw, fh); ctx.clip();
  const res = renderMap(ctx, fw, fh, V, { k, export: true, ink: '#111111', bg: '#ffffff' }); ctx.restore();
  ctx.strokeStyle = ink; ctx.lineWidth = 3 * u; ctx.strokeRect(fx, fy, fw, fh);
  // coordinate ticks and labels outside the frame
  if (res.grid) { ctx.font = FT(26); ctx.fillStyle = ink; ctx.lineWidth = 2 * u; const last = {};
    for (const t of res.grid.ticks) { const tw = ctx.measureText(t.text).width;
      if ((t.side === 'top' || t.side === 'bottom') && (t.p < 0 || t.p > fw)) continue; if ((t.side === 'left' || t.side === 'right') && (t.p < 0 || t.p > fh)) continue;
      if (last[t.side] !== undefined && Math.abs(t.p - last[t.side]) < tw + 30 * u) continue; last[t.side] = t.p;
      ctx.beginPath();
      if (t.side === 'top') { ctx.moveTo(fx + t.p, fy); ctx.lineTo(fx + t.p, fy - 18 * u); ctx.stroke(); ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(t.text, fx + t.p, fy - 24 * u); }
      else if (t.side === 'bottom') { ctx.moveTo(fx + t.p, fy + fh); ctx.lineTo(fx + t.p, fy + fh + 18 * u); ctx.stroke(); ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(t.text, fx + t.p, fy + fh + 24 * u); }
      else { const x0 = t.side === 'left' ? fx : fx + fw, d = t.side === 'left' ? -1 : 1; ctx.moveTo(x0, fy + t.p); ctx.lineTo(x0 + d * 18 * u, fy + t.p); ctx.stroke();
        ctx.save(); ctx.translate(x0 + d * 30 * u, fy + t.p); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.textBaseline = d < 0 ? 'bottom' : 'top'; ctx.fillText(t.text, 0, 0); ctx.restore(); } } }
  // title
  ctx.direction = rtl ? 'rtl' : 'ltr'; ctx.textAlign = rtl ? 'right' : 'left'; ctx.textBaseline = 'alphabetic'; const tX = rtl ? PW - M : M;
  ctx.fillStyle = ink; ctx.font = FT(62, 700); ctx.fillText(`${S.name || tr('xTitle')} — ${tr('expTitle')}`, tX, 105 * u);
  ctx.font = FT(30); ctx.fillStyle = mut; ctx.fillText(tr('expSub', { dip: fmt(+S.dip, 0), dd: fmt(+S.dd, 0), t: fmt(+S.t, 2), e: fmt(G.E, 1), n: fmt(G.N, 1), z: fmt(+S.z0, 1), h: S.vertical ? tr('vertical') : tr('tyI') }), tX, 155 * u);
  ctx.direction = 'ltr';
  // footer: legend | holes | scale, north, notes
  const y0 = fy + fh + 110 * u, colW = fw / 100, lx = fx, hx = fx + 31 * colW, sx = fx + 77 * colW, line = 44 * u;
  ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = ink; ctx.font = FT(32, 700); ctx.fillText(tr('expLeg'), lx, y0);
  const leg = []; const sym = (draw, label) => leg.push({ draw, label });
  sym((x, y) => { ctx.strokeStyle = ink; ctx.lineWidth = 6 * u; ctx.beginPath(); ctx.moveTo(x, y + 14 * u); ctx.lineTo(x + 40 * u, y - 14 * u); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 20 * u, y); ctx.lineTo(x + 31 * u, y + 13 * u); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 20 * u, y, 10 * u, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 4 * u; ctx.stroke(); }, tr('lgExp'));
  sym((x, y) => { ctx.fillStyle = ink; ctx.fillRect(x + 8 * u, y - 12 * u, 24 * u, 24 * u); }, tr('lgCol'));
  if (S.vertical) sym((x, y) => { ctx.strokeStyle = red; ctx.lineWidth = 5 * u; ctx.beginPath(); ctx.arc(x + 20 * u, y, 16 * u, 0, 7); ctx.stroke(); }, tr('lgVert'));
  else { sym((x, y) => { ctx.strokeStyle = '#555'; ctx.lineWidth = 5 * u; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 44 * u, y); ctx.stroke(); }, tr('lgTrace'));
    if (S.method !== 'perc') sym((x, y) => { ctx.strokeStyle = red; ctx.lineWidth = 11 * u; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 44 * u, y); ctx.stroke(); }, tr('lgCore')); }
  sym((x, y) => { ctx.strokeStyle = yel; ctx.lineWidth = 8 * u; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 44 * u, y); ctx.stroke(); }, tr('lgOut'));
  if (GV) sym((x, y) => { ctx.strokeStyle = yel; ctx.lineWidth = 4 * u; ctx.setLineDash([12 * u, 9 * u]); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 44 * u, y); ctx.stroke(); ctx.setLineDash([]); }, tr('lgFw'));
  const sel = RES[S.sel]; if (sel && sel.opt && S.pm === 'opt') sym((x, y) => { ctx.fillStyle = 'rgba(37,99,235,.7)'; ctx.fillRect(x, y - 10 * u, 18 * u, 20 * u); ctx.beginPath(); ctx.arc(x + 32 * u, y, 11 * u, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = ink; ctx.lineWidth = 3 * u; ctx.stroke(); }, tr('lgPads', { h: sel.name }));
  if (GV && S.mapCont !== false) sym((x, y) => { ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 2.5 * u; ctx.beginPath(); ctx.moveTo(x, y - 6 * u); ctx.bezierCurveTo(x + 15 * u, y - 16 * u, x + 30 * u, y + 4 * u, x + 44 * u, y - 6 * u); ctx.stroke(); ctx.lineWidth = 1.2 * u; ctx.beginPath(); ctx.moveTo(x, y + 8 * u); ctx.bezierCurveTo(x + 15 * u, y - 2 * u, x + 30 * u, y + 18 * u, x + 44 * u, y + 8 * u); ctx.stroke(); }, tr('lgCont', { c: SHADE.ci }));
  if (DRL && DRL.holes.length) sym((x, y) => { ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 5 * u; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 34 * u, y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 40 * u, y - 9 * u); ctx.lineTo(x + 49 * u, y); ctx.lineTo(x + 40 * u, y + 9 * u); ctx.lineTo(x + 31 * u, y); ctx.closePath(); ctx.fillStyle = '#1d4ed8'; ctx.fill(); }, tr('lgDrl'));
  if (trenchList().length) sym((x, y) => { ctx.strokeStyle = '#111'; ctx.lineWidth = 5 * u; ctx.beginPath(); ctx.moveTo(x + 4 * u, y + 10 * u); ctx.lineTo(x + 36 * u, y - 10 * u); ctx.stroke(); }, tr('lgTr'));
  if (TRK && TRK.paths && S.trk) sym((x, y) => { ctx.strokeStyle = '#c2410c'; ctx.lineWidth = 5 * u; ctx.setLineDash([16 * u, 9 * u]); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 44 * u, y); ctx.stroke(); ctx.setLineDash([]); }, tr('lgTrk', { g: +S.trkGrade || 12 }));
  if (FLOOD && S.flood) sym((x, y) => { ctx.fillStyle = 'rgba(90,160,255,.35)'; ctx.fillRect(x, y - 12 * u, 44 * u, 24 * u); ctx.fillStyle = '#1e64e6'; ctx.fillRect(x, y - 3 * u, 44 * u, 6 * u); }, tr('lgFlood', { a: +S.floodA || 5, b: +S.floodB || 15 }));
  VEC.filter(V => V.vis && vecLocal(V)).forEach(V => sym((x, y) => { if (V.role === 'excl') { ctx.fillStyle = 'rgba(220,38,38,.25)'; ctx.fillRect(x, y - 12 * u, 44 * u, 24 * u); ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3 * u; ctx.strokeRect(x, y - 12 * u, 44 * u, 24 * u); } else if (V.role === 'lic') { ctx.strokeStyle = '#15803d'; ctx.lineWidth = 4 * u; ctx.setLineDash([12 * u, 6 * u]); ctx.strokeRect(x, y - 12 * u, 44 * u, 24 * u); ctx.setLineDash([]); } else { ctx.strokeStyle = V.color; ctx.lineWidth = 4 * u; ctx.beginPath(); ctx.moveTo(x, y + 8 * u); ctx.lineTo(x + 20 * u, y - 8 * u); ctx.lineTo(x + 44 * u, y + 4 * u); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 20 * u, y - 8 * u, 7 * u, 0, 7); ctx.fillStyle = V.color; ctx.fill(); } }, `${tr('vr_' + V.role)}: ${V.name}${V.field ? ' (' + V.field + ')' : ''}`));
  visLayers().slice().reverse().forEach(L => sym((x, y) => { ctx.drawImage(L.canvas, L.w * 0.35, L.h * 0.35, L.w * 0.3, L.h * 0.3, x, y - 14 * u, 44 * u, 28 * u); ctx.strokeStyle = mut; ctx.lineWidth = 1.5 * u; ctx.strokeRect(x, y - 14 * u, 44 * u, 28 * u); }, `${tr(L.kind === 'sat' ? 'lSat' : 'lGeo')}: ${L.name}`));
  const maxLeg = Math.floor((FH - 40 * u) / line) - 1, two = leg.length > maxLeg, cwL = two ? 15 * colW : 30 * colW, fsL = two ? 22 : 26;
  leg.slice(0, two ? maxLeg * 2 : maxLeg).forEach((it, i) => { const c = two && i >= maxLeg ? 1 : 0, y = y0 + ((c ? i - maxLeg : i) + 1) * line + 6 * u, x0 = lx + c * cwL; it.draw(x0, y); ctx.fillStyle = ink; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = FT(fsL); let s = it.label; while (ctx.measureText(s).width > cwL - 70 * u && s.length > 4) s = s.slice(0, -2); if (s !== it.label) s += '…'; ctx.fillText(s, x0 + 60 * u, y); });
  // holes table
  const ok = RES.filter(r => r.ok), cols = [[tr('thHole'), r => r.name, 'l'], ['E', r => fmt(r.E, 1)], ['N', r => fmt(r.N, 1)], [tr('expElev'), r => fmt(r.elev, 1)], [tr('expDir'), r => S.vertical ? tr('vertical') : `${fmt(r.azR, 0)}° / −${fmt(r.inc, 0)}°`], [tr('expEoh'), r => fmt(r.eoh, 1)], [tr('expCore'), r => r.P.method === 'perc' ? (r.gammaOnly ? 'γ' : '–') : (r.windows || []).map(w => `${fmt(w[0], 1)}–${fmt(w[1], 1)}`).join(', ')]];
  ctx.font = FT(32, 700); ctx.textAlign = 'left'; ctx.fillStyle = ink; ctx.fillText(tr('expHoles'), hx, y0);
  const tw = 44 * colW, cw = [0.11, 0.16, 0.18, 0.11, 0.15, 0.11, 0.18].map(f => f * tw), rh = 38 * u, maxRows = Math.floor((FH - 90 * u) / rh) - 1;
  let cxp = hx; ctx.font = FT(23, 700); ctx.fillStyle = mut; cols.forEach((c, i) => { ctx.textAlign = c[2] === 'l' ? 'left' : 'right'; let s = c[0]; while (ctx.measureText(s).width > cw[i] - 8 * u && s.length > 3) s = s.slice(0, -2); ctx.fillText(s, c[2] === 'l' ? cxp : cxp + cw[i] - 6 * u, y0 + 50 * u); cxp += cw[i]; });
  ctx.strokeStyle = '#999'; ctx.lineWidth = 1.5 * u; ctx.beginPath(); ctx.moveTo(hx, y0 + 70 * u); ctx.lineTo(hx + tw, y0 + 70 * u); ctx.stroke();
  ctx.font = FT(24); ctx.fillStyle = ink;
  ok.slice(0, maxRows).forEach((r, j) => { let x = hx; const y = y0 + 70 * u + (j + 0.6) * rh; cols.forEach((c, i) => { ctx.textAlign = c[2] === 'l' ? 'left' : 'right'; ctx.fillText(String(c[1](r)), c[2] === 'l' ? x : x + cw[i] - 6 * u, y); x += cw[i]; }); });
  if (ok.length > maxRows) { ctx.textAlign = 'left'; ctx.fillStyle = mut; ctx.fillText(tr('expMore', { n: ok.length - maxRows }), hx, y0 + 70 * u + (maxRows + 0.6) * rh); }
  // north arrow, scale bar, notes
  const nx = sx + 40 * u, ny = y0 + 10 * u; ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(nx, ny - 20 * u); ctx.lineTo(nx - 22 * u, ny + 50 * u); ctx.lineTo(nx, ny + 34 * u); ctx.lineTo(nx + 22 * u, ny + 50 * u); ctx.closePath(); ctx.fill();
  ctx.font = FT(30, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText('N', nx, ny + 56 * u); ctx.font = FT(21); ctx.fillStyle = mut; ctx.fillText(tr('expGN'), nx, ny + 92 * u);
  const mpp = N * 0.0254 / 300, bx0 = sx + 110 * u, by = y0 + 30 * u, avail = (fx + fw - bx0 - 40 * u) * 0.95, barM = [5, 10, 20, 25, 50, 100, 200, 250, 500, 1000, 2000, 2500, 5000, 10000, 20000, 25000, 50000, 100000].filter(v => v / mpp <= avail).pop() || 5, bpx = barM / mpp;
  ctx.strokeStyle = ink; ctx.lineWidth = 2 * u; for (let i = 0; i < 4; i++) { ctx.fillStyle = i % 2 ? '#fff' : ink; ctx.fillRect(bx0 + i * bpx / 4, by, bpx / 4, 14 * u); } ctx.strokeRect(bx0, by, bpx, 14 * u);
  ctx.fillStyle = ink; ctx.font = FT(22); ctx.textAlign = 'center'; ctx.textBaseline = 'top'; const bl = v => v >= 1000 ? (v / 1000) + ' km' : v + ' m'; ctx.fillText('0', bx0, by + 20 * u); ctx.fillText(bl(barM / 2), bx0 + bpx / 2, by + 20 * u); ctx.fillText(bl(barM), bx0 + bpx, by + 20 * u);
  ctx.textAlign = 'left'; ctx.font = FT(24, 700); ctx.fillText(tr('expScale', { n: N.toLocaleString('en-US'), p: paper }), bx0, by + 58 * u);
  const notes = [tr('expCrs', { z: G.zone, h: G.south ? 'S' : 'N' }) + (res.grid ? ' · ' + tr('expGrid', { g: S.mapGrid === 'll' ? res.grid.label : res.grid.iv.toLocaleString('en-US') + ' m' }) : ''), tr('expFoot', { d: new Date().toISOString().slice(0, 10) })];
  ctx.font = FT(21); ctx.fillStyle = mut; let ly = by + 104 * u; const wrapW = fx + fw - sx - 10 * u;
  for (const n of notes) { const words = n.split(' '); let lineS = ''; for (const w of words) { const t = lineS ? lineS + ' ' + w : w; if (ctx.measureText(t).width > wrapW && lineS) { ctx.fillText(lineS, sx, ly); ly += 30 * u; lineS = w; } else lineS = t; } if (lineS) { ctx.fillText(lineS, sx, ly); ly += 30 * u; } ly += 6 * u; }
  const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
  download(blob, `${fileBase()}_map_${paper}_1-${N}.png`); toast(tr('pngDone'));
  return { N, PW, PH };
}
async function exportMapTIFF() {
  compute(); if (!G.ok) return; const T = ensureMapView(); if (!T) return;
  const ew = T.W / T.sc, eh = T.Hh / T.sc, vl = visLayers();
  let px = vl.length ? Math.min(...vl.map(L => L.px)) : GV ? GV.dx / 2 : ew / 2000; px = Math.min(px, Math.max(ew, eh) / 2000); px = Math.max(px, ew / 5000, eh / 5000, 0.05);
  const w = Math.max(1, Math.round(ew / px)), h = Math.max(1, Math.round(eh / px)), cv = document.createElement('canvas'); cv.width = w; cv.height = h; const ctx = cv.getContext('2d');
  renderMap(ctx, w, h, { cx: T.cx, cy: T.cy, sc: 1 / px }, { k: Math.max(1, Math.min(w, h) / 1000), export: true, noGrid: true, ink: '#111111', bg: '#ffffff' });
  const rgba = ctx.getImageData(0, 0, w, h).data, aff = [G.E + T.cx - w * px / 2, px, 0, G.N + T.cy + h * px / 2, 0, -px];
  const tif = await IMG.writeGeoTIFF(rgba, w, h, aff, (G.south ? 32700 : 32600) + G.zone, { software: 'Drill Hole Planner 2.6' });
  download(new Blob([tif], { type: 'image/tiff' }), `${fileBase()}_map_UTM${G.zone}${G.south ? 'S' : 'N'}.tif`); toast(tr('tifDone'));
  return { w, h, px, aff };
}

/* ================= 2.3: readings, trenches, parallel zones, deviation, Monte Carlo, field, drilled holes, GIS layers, exports ================= */
const PL = PLUS, RAD = Math.PI / 180;
const vadd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], vsub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], vdot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const numOk = v => v !== '' && v != null && Number.isFinite(+v);
// points of the pierce-point ellipse as (along strike, down dip) offsets, from the covariance axes of the simulation
function ellUV(mc, k = 48) { const A = mc.ellAxisA || [1, 0], B = mc.ellAxisB || [0, 1], out = []; for (let i = 0; i < k; i++) { const t = 2 * Math.PI * i / k, ca = mc.ellA * Math.cos(t), cb = mc.ellB * Math.sin(t); out.push([ca * A[0] + cb * B[0], ca * A[1] + cb * B[1]]); } return out; }
function ptAt(r, s) { return r.path ? PL.pathAt(r.path, s) : [r.C[0] + s * r.h[0], r.C[1] + s * r.h[1], r.C[2] + s * r.h[2]]; }

/* ---------- several dip readings ---------- */
function readings() { return String(S.readings || '').split(/\n/).map(l => l.trim()).filter(Boolean).map(l => { const v = l.split(/[\s,;/]+/).map(Number); return { dip: v[0], dd: v[1] }; }).filter(r => Number.isFinite(r.dip) && Number.isFinite(r.dd) && r.dip > 0 && r.dip <= 90); }
function readingsFit() { const L = readings(); if (L.length < 2) return null; const f = PL.fisherMean(L.map(r => ({ dip: r.dip, dd: r.dd }))); if (!f) return null; f.sugDip = Math.max(1, Math.ceil(f.a95)); f.sugDd = Math.max(1, Math.ceil(f.a95 / Math.max(0.2, Math.sin(f.dip * RAD)))); return f; }
function renderReadings() {
  const f = readingsFit(), el = $('rdout'); $('rd-use').disabled = !f;
  el.innerHTML = f ? tr('rdRes', { n: f.n, dip: fmt(f.dip, 1), dd: fmt(f.dd, 1), a: fmt(f.a95, 1), k: Number.isFinite(f.k) ? fmt(f.k, 0) : '∞', sd: fmt(f.sd, 1), mx: fmt(f.maxDev, 1), sd2: f.sugDip, sdd: f.sugDd }) : (readings().length === 1 ? tr('rdOne') : '');
}

/* ---------- trenches along strike ---------- */
let SM = null;
function trenchList() { if (!G.ok) return []; return (S.trenches || []).filter(t => [t.e, t.n, t.z, t.dip, t.dd].every(numOk)).map(t => ({ name: t.name, x: +t.e - G.E, y: +t.n - G.N, z: +t.z - (+S.z0), dip: +t.dip, dd: toGrid(+t.dd) })); }
function buildSM() { const L = trenchList(); SM = L.length ? PL.strikeModel([{ name: S.name || 'exposure', x: 0, y: 0, z: 0, dip: +S.dip, dd: toGrid(+S.dd) }, ...L], toGrid(+S.dd)) : null; }
const optShift = new WeakMap();
function shiftRes(r, A, Pl, L) {
  if (!r.ok) return r;
  const dd = P.dd * RAD, dh = [Math.sin(dd), Math.cos(dd), 0];
  r.Cl = r.C; r.Tl = r.T; r.C = vadd(r.C, A); r.T = vadd(r.T, A); r.zc = r.C[2]; r.D = r.D - A[2];
  r.xc = Math.hypot(r.C[0], r.C[1]); r.bearG = norm360(Math.atan2(r.C[0], r.C[1]) / RAD); r.secX = vdot(r.C, dh);
  r.frame = { A, dip: L.dip, dd: L.dd, P: Pl };
  if (r.opt) { let s = optShift.get(r.opt); if (!s) { s = Object.assign({}, r.opt, { xs: Float32Array.from(r.opt.xs, v => v + A[0]), ys: Float32Array.from(r.opt.ys, v => v + A[1]), top: r.opt.top.map(c => Object.assign({}, c, { C: vadd(c.C, A) })) }); optShift.set(r.opt, s); } r.opt = s; }
  return r;
}
function renderRows(id, list, fields, addLabel) {
  if (SUMM[id]) return listSummary(id, list);
  const L = S[list] || [];
  $(id).innerHTML = L.map((row, i) => `<div class="lrow">${fields.map(([f, lab, type, step]) => `<label>${tr(lab)}<input data-list="${list}" data-i="${i}" data-f="${f}" type="${type || 'number'}" ${type === 'text' ? 'dir="ltr"' : `step="${step || 'any'}"`} value="${esc(row[f] ?? '')}"></label>`).join('')}<button type="button" class="x" data-rmlist="${list}" data-i="${i}" aria-label="${esc(tr('del'))}">×</button></div>`).join('');
}

/* ---------- vector (GIS) layers ---------- */
let VEC = [], VSTAMP = 0, VERR = '';
const vmeta = V => ({ id: V.id, name: V.name, role: V.role, field: V.field, color: V.color, vis: V.vis, zone: V.zone, south: V.south, feats: V.feats, fmt: V.fmt, crs: V.crs });
function saveVec() { VSTAMP++; IDB.put('vectors', VEC.map(vmeta)); }
async function loadVecFiles(files) {
  geo(); if (!G.ok) { VERR = tr('badCoord'); renderVec(); return; }
  const all = [...files], ext = f => fext(f.name), base = f => fbase(f.name); VERR = ''; let added = 0;
  for (const f of all) {
    const e = ext(f); if (!['shp', 'kml', 'kmz', 'geojson', 'json', 'csv', 'txt', 'dxf'].includes(e)) continue;
    try {
      let feats, crs = null, fmtName = e.toUpperCase();
      if (e === 'shp') { const side = n => all.find(g => base(g) === base(f) && ext(g) === n); const dbf = side('dbf'), prj = side('prj');
        feats = PL.readSHP(await f.arrayBuffer(), dbf ? await dbf.arrayBuffer() : null); crs = prj ? IMG.crsFromWkt(await prj.text()) : null; fmtName = 'Shapefile'; if (!crs) crs = imgCrsSel(); }
      else if (e === 'kml' || e === 'kmz') { let t; if (e === 'kmz') { const z = await IMG.unzip(await f.arrayBuffer()), kn = [...z.keys()].find(n => /\.kml$/i.test(n)); t = new TextDecoder().decode(await z.get(kn)()); } else t = await f.text(); feats = PL.fromKML(t); crs = { kind: 'geo' }; }
      else if (e === 'geojson' || e === 'json') { const o = JSON.parse(await f.text()); feats = PL.fromGeoJSON(o); const c0 = feats.length ? (feats[0].type === 'Polygon' ? feats[0].coords[0][0] : feats[0].coords[0]) : [0, 0]; crs = Math.abs(c0[0]) <= 180 && Math.abs(c0[1]) <= 90 ? { kind: 'geo' } : imgCrsSel(); fmtName = 'GeoJSON'; }
      else if (e === 'dxf') { feats = PL.readDXF(await f.text()); crs = imgCrsSel(); fmtName = 'DXF'; }
      else { const o = PL.fromCSV(await f.text()); feats = o.features; crs = o.geoGuess ? { kind: 'geo' } : imgCrsSel(); fmtName = 'CSV'; }
      if (!feats.length) throw new Error(tr('vecEmpty'));
      const T = IMG.localFrom(crs, G), cv = p => { const q = T(p[0], p[1]); return [r2(G.E + q[0]), r2(G.N + q[1])]; };
      const out = feats.map(F => ({ type: F.type, props: F.props, coords: F.type === 'Polygon' ? F.coords.map(r => r.map(cv)) : F.coords.map(cv) }));
      const num = Object.keys(out.find(F => F.type === 'Point')?.props || {}).find(k => out.some(F => typeof F.props[k] === 'number')) || '';
      const isPoly = out.every(F => F.type === 'Polygon');
      VEC.push({ id: 'V' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: f.name, role: isPoly && /licen|concess|permit|رخص|امتياز/i.test(f.name) ? 'lic' : isPoly && /exclu|protect|forbid|محظ|محمي/i.test(f.name) ? 'excl' : 'info', field: num, color: ['#1d4ed8', '#7c3aed', '#0f766e', '#b45309', '#be123c'][VEC.length % 5], vis: true, zone: G.zone, south: G.south, feats: out, fmt: fmtName, crs: crs ? DEM.crsName(crs) : '' });
      added++;
    } catch (err) { VERR = tr('imgErr', { f: f.name, e: err && err.message || String(err) }); }
  }
  if (added) { saveVec(); toast(tr('vecLoaded')); S.fv = 'map'; }
  renderInputs(); run();
}
function renderVec() {
  $('vlayers').innerHTML = VEC.map((V, k) => { const n = V.feats.length, ty = [...new Set(V.feats.map(F => F.type))].map(t => tr('vt' + t)).join(', ');
    const fields = [...new Set(V.feats.filter(F => F.type === 'Point').flatMap(F => Object.keys(F.props).filter(q => typeof F.props[q] === 'number')))];
    return `<div class="lay"><input type="checkbox" data-vv="${k}" ${V.vis ? 'checked' : ''} aria-label="${esc(tr('lVis'))}"><div class="nm"><span class="badge">${tr('vGis')}</span>${esc(V.name)}<small>${esc(V.fmt)} · ${esc(V.crs)} · ${n} ${esc(ty)}${V.zone !== G.zone ? ' · ' + esc(tr('lZone')) : ''}</small></div><div class="bt"><button type="button" data-vdel="${k}">${tr('del')}</button></div>
<div style="grid-column:2/4;display:flex;gap:10px;flex-wrap:wrap;align-items:center"><label class="inl">${tr('vRole')}<select data-vrole="${k}">${['info', 'lic', 'excl'].map(r => `<option value="${r}"${V.role === r ? ' selected' : ''}>${tr('vr_' + r)}</option>`).join('')}</select></label>${fields.length ? `<label class="inl">${tr('vField')}<select data-vfield="${k}"><option value="">–</option>${fields.map(q => `<option${q === V.field ? ' selected' : ''}>${esc(q)}</option>`).join('')}</select></label>` : ''}<label class="inl">${tr('vColor')}<input type="color" data-vcol="${k}" value="${V.color}" style="width:44px;min-height:30px;padding:0"></label></div></div>`; }).join('');
  if (VERR) $('imgmsg').innerHTML += `<li class="e">${esc(VERR)}</li>`;
}
function vecLocal(V) { if (!G.ok || V.zone !== G.zone || !!V.south !== !!G.south) return null; const f = p => [p[0] - G.E, p[1] - G.N]; return V.feats.map(F => ({ type: F.type, props: F.props, coords: F.type === 'Polygon' ? F.coords.map(r => r.map(f)) : F.coords.map(f) })); }
let ZONECHK = null, ZKEY = '';
function zoneCheck() { // (x, y) -> '' | 'lic' | 'excl'
  const key = [VSTAMP, G.E, G.N].join(); if (ZKEY === key) return ZONECHK; ZKEY = key;
  const lic = [], ex = []; for (const V of VEC) { if (V.role === 'info') continue; const L = vecLocal(V); if (!L) continue; for (const F of L) if (F.type === 'Polygon') (V.role === 'lic' ? lic : ex).push(F.coords); }
  ZONECHK = lic.length || ex.length ? (x, y) => (lic.length && !lic.some(r => PL.inPolygon(x, y, r))) ? 'lic' : ex.some(r => PL.inPolygon(x, y, r)) ? 'excl' : '' : null;
  return ZONECHK;
}

/* ---------- drainage, tracks ---------- */
let FLOOD = null, FLKEY = '';
function floodModel() { if (!S.flood || !GV) return null; const key = [GSTAMP, G.E, G.N, +S.floodA, +S.floodB].join(); if (FLKEY !== key) { FLOOD = PL.drainage(GV, (+S.floodA || 5) * 1e4, +S.floodB || 15); FLOOD.g = { x0: GV.x0, y0: GV.y0, dx: GV.dx, nx: GV.nx, ny: GV.ny }; FLKEY = key; } return FLOOD; }
function siteOkFn() {
  const fl = floodModel(), zc = zoneCheck(); if (!fl && !zc) return null;
  return (x, y) => { if (fl) { const d = fl.at(x, y); if (Number.isFinite(d) && d <= fl.buffer) return false; } if (zc && zc(x, y)) return false; return true; };
}
function rigOkFn() { const mx = +S.rigMax, mi = +S.rigMinInc; if (!(mx > 0) && !(mi > 0)) return null; return r => (!(mx > 0) || r.eoh <= mx) && (S.vertical || !(mi > 0) || r.inc >= mi - 1e-9); }
let TRK = null, TRKKEY = '';
function trackModel() {
  if (!S.trk || !GV || !G.ok) return null; if (!numOk(S.accE) || !numOk(S.accN)) return { err: 'noAcc' };
  const ax = +S.accE - G.E, ay = +S.accN - G.N, ok = RES.filter(r => r.ok), goals = ok.map(r => [r.C[0], r.C[1]]);
  const key = JSON.stringify([GSTAMP, G.E, G.N, ax, ay, goals.map(g => g.map(Math.round)), +S.trkGrade, VSTAMP]);
  if (key !== TRKKEY) { const zc = zoneCheck(); TRK = PL.tracks(GV, [ax, ay], goals, { maxGrade: +S.trkGrade || 12, blocked: zc ? (x, y) => zc(x, y) === 'excl' : null }); TRK.names = ok.map(r => r.name); TRK.acc = [ax, ay]; TRKKEY = key; }
  return TRK;
}

/* ---------- per hole: deviation, Monte Carlo, extras, warnings ---------- */
const mcCache = new Map();
function mcFor(r, Pk) {
  const F = r.frame, Cl = r.Cl || r.C;
  const d = { C: Cl, az: r.azG, inc: r.inc, vertical: !!S.vertical, lift: r.lift, drift: r.drift, eoh: r.eoh, coreFrom: r.coreFrom, coreTo: r.coreTo, windows: r.windows };
  const s = { dip: F.dip, dd: F.dd, t: Pk.t, haloIn: r.fwSide ? Pk.haloFW : Pk.haloHW, haloOut: r.fwSide ? Pk.haloHW : Pk.haloFW };
  const u = { sDip: (+S.dDip || 0) / 2, sDD: (+S.dDd || 0) / 2, sT: (+S.dT || 0) / 200, sXY: (+S.dXY || 0) / 2, sZ: (+S.dZ || 0) / 2, sDev: (+S.devR || 0) / 2 };
  const key = JSON.stringify([d, s, u, +S.mcN, +S.mcConf]); let m = mcCache.get(key);
  if (!m) { m = PL.monteCarlo(d, s, u, { n: +S.mcN || 1000, seed: PL.hash(key), conf: (+S.mcConf || 90) / 100 }); mcCache.set(key, m); if (mcCache.size > 400) mcCache.delete(mcCache.keys().next().value); }
  return m;
}
function extraOpts(Pk) { return { overburden: +S.ovb || 0, cCasing: +S.cCas || 0, gamma: !!S.gamma, cGamma: +S.cGamma || 0, sCore: +S.sCore || 0, sPerc: +S.sPerc || 0, qaqc: +S.qaqc || 0, cAssay: +S.cAssay || 0, rPerc: +S.rPerc || 0, rCore: +S.rCore || 0, shifts: +S.shifts || 1, move: +S.move || 0, nqFrom: +S.nqFrom || 0, cCore: Pk.cCore, cCoreNQ: +S.cCoreNQ || 0, water: +S.water || 0, method: Pk.method, tailPerc: Pk.tailMethod !== 'core' }; }
function postHole(r, Pk) {
  if (!r.ok) return;
  if (!r.frame) r.frame = { A: [0, 0, 0], dip: Pk.dip, dd: Pk.dd, P: Pk };
  const F = r.frame, Pl = F.P, A = F.A, Cl = r.Cl || r.C;
  r.lift = S.vertical ? 0 : +S.lift || 0; r.drift = S.vertical ? 0 : +S.drift || 0; r.az0 = r.azG; r.inc0 = r.inc; r.path = null; r.pathL = null;
  if (!S.vertical && (r.lift || r.drift)) {
    const n = DH.normal(F.dip, F.dd);
    if (S.aim) { const a = PL.aimCurved(Cl, r.Tl || vsub(r.T, A), n, r.azG, r.inc, r.lift, r.drift, r.eoh); if (a && a.miss < 0.5) { r.az0 = a.az; r.inc0 = a.inc; r.aimed = true; } else r.warn.push({ k: 'aimFail' }); }
    const pathL = PL.curvedPath(Cl, r.az0, r.inc0, r.lift, r.drift, Math.max(r.eoh * 1.6, r.eoh + 40), 2), w = PL.windowsOnPath(Pl, r, pathL);
    if (Number.isFinite(w.entry)) { Object.assign(r, { entry: w.entry, exit: w.exit, lc: w.exit - w.entry, beta: w.beta, haloInL: w.haloInL, haloOutL: w.haloOutL, zoneHits: w.hits, zoneWins: w.wins.map(x => x.slice()) }); DH.finish(Pk, r, w.wins); }
    else r.warn.push({ k: 'devMiss' });
    r.pathL = pathL; r.path = pathL.map(st => ({ s: st.s, p: vadd(st.p, A) })); r.azG = r.az0; r.inc = r.inc0;
    const e = ptAt(r, r.entry), x = ptAt(r, r.exit), eo = ptAt(r, r.eoh); r.depthEntry = r.C[2] - e[2]; r.depthExit = r.C[2] - x[2]; r.depthEOH = r.C[2] - eo[2];
  }
  r.mc = null;
  if (S.mc) {
    r.mc = mcFor(r, Pk);
    if (S.mcWin && Number.isFinite(r.mc.winLo)) { const m = +S.margin || 0, wins = [[Math.max(0, r.mc.winLo - m), r.mc.winHi + m], ...(r.zoneWins || []).slice(1)]; DH.finish(Pk, r, wins); r.mcSized = true; if (r.path) { const eo = ptAt(r, r.eoh); r.depthEOH = r.C[2] - eo[2]; } }
    // every output reads the probabilities of the final design: windows and end of hole as they stand after any sizing
    r.mcF = r.mc.recheck(r.windows || [[r.coreFrom, r.coreTo]], r.eoh); r.mcCov = r.mcF.pInWindow;
    if (r.mcF.pHit < 0.8) r.warn.push({ k: 'mcLow', v: { p: Math.round(r.mcF.pHit * 100) } });
  }
  r.xmc = null;
  if (S.mc && Pk.xs && r.xs) { { const azG = (Math.atan2(r.h[0], r.h[1]) / RAD + 360) % 360, incG = Math.asin(Math.min(1, -r.h[2])) / RAD; const fm = PL.lensFanMC(Pk, [{ C: r.C, az: azG, inc: incG, eoh: r.eoh }], { n: Math.min(5000, +S.mcN || 1000), seed: 12345, r: Pk.xs.r, len: +S.xLen || 20, D: r.D, dDip: +S.dDip || 0, dDd: +S.dDd || 0, dXY: +S.dXY || 0, dZ: +S.dZ || 0, lift: +S.lift || 0, drift: +S.drift || 0, sDev: (+S.devR || 0) / 2 }); r.xmc = { pHit: fm.holes[0].p, d50: fm.holes[0].d50, d90: fm.holes[0].d90, rejected: fm.rejected, n: fm.n, len: +S.xLen || 20, r: Pk.xs.r }; } if (r.xmc.pHit < 0.5 && Math.abs(+r.H.off || 0) <= Pk.xs.r) r.warn.push({ k: 'xsLow', v: { p: Math.round(r.xmc.pHit * 100), d: r.xmc.d90 } }); }
  r.ex = PL.holeExtras(r, extraOpts(Pk));
  const cp = Math.max(+S.contMin || 0, r.coreTo * (+S.contPct || 0) / 100); r.contTo = r.coreTo + cp; if (r.mc && Number.isFinite(r.mc.exit95)) r.contTo = Math.max(r.contTo, r.mc.exit95 + r.haloOutL + (+S.margin || 0)); if (+S.rigMax > 0) r.contTo = Math.min(r.contTo, +S.rigMax);
  if (+S.rigMax > 0 && r.eoh > +S.rigMax) r.warn.push({ k: 'rigDepth', v: { d: r.eoh, m: +S.rigMax } });
  if (!S.vertical && +S.rigMinInc > 0 && r.inc < +S.rigMinInc - 1e-9) r.warn.push({ k: 'rigInc', v: { i: r.inc, m: +S.rigMinInc } });
  if (r.ex.belowWT > 0) r.warn.push({ k: 'waterPerc', v: { d: r.ex.belowWT } });
  const fl = floodModel(); if (fl) { const d = fl.at(r.C[0], r.C[1]); r.flood = d; if (Number.isFinite(d) && d <= fl.buffer) r.warn.push({ k: 'floodPad', v: { d, a: fl.area(r.C[0], r.C[1]) / 1e4 } }); }
  const zc = zoneCheck(); if (zc) { const z = zc(r.C[0], r.C[1]); if (z) r.warn.push({ k: z === 'lic' ? 'licOut' : 'exclIn' }); }
}

/* ---------- drilled holes: actual intercepts, structure update ---------- */
function surveysByHole() { const M = new Map(); for (const q of S.svRows || []) { if (!q || q.d === '' || q.az === '' || q.inc === '') continue; const h = String(q.hole ?? '').trim(), d = +q.d, az = +q.az, inc = Math.abs(+q.inc); if (!h || ![d, az, inc].every(Number.isFinite)) continue; if (!M.has(h)) M.set(h, []); M.get(h).push({ d, az: toGrid(az), inc }); } for (const a of M.values()) a.sort((x, y) => x.d - y.d); return M; }
let DRL = null;
function drilledModel() {
  DRL = null; if (!G.ok || !(S.drilled || []).length) return null;
  const sv = surveysByHole(), holes = [];
  for (const D of S.drilled) {
    if (![D.e, D.n, D.z].every(numOk)) continue;
    const C = [+D.e - G.E, +D.n - G.N, +D.z - (+S.z0)], survey = sv.get(D.name) || (numOk(D.az) && numOk(D.inc) ? [{ d: 0, az: toGrid(+D.az), inc: Math.abs(+D.inc) }] : null); if (!survey) continue;
    const from = +D.from, to = +D.to, L = Math.max(numOk(D.to) ? to : 0, numOk(D.eoh) ? +D.eoh : 0, ...survey.map(q => q.d), 30) + 5, path = PL.surveyPath(C, survey, L);
    const hw = numOk(D.from) && from > 0 ? PL.pathAt(path, from) : null, fw = numOk(D.to) && to > from ? PL.pathAt(path, to) : null;
    let nP = DH.normal(P.dip, P.dd), cP = 0; if (SM) { const q = hw || PL.pathAt(path, Math.min(L - 5, 50)), u = -(q[0] * -Math.cos(P.dd * RAD) + q[1] * Math.sin(P.dd * RAD)) * -1, Ls = SM(u); nP = DH.normal(Ls.dip, Ls.dd); cP = vdot(nP, Ls.A); }
    const sPred = PL.pathHit(path, nP, cP);
    holes.push({ name: D.name, C, path, hw, fw, from, to, eoh: L - 5, sPred, surveyed: sv.has(D.name), miss: !hw });
  }
  const pts = [[0, 0, 0], ...trenchList().map(t => [t.x, t.y, t.z]), ...holes.filter(h => h.hw).map(h => h.hw)];
  let fit = null;
  if (holes.some(h => h.hw)) {
    const sk = [-Math.cos(P.dd * RAD), Math.sin(P.dd * RAD), 0], us = pts.map(p => vdot(p, sk)), spread = Math.max(...us) - Math.min(...us);
    fit = pts.length >= 3 && spread > 10 ? PL.fitPlane(pts) : PL.fitPlane(pts, P.dd); fit.np = pts.length; fit.full = pts.length >= 3 && spread > 10;
    const ts = holes.filter(h => h.hw && h.fw).map(h => Math.abs(vdot(fit.n, vsub(h.fw, h.hw)))); fit.t = ts.length ? ts.reduce((a, b) => a + b, 0) / ts.length : NaN;
    const md = pts.slice(1).reduce((a, p) => a + Math.hypot(...p), 0) / Math.max(1, pts.length - 1);
    fit.sugDip = fit.full ? Math.max(2, Math.ceil(2 * Math.atan(fit.rms / Math.max(1, md)) / RAD)) : Math.max(2, Math.ceil(Math.abs(fit.dip - P.dip) / 2));
    holes.forEach(h => { if (h.hw) h.resid = vdot(fit.n, h.hw) - fit.c; });
  }
  DRL = { holes, fit }; return DRL;
}
function renderDrilled() {
  renderRows('drlist', 'drilled', [['name', 'hName', 'text'], ['e', 'hE', 'number', '0.1'], ['n', 'hN', 'number', '0.1'], ['z', 'drZ', 'number', '0.1'], ['az', 'drAz', 'number', '0.1'], ['inc', 'drInc', 'number', '0.1'], ['from', 'drFrom', 'number', '0.01'], ['to', 'drTo', 'number', '0.01'], ['eoh', 'drEoh', 'number', '0.1']]);
  const D = DRL, el = $('fitout'); if (!D || !D.holes.length) { el.innerHTML = ''; return; }
  const m = tr('m'), f = D.fit;
  let h = `<div class="fitbox"><table><thead><tr><th>${tr('thHole')}</th><th>${tr('drFrom')}</th><th>${tr('drPred')}</th><th>${tr('drDiff')}</th><th>${tr('drVert')}</th>${(S.assays || []).length ? `<th>${esc(asLabel())}</th>` : ''}</tr></thead><tbody>`;
  for (const q of D.holes) { const diff = q.from - q.sPred, vd = q.hw && Number.isFinite(q.sPred) ? (PL.pathAt(q.path, q.sPred)[2] - q.hw[2]) : NaN;
    h += `<tr><td>${esc(q.name)}${q.surveyed ? ' ✓' : ''}</td><td class="n">${q.hw ? fmt(q.from, 1) : tr('drMissed')}</td><td class="n">${fmt(q.sPred, 1)}</td><td class="n">${q.hw ? (diff > 0 ? '+' : '') + fmt(diff, 1) : '–'}</td><td class="n">${Number.isFinite(vd) ? (vd > 0 ? '+' : '') + fmt(vd, 1) : '–'}</td>${(S.assays || []).length ? `<td class="n">${fmt(assayAvg(q.name, q.from, q.to), 2)}</td>` : ''}</tr>`; }
  h += `</tbody></table>`;
  if (f) h += `<p style="margin:10px 0 4px"><b>${tr('fitH')}</b></p><p class="note">${tr(f.full ? 'fitFull' : 'fitDip', { n: f.np })}</p><table><tbody>
<tr><td>${tr('dip')}</td><td class="n">${fmt(+S.dip, 1)}°</td><td class="n"><b>${fmt(f.dip, 1)}°</b></td></tr>
<tr><td>${tr('dd')}</td><td class="n">${fmt(+S.dd, 1)}°</td><td class="n"><b>${fmt(norm360(fromGrid(f.dd)), 1)}°</b></td></tr>
<tr><td>${tr('t')}</td><td class="n">${fmt(+S.t, 2)} ${m}</td><td class="n"><b>${Number.isFinite(f.t) ? fmt(f.t, 2) + ' ' + m : '–'}</b></td></tr>
<tr><td>${tr('fitRms')}</td><td></td><td class="n">${f.full ? fmt(f.rms, 2) + ' ' + m : '–'}</td></tr>
<tr><td>${tr('dDip')}</td><td class="n">±${fmt(+S.dDip, 0)}°</td><td class="n"><b>±${f.sugDip}°</b></td></tr></tbody></table>
<div class="row" style="margin-top:8px"><button type="button" class="pri" id="fit-apply">${tr('fitApply')}</button></div>`;
  el.innerHTML = h + '</div>';
}

/* ---------- long section ---------- */
function drawLong() {
  const box = $('fig'), W = box.clientWidth || 700, Hh = box.clientHeight || 500, ok = RES.filter(r => r.ok), z0 = +S.z0;
  const dd = P.dd * RAD, sk = [-Math.cos(dd), Math.sin(dd), 0], U = X => -vdot(X, sk);   // screen right = dip direction + 90
  const dipR = (+S.dip) * RAD, pts = [[0, z0]];
  ok.forEach(r => { pts.push([U(r.T), z0 + r.T[2]]); if (r.mc && r.mc.pierce0) pts.push([U(r.T) + r.mc.ellA, z0 + r.T[2] - r.mc.ellB * Math.sin(dipR)]); });
  const tl = trenchList(); tl.forEach(t => pts.push([U([t.x, t.y, 0]), z0 + t.z]));
  if (DRL) DRL.holes.forEach(h => { if (h.hw) pts.push([U(h.hw), z0 + h.hw[2]]); });
  let outc = [];
  if (GV) { const g = GV, nrm = DH.normal(+S.dip, P.dd), Fv = new Float32Array(g.nx * g.ny); for (let j = 0; j < g.ny; j++) for (let i = 0; i < g.nx; i++) { const z = g.z[j * g.nx + i]; Fv[j * g.nx + i] = Number.isFinite(z) ? nrm[0] * (g.x0 + i * g.dx) + nrm[1] * (g.y0 + j * g.dx) + nrm[2] * (z - z0) : NaN; }
    const st = Math.max(1, Math.round(Math.max(g.nx, g.ny) / 250)); for (const [p, q] of isoSegs(Fv, g.nx, g.ny, 0, st)) { const a = [g.x0 + p[0] * g.dx, g.y0 + p[1] * g.dx], b = [g.x0 + q[0] * g.dx, g.y0 + q[1] * g.dx], za = DEM.zAt(g, a[0], a[1]), zb = DEM.zAt(g, b[0], b[1]); if (Number.isFinite(za) && Number.isFinite(zb)) outc.push([[U([a[0], a[1], 0]), za], [U([b[0], b[1], 0]), zb]]); } }
  let u0 = Math.min(...pts.map(p => p[0])), u1 = Math.max(...pts.map(p => p[0])), e0 = Math.min(...pts.map(p => p[1])), e1 = Math.max(...pts.map(p => p[1]));
  const span = Math.max(u1 - u0, e1 - e0, 60); u0 -= span * 0.15; u1 += span * 0.15; e1 += span * 0.12; e0 -= span * 0.1;
  const pl = 56, pr = 14, pt = 26, pb = 34, sc = Math.min((W - pl - pr) / (u1 - u0), (Hh - pt - pb) / (e1 - e0)), ox = pl + ((W - pl - pr) - sc * (u1 - u0)) / 2;
  const X = u => ox + (u - u0) * sc, Y = e => pt + (e1 - e) * sc;
  let s = `<svg viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(tr('fvLong'))}"><rect x="0" y="0" width="${W}" height="${Hh}" fill="var(--bg)"/>`;
  // grid of pierce-point spacing (in the plane: along strike sp, down dip sp -> vertical sp·sin dip)
  const sp = +S.lsGrid; if (sp > 0) { const dv = sp * Math.sin(dipR); s += '<g stroke="var(--line)" stroke-width="1">'; for (let u = Math.ceil(u0 / sp) * sp; u <= u1; u += sp) s += `<line x1="${X(u)}" y1="${Y(e1)}" x2="${X(u)}" y2="${Y(e0)}"/>`; for (let e = z0 - Math.ceil((z0 - e1) / dv) * dv; e >= e0; e -= dv) s += `<line x1="${X(u0)}" y1="${Y(e)}" x2="${X(u1)}" y2="${Y(e)}"/>`; s += '</g>'; }
  // elevation axis
  const iv = [5, 10, 20, 25, 50, 100, 200, 250, 500].find(v => (e1 - e0) / v <= 8) || 1000; s += '<g font-size="11" fill="var(--mut)">';
  for (let e = Math.ceil(e0 / iv) * iv; e <= e1; e += iv) s += `<text x="${pl - 6}" y="${Y(e) + 4}" text-anchor="end">${e}</text><line x1="${pl - 3}" y1="${Y(e)}" x2="${pl}" y2="${Y(e)}" stroke="var(--mut)"/>`; s += '</g>';
  // outcrop / ground along the trace
  if (outc.length) { s += `<g stroke="var(--yel)" stroke-width="3" stroke-linecap="round">${outc.map(([a, b]) => `<line x1="${X(a[0]).toFixed(1)}" y1="${Y(a[1]).toFixed(1)}" x2="${X(b[0]).toFixed(1)}" y2="${Y(b[1]).toFixed(1)}"/>`).join('')}</g>`; }
  else { const tp = [[u0, z0], [0, z0], ...tl.map(t => [U([t.x, t.y, 0]), z0 + t.z]), [u1, null]].sort((a, b) => a[0] - b[0]); let last = z0; const ps = tp.map(p => { if (p[1] === null) p[1] = last; last = p[1]; return p; }); s += `<polyline points="${ps.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="var(--yel)" stroke-width="3"/>`; }
  // plunge of the ore shoot
  const rk = +S.plunge; if (rk > 0 && rk < 90) { const sg = S.plungeDir === 'm' ? -1 : 1, du = Math.cos(rk * RAD) * sg, de = -Math.sin(rk * RAD) * Math.sin(dipR), L = span * 3; s += `<line x1="${X(-du * L)}" y1="${Y(z0 - de * L)}" x2="${X(du * L)}" y2="${Y(z0 + de * L)}" stroke="var(--red)" stroke-width="1.6" stroke-dasharray="8 5"/><text x="${X(du * span * 0.45) + 6}" y="${Y(z0 + de * span * 0.45)}" fill="var(--red)" font-size="12">${tr('lsPlunge', { r: rk })}</text>`; }
  // planned pierce points with the probability ellipse
  const sel = RES[S.sel];
  ok.forEach(r => { const u = U(r.T), e = z0 + r.T[2], isSel = r === sel;
    if (r.mc && r.mc.ellA > 0) s += `<path d="${ellUV(r.mc).map((q, i) => (i ? 'L' : 'M') + X(u + q[0]).toFixed(1) + ' ' + Y(e - q[1] * Math.sin(dipR)).toFixed(1)).join('')}Z" fill="var(--red)" fill-opacity=".08" stroke="var(--red)" stroke-width="1" stroke-dasharray="4 3"/>`;
    s += `<circle cx="${X(u)}" cy="${Y(e)}" r="${isSel ? 6.5 : 5}" fill="${isSel ? 'var(--red)' : 'var(--bg)'}" stroke="var(--ink)" stroke-width="1.6"/><text x="${X(u) + 9}" y="${Y(e) - 7}" font-size="12" font-weight="${isSel ? 700 : 400}">${esc(r.name)}</text>`; });
  // drilled holes
  if (DRL) DRL.holes.forEach(h => { if (!h.hw) return; const u = U(h.hw), e = z0 + h.hw[2]; s += `<path d="M${X(u)} ${Y(e) - 7}L${X(u) + 7} ${Y(e)}L${X(u)} ${Y(e) + 7}L${X(u) - 7} ${Y(e)}Z" fill="#1d4ed8" stroke="#fff" stroke-width="1"/><text x="${X(u) + 9}" y="${Y(e) + 15}" font-size="12" fill="#1d4ed8">${esc(h.name)}${(() => { const v = assayAvg(h.name, h.from, h.to); return Number.isFinite(v) ? ` · ${esc(asLabel())} ${fmt(v, 2)}` : ''; })()}</text>`; });
  // trenches and exposure
  tl.forEach(t => { const u = U([t.x, t.y, 0]), e = z0 + t.z; s += `<rect x="${X(u) - 5}" y="${Y(e) - 5}" width="10" height="10" fill="var(--yel)" stroke="var(--ink)"/><text x="${X(u)}" y="${Y(e) - 9}" text-anchor="middle" font-size="12">${esc(t.name || '')}</text>`; });
  s += `<circle cx="${X(0)}" cy="${Y(z0)}" r="5.5" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/><text x="${X(0)}" y="${Y(z0) - 10}" text-anchor="middle" font-size="12">${tr('exposure')}</text>`;
  // ends: bearings
  const bR = norm360(fromGrid(P.dd + 90)), bL = norm360(bR + 180);
  s += `<text x="${pl + 4}" y="${Hh - 10}" font-size="12" fill="var(--mut)">← ${fmt(bL, 0)}°</text><text x="${W - 14}" y="${Hh - 10}" font-size="12" fill="var(--mut)" text-anchor="end">${fmt(bR, 0)}° →</text>`;
  const nice = [5, 10, 20, 25, 50, 100, 200, 250, 500].find(v => v * sc > 60) || 1000; s += `<g transform="translate(${W / 2 - nice * sc / 2},${Hh - 12})"><line x1="0" y1="0" x2="${nice * sc}" y2="0" stroke="var(--ink)" stroke-width="3"/><text x="${nice * sc / 2}" y="-6" text-anchor="middle" font-size="12">${nice} m</text></g>`;
  if (S.lsGT) { const g = gtOverlay(X, Y, U, z0, u0, u1, e0, e1); s += g.svg; $('mapinfo').textContent = g.txt; }
  { const sg = xsSeg(); if (sg) { const a = [U(sg[0]), z0 + sg[0][2]], b = [U(sg[1]), z0 + sg[1][2]]; s += `<line x1="${X(a[0]).toFixed(1)}" y1="${Y(a[1]).toFixed(1)}" x2="${X(b[0]).toFixed(1)}" y2="${Y(b[1]).toFixed(1)}" stroke="${XSCOL}" stroke-width="2.4" stroke-dasharray="8 5"/><text x="${(X(b[0]) + 6).toFixed(1)}" y="${(Y(b[1]) - 4).toFixed(1)}" font-size="12" fill="${XSCOL}">${tr('xsLab', { p: fmt(XSI.X.plunge, 0) })}</text>`; } }
  s += `<text x="12" y="18" font-weight="600">${esc(S.name || '')} · ${tr('fvLong')}</text></svg>`;
  box.innerHTML = s;
  $('cap').textContent = tr('capLong', { a: fmt(bL, 0), b: fmt(bR, 0) }) + (sp > 0 ? tr('capLongGrid', { g: sp }) : '') + (S.mc ? tr('capLongMc', { c: +S.mcConf || 90 }) : '');
}

/* ---------- map overlays (drawn under the holes) ---------- */
function mapOverlays(ctx, X, Y, k, sc, o) {
  if (S.sfOn && SURF && SURF.f) { const [bx0, by0, bx1, by1] = SURF.box, pad = Math.max(20, 0.15 * Math.max(bx1 - bx0, by1 - by0)), n = 60, x0 = bx0 - pad, y0 = by0 - pad, dx = Math.max((bx1 - bx0 + 2 * pad) / n, (by1 - by0 + 2 * pad) / n), F = new Float32Array((n + 1) * (n + 1));
    for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const x = x0 + i * dx, y = y0 + j * dx; F[j * (n + 1) + i] = SURF.f.dmin(x, y) > 2.5 * SURF.spacing ? NaN : SURF.f(x, y); }
    const v = Array.from(F).filter(Number.isFinite), lo = Math.min(...v), hi = Math.max(...v), iv = [1, 2, 5, 10, 20, 25, 50, 100].find(q => (hi - lo) / q <= 12) || 200;
    ctx.save(); ctx.strokeStyle = '#c26a2e'; ctx.fillStyle = '#c26a2e'; ctx.font = `${11 * k}px sans-serif`;
    for (let L = Math.ceil(lo / iv) * iv; L <= hi; L += iv) { ctx.lineWidth = (Math.round(L / iv) % 5 === 0 ? 2 : 1.1) * k; ctx.beginPath(); let lab = null; for (const [p, q] of isoSegs(F, n + 1, n + 1, L, 1)) { ctx.moveTo(X(x0 + p[0] * dx), Y(y0 + p[1] * dx)); ctx.lineTo(X(x0 + q[0] * dx), Y(y0 + q[1] * dx)); if (!lab) lab = p; } ctx.stroke(); if (lab) ctx.fillText(fmt(+S.z0 + L, 0), X(x0 + lab[0] * dx) + 3, Y(y0 + lab[1] * dx) - 3); }
    ctx.restore(); }
  if (P && P.cf) { const n = P.cf.n, h0 = [n[1], -n[0]], L0 = Math.hypot(...h0) || 1, hz = h0.map(v => v / L0), c0 = P.cf.P, R0 = 500; ctx.save(); ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5 * k; ctx.setLineDash([5 * k, 4 * k]); ctx.beginPath(); ctx.moveTo(X(c0[0] - R0 * hz[0]), Y(c0[1] - R0 * hz[1])); ctx.lineTo(X(c0[0] + R0 * hz[0]), Y(c0[1] + R0 * hz[1])); ctx.stroke(); ctx.restore(); }
  if (XSI && XSI.X) { const Xs = XSI.X, a2 = (Xs.dd2 - 90) * RAD, sv = [Math.sin(a2), Math.cos(a2)], L = 400, pb = Xs.PB;
    ctx.save(); ctx.strokeStyle = XSCOL; ctx.lineWidth = 2 * k; ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(X(pb[0] - L * sv[0]), Y(pb[1] - L * sv[1])); ctx.lineTo(X(pb[0] + L * sv[0]), Y(pb[1] + L * sv[1])); ctx.stroke();
    const sg = xsSeg(); ctx.globalAlpha = 1; ctx.lineWidth = 3 * k; ctx.setLineDash([9 * k, 5 * k]); ctx.beginPath(); ctx.moveTo(X(sg[0][0]), Y(sg[0][1])); ctx.lineTo(X(sg[1][0]), Y(sg[1][1])); ctx.stroke(); ctx.setLineDash([]);
    const ang = Math.atan2(-(sg[1][1] - sg[0][1]), sg[1][0] - sg[0][0]), hx = X(sg[1][0]), hy = Y(sg[1][1]); ctx.fillStyle = XSCOL; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx - 12 * k * Math.cos(ang - 0.4), hy - 12 * k * Math.sin(ang - 0.4)); ctx.lineTo(hx - 12 * k * Math.cos(ang + 0.4), hy - 12 * k * Math.sin(ang + 0.4)); ctx.closePath(); ctx.fill();
    ctx.font = `${13 * k}px sans-serif`; ctx.textAlign = 'left'; ctx.direction = LG === 'ar' ? 'rtl' : 'ltr'; ctx.textAlign = LG === 'ar' ? 'right' : 'left'; const tx0 = LG === 'ar' ? hx - 8 * k : hx + 8 * k; ctx.fillText(tr('xsName'), tx0, hy + 2 * k); ctx.direction = 'ltr'; ctx.fillText(`${fmt(Xs.plunge, 0)}° → ${fmt(norm360(fromGrid(Xs.trend)), 0)}°`, LG === 'ar' ? tx0 - ctx.measureText(`${fmt(Xs.plunge, 0)}° → ${fmt(norm360(fromGrid(Xs.trend)), 0)}°`).width : tx0, hy + 18 * k); ctx.restore(); }
  const fl = floodModel();
  if (fl) { if (!fl.canvas) { const g = fl.g, cv = document.createElement('canvas'); cv.width = g.nx; cv.height = g.ny; const c = cv.getContext('2d'), im = c.createImageData(g.nx, g.ny);
      for (let j = 0; j < g.ny; j++) for (let i = 0; i < g.nx; i++) { const kk = j * g.nx + i, o2 = ((g.ny - 1 - j) * g.nx + i) * 4; if (fl.chan[kk]) { im.data[o2] = 30; im.data[o2 + 1] = 100; im.data[o2 + 2] = 230; im.data[o2 + 3] = 230; } else if (fl.dist[kk] <= fl.buffer) { im.data[o2] = 90; im.data[o2 + 1] = 160; im.data[o2 + 2] = 255; im.data[o2 + 3] = 70; } }
      c.putImageData(im, 0, 0); fl.canvas = cv; }
    const g = fl.g; ctx.imageSmoothingEnabled = false; ctx.drawImage(fl.canvas, X(g.x0 - g.dx / 2), Y(g.y0 + (g.ny - 0.5) * g.dx), g.nx * g.dx * sc, g.ny * g.dx * sc); ctx.imageSmoothingEnabled = true; }
  // GIS layers
  for (const V of VEC) { if (!V.vis) continue; const L = vecLocal(V); if (!L) continue; const col = V.color;
    let vals = null; if (V.field) { const v = L.filter(F => F.type === 'Point').map(F => +F.props[V.field]).filter(Number.isFinite).sort((a, b) => a - b); if (v.length) vals = [0.2, 0.4, 0.6, 0.8].map(q => v[Math.floor(q * (v.length - 1))]); }
    for (const F of L) {
      if (F.type === 'Polygon') { ctx.beginPath(); for (const r of F.coords) { r.forEach((p, i) => i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1]))); ctx.closePath(); }
        if (V.role === 'excl') { ctx.fillStyle = 'rgba(220,38,38,.18)'; ctx.fill('evenodd'); ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2 * k; ctx.setLineDash([]); ctx.stroke(); }
        else if (V.role === 'lic') { ctx.strokeStyle = '#15803d'; ctx.lineWidth = 2.5 * k; ctx.setLineDash([10 * k, 5 * k]); ctx.stroke(); ctx.setLineDash([]); }
        else { ctx.fillStyle = col + '22'; ctx.fill('evenodd'); ctx.strokeStyle = col; ctx.lineWidth = 1.5 * k; ctx.stroke(); } }
      else if (F.type === 'Line') { ctx.beginPath(); F.coords.forEach((p, i) => i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1]))); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4 * k; ctx.globalAlpha = .6; ctx.stroke(); ctx.globalAlpha = 1; ctx.strokeStyle = col; ctx.lineWidth = 2 * k; ctx.stroke(); }
      else { const p = F.coords[0], v = vals ? +F.props[V.field] : NaN; let c = col, rr = 4.5;
        if (vals && Number.isFinite(v)) { const cls = vals.filter(q => v > q).length; c = ['#2c7bb6', '#abd9e9', '#ffffbf', '#fdae61', '#d7191c'][cls]; rr = 3.5 + cls; }
        ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), rr * k, 0, 7); ctx.fillStyle = c; ctx.fill(); ctx.strokeStyle = '#222'; ctx.lineWidth = 1 * k; ctx.stroke(); } } }
  // trenches along strike
  for (const t of trenchList()) { const ddr = t.dd * RAD, skk = [-Math.cos(ddr), Math.sin(ddr)], dv = [Math.sin(ddr), Math.cos(ddr)], x = X(t.x), y = Y(t.y);
    ctx.strokeStyle = '#111'; ctx.lineWidth = 2.5 * k; ctx.beginPath(); ctx.moveTo(x - skk[0] * 12 * k, y + skk[1] * 12 * k); ctx.lineTo(x + skk[0] * 12 * k, y - skk[1] * 12 * k); ctx.moveTo(x, y); ctx.lineTo(x + dv[0] * 7 * k, y - dv[1] * 7 * k); ctx.stroke();
    ctx.font = `${11 * k}px Archivo, sans-serif`; ctx.fillStyle = '#111'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(`${t.name || ''} ${Math.round(t.dip)}`, x + 8 * k, y + 10 * k); }
  // access tracks
  const T = trackModel(); if (T && T.paths) { ctx.setLineDash([9 * k, 5 * k]); for (const pth of T.paths) { if (!pth) continue; ctx.beginPath(); pth.forEach((p, i) => i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1]))); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5 * k; ctx.stroke(); ctx.strokeStyle = '#c2410c'; ctx.lineWidth = 2.6 * k; ctx.stroke(); } ctx.setLineDash([]);
    const a = T.acc; ctx.beginPath(); ctx.moveTo(X(a[0]), Y(a[1]) - 9 * k); ctx.lineTo(X(a[0]) + 8 * k, Y(a[1]) + 6 * k); ctx.lineTo(X(a[0]) - 8 * k, Y(a[1]) + 6 * k); ctx.closePath(); ctx.fillStyle = '#c2410c'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5 * k; ctx.stroke(); }
  // drilled holes
  if (DRL) for (const h of DRL.holes) { ctx.beginPath(); h.path.forEach((st, i) => { if (st.s > h.eoh) return; i ? ctx.lineTo(X(st.p[0]), Y(st.p[1])) : ctx.moveTo(X(st.p[0]), Y(st.p[1])); }); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5 * k; ctx.stroke(); ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 2.5 * k; ctx.stroke();
    const c = h.C; ctx.beginPath(); ctx.arc(X(c[0]), Y(c[1]), 5 * k, 0, 7); ctx.fillStyle = '#1d4ed8'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5 * k; ctx.stroke();
    if (h.hw) { const x = X(h.hw[0]), y = Y(h.hw[1]); ctx.beginPath(); ctx.moveTo(x, y - 7 * k); ctx.lineTo(x + 7 * k, y); ctx.lineTo(x, y + 7 * k); ctx.lineTo(x - 7 * k, y); ctx.closePath(); ctx.fillStyle = '#1d4ed8'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.stroke(); }
    ctx.font = `600 ${11.5 * k}px Archivo, sans-serif`; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.lineWidth = 3.5 * k; ctx.strokeStyle = '#fff'; ctx.strokeText(h.name, X(c[0]) + 7 * k, Y(c[1]) + 4 * k); ctx.fillStyle = '#1d4ed8'; ctx.fillText(h.name, X(c[0]) + 7 * k, Y(c[1]) + 4 * k); }
  // probability ellipse at the pierce point of the selected hole
  const r = RES[S.sel]; if (r && r.ok && r.mc && r.mc.ellA > 0 && !o.export) { const ddr = (r.frame ? r.frame.dd : P.dd) * RAD, dipr = (r.frame ? r.frame.dip : +S.dip) * RAD, sk = [-Math.cos(ddr), Math.sin(ddr)], dh = [Math.sin(ddr), Math.cos(ddr)];
    ctx.save(); ctx.beginPath(); ellUV(r.mc).forEach((q, i) => { const E = r.T[0] + q[0] * sk[0] + q[1] * Math.cos(dipr) * dh[0], Nn = r.T[1] + q[0] * sk[1] + q[1] * Math.cos(dipr) * dh[1]; if (i) ctx.lineTo(X(E), Y(Nn)); else ctx.moveTo(X(E), Y(Nn)); }); ctx.closePath(); ctx.fillStyle = 'rgba(194,48,42,.10)'; ctx.fill(); ctx.setLineDash([4, 3]); ctx.strokeStyle = cssCol('--red'); ctx.lineWidth = 1.2; ctx.stroke(); ctx.setLineDash([]); ctx.restore(); }
}

/* ---------- driller instruction sheets ---------- */
function drillerHTML(list) {
  const m = tr('m'), today = new Date().toISOString().slice(0, 10), dir = LG === 'ar' ? 'rtl' : 'ltr', refN = tr(S.ref === 'true' ? 'tn' : S.ref === 'mag' ? 'mn' : 'gn');
  const rows = r => { const L = []; const add = (a, b, what) => L.push(`<tr><td class="n">${fmt(a, 1)}</td><td class="n">${fmt(b, 1)}</td><td>${what}</td></tr>`);
    if (+S.ovb > 0 && r.ex.casing > 0) add(0, r.ex.casing, tr('dsCasing'));
    for (const iv of r.log) add(iv.from, iv.to, `${iv.method === 'core' ? '<b>' + tr('core') + '</b>' : tr('perc')} — ${tr('dsExp')}: ${tr(iv.unit)}`);
    return L.join(''); };
  const sheet = r => { const az = S.vertical ? tr('vertical') : `${fmt(norm360(fromGrid(r.azG)), 1)}° (${refN})${S.ref !== 'mag' && +S.decl ? ` · ${fmt(norm360(fromGrid(r.azG) + (S.ref === 'true' ? -(+S.decl) : G.conv - (+S.decl))), 1)}° ${tr('mn')}` : ''}`;
    const nqN = +S.nqFrom > 0 && r.P.method !== 'perc' ? `<li>${tr('dsNQ', { d: fmt(+S.nqFrom, 0) })}</li>` : '';
    return `<section class="sheet"><h1>${tr('dsTitle')} — ${esc(r.name)}</h1><p class="sub">${esc(S.name || '')} · ${today}</p>
<table class="kv"><tr><th>${tr('collar')}</th><td>${fmt(r.E, 2)} E · ${fmt(r.N, 2)} N · UTM ${G.zone}${G.south ? 'S' : 'N'}<br>${r.lat.toFixed(6)}°, ${r.lon.toFixed(6)}° · ${tr('elev')} ${fmt(r.elev, 1)} ${m}</td></tr>
<tr><th>${tr('dsSetup')}</th><td><b>${az}</b>${S.vertical ? '' : ` · ${tr('xInc')} <b>−${fmt(r.inc, 1)}°</b>`}${r.aimed ? `<br><small>${tr('dsAimed', { l: fmt(r.lift, 1), d: fmt(r.drift, 1) })}</small>` : ''}</td></tr>
<tr><th>${tr('dsPlanned')}</th><td>${tr('eoh')} <b>${fmt(r.eoh, 1)} ${m}</b> · ${tr('zoneAt')} ${fmt(r.entry, 1)}–${fmt(r.exit, 1)} ${m} (${tr('zoneDepth', { a: fmt(r.depthEntry, 1), b: fmt(r.depthExit, 1) })})</td></tr>
${r.P.method === 'hybrid' ? `<tr><th>${tr('dsSwitch')}</th><td><b>${r.windows.map(w => fmt(w[0], 1) + '–' + fmt(w[1], 1) + ' ' + m).join(' · ')}</b></td></tr>` : ''}
${r.mc ? `<tr><th>${tr('mcH')}</th><td>${tr('mcHit')}: ${Math.round(MCF(r).pHit * 100)}%${r.P.method === 'hybrid' ? ` · ${tr(r.mcSized ? 'mcWinP2' : 'mcWinP')}: ${Math.round(MCF(r).pInWindow * 100)}% · ${tr('mcCont')}: ${Math.round(MCF(r).pContact * 100)}%` : ''}</td></tr>` : ''}</table>
<h2>${tr('dsLog')}</h2><table class="log"><thead><tr><th>${tr('xFrom')}</th><th>${tr('xTo')}</th><th>${tr('dsWork')}</th></tr></thead><tbody>${rows(r)}</tbody></table>
<h2>${tr('dsRules')}</h2><ul>
${r.P.method === 'hybrid' ? `<li>${tr('dsR1', { a: fmt(r.coreFrom, 1) })}</li><li><b>${tr('dsR2', { a: fmt(r.coreTo, 1), b: fmt(r.contTo, 1) })}</b></li>` : `<li>${tr(r.P.method === 'core' ? 'dsRc' : 'dsRp', { a: fmt(r.eoh, 1) })}</li><li><b>${tr('dsR2p', { a: fmt(r.coreTo, 1), b: fmt(r.contTo, 1) })}</b></li>`}
<li>${tr('dsR3')}</li>${nqN}
${S.gamma ? `<li>${tr('dsGamma')}</li>` : ''}
${+S.sCore > 0 || +S.sPerc > 0 ? `<li>${tr('dsSamp', { c: fmt(+S.sCore, 1), p: +S.sPerc > 0 ? fmt(+S.sPerc, 1) : '–', q: fmt(+S.qaqc, 0) })}</li>` : ''}
${r.ex.belowWT > 0 ? `<li>${tr('waterPerc', { d: fmt(r.ex.belowWT, 1) })}</li>` : ''}
${(r.warn || []).filter(w => ['floodPad', 'licOut', 'exclIn', 'rigDepth', 'rigInc'].includes(w.k)).map(w => `<li>${tr(w.k, fmtV(w.v))}</li>`).join('')}</ul>
<table class="sign"><tr><td>${tr('dsGeo')}<br><br>……………………</td><td>${tr('dsDriller')}<br><br>……………………</td><td>${tr('dsDate')}<br><br>……………………</td></tr></table></section>`; };
  return `<!DOCTYPE html><html lang="${LG}" dir="${dir}"><head><meta charset="utf-8"><title>${tr('dsTitle')}</title><style>
body{font:13px/1.45 Archivo,"Noto Sans Arabic",Arial,sans-serif;color:#111;margin:0}.sheet{padding:14mm 14mm;page-break-after:always}h1{font-size:20px;margin:0}h2{font-size:14px;margin:14px 0 4px}.sub{color:#555;margin:2px 0 10px}
table{border-collapse:collapse;width:100%}th,td{border:1px solid #999;padding:4px 6px;text-align:start;vertical-align:top}.kv th{width:28%;background:#f3f3f3}.log th{background:#f3f3f3}td.n{text-align:end;white-space:nowrap;width:14%}.sign td{border:0;padding-top:18px}ul{margin:4px 0;padding-inline-start:20px}li{margin:3px 0}
@page{size:A4;margin:0}</style></head><body>${list.map(sheet).join('')}</body></html>`;
}
function drillerSheets(one) {
  compute(); const list = (one ? [RES[S.sel]] : RES).filter(r => r && r.ok); if (!list.length) return;
  const html = drillerHTML(list), fr = document.createElement('iframe'); fr.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0'; document.body.appendChild(fr);
  fr.contentDocument.open(); fr.contentDocument.write(html); fr.contentDocument.close();
  download(new Blob([html], { type: 'text/html' }), `${fileBase()}_driller_sheets${one ? '_' + list[0].name : ''}.html`);
  setTimeout(() => { try { fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) {} setTimeout(() => fr.remove(), 4000); }, 400);
}

/* ---------- mining software export: collar / survey / from-to CSV + DXF in a ZIP ---------- */
function exportMine() {
  compute(); const ok = RES.filter(r => r.ok); if (!ok.length) return;
  const q = v => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v), csv = rows => rows.map(r => r.map(q).join(',')).join('\r\n') + '\r\n', f2 = v => Number.isFinite(v) ? v.toFixed(2) : '', f3 = v => Number.isFinite(v) ? v.toFixed(3) : '';
  const col = [['HOLEID', 'EAST', 'NORTH', 'RL', 'DEPTH', 'AZIMUTH_GRID', 'DIP', 'AZIMUTH_' + (S.ref === 'mag' ? 'MAG' : S.ref === 'grid' ? 'GRID' : 'TRUE'), 'TYPE', 'UTM_ZONE']], sur = [['HOLEID', 'DEPTH', 'AZIMUTH_GRID', 'DIP']], ft = [['HOLEID', 'FROM', 'TO', 'METHOD', 'EXPECTED']], tg = [['HOLEID', 'TARGET_EAST', 'TARGET_NORTH', 'TARGET_RL', 'ZONE_FROM', 'ZONE_TO', 'P_HIT', 'P_IN_CORE_WINDOW', 'PIERCE_90_STRIKE_M', 'PIERCE_90_DIP_M', 'STOP_IF_NOT_MET']];
  const ents = [], E = p => [G.E + p[0], G.N + p[1], +S.z0 + p[2]], zone = `${G.zone}${G.south ? 'S' : 'N'}`;
  for (const r of ok) {
    col.push([r.name, f2(r.E), f2(r.N), f2(r.elev), f2(r.eoh), f2(S.vertical ? 0 : r.azG), f2(-(S.vertical ? 90 : r.inc)), f2(S.vertical ? 0 : norm360(fromGrid(r.azG))), 'PLANNED', zone]);
    const st = []; for (let s = 0; s < r.eoh; s += 10) st.push(s); st.push(r.eoh);
    for (const s of st) { const a = ptAt(r, Math.max(0, s - 0.5)), b = ptAt(r, s + 0.5), d = vsub(b, a), l = Math.hypot(...d); sur.push([r.name, f2(s), f2(S.vertical ? 0 : norm360(Math.atan2(d[0], d[1]) / RAD)), f2(-Math.asin(Math.min(1, -d[2] / l)) / RAD)]); }
    for (const iv of r.log) ft.push([r.name, f2(iv.from), f2(iv.to), iv.method.toUpperCase(), iv.unit.toUpperCase()]);
    tg.push([r.name, f2(G.E + r.T[0]), f2(G.N + r.T[1]), f2(+S.z0 + r.T[2]), f2(r.entry), f2(r.exit), r.mc ? MCF(r).pHit.toFixed(3) : '', r.mc ? MCF(r).pInWindow.toFixed(3) : '', r.mc ? f2(r.mc.ellA) : '', r.mc ? f2(r.mc.ellB) : '', f2(r.contTo)]);
    const tr3 = []; for (let s = 0; s <= r.eoh + 1e-9; s += Math.min(2, r.eoh)) tr3.push(E(ptAt(r, s))); tr3.push(E(ptAt(r, r.eoh)));
    ents.push({ layer: 'PLANNED_HOLES', pts: tr3 }, { layer: 'COLLARS', pts: [E(r.C)] }, { layer: 'LABELS', pts: [E(r.C)], text: r.name, h: 2 }, { layer: 'TARGETS', pts: [E(r.T)] });
    for (const w of r.windows || []) { const c = []; for (let s = w[0]; s <= w[1] + 1e-9; s += Math.max(0.5, (w[1] - w[0]) / 10)) c.push(E(ptAt(r, s))); ents.push({ layer: 'CORE_WINDOWS', pts: c }); }
  }
  if (DRL) for (const h of DRL.holes) { col.push([h.name, f2(G.E + h.C[0]), f2(G.N + h.C[1]), f2(+S.z0 + h.C[2]), f2(h.eoh), '', '', '', 'DRILLED', zone]);
    for (const st of h.path) { if (st.s > h.eoh + 1e-9) break; sur.push([h.name, f2(st.s), f2(norm360(st.az)), f2(-st.inc)]); }
    ents.push({ layer: 'DRILLED_HOLES', pts: h.path.filter(st => st.s <= h.eoh + 1e-9).map(st => E(st.p)) }, { layer: 'LABELS', pts: [E(h.C)], text: h.name, h: 2 }); if (h.hw) ents.push({ layer: 'INTERCEPTS', pts: [E(h.hw)] }); }
  if (GV) { const g = GV, nrm = DH.normal(+S.dip, P.dd), Fv = new Float32Array(g.nx * g.ny); for (let j = 0; j < g.ny; j++) for (let i = 0; i < g.nx; i++) { const z = g.z[j * g.nx + i]; Fv[j * g.nx + i] = Number.isFinite(z) ? nrm[0] * (g.x0 + i * g.dx) + nrm[1] * (g.y0 + j * g.dx) + nrm[2] * (z - S.z0) : NaN; }
    for (const [p, qq] of isoSegs(Fv, g.nx, g.ny, 0, Math.max(1, Math.round(g.nx / 300)))) { const a = [g.x0 + p[0] * g.dx, g.y0 + p[1] * g.dx], b = [g.x0 + qq[0] * g.dx, g.y0 + qq[1] * g.dx]; ents.push({ layer: 'OUTCROP_HW', pts: [[G.E + a[0], G.N + a[1], DEM.zAt(g, a[0], a[1])], [G.E + b[0], G.N + b[1], DEM.zAt(g, b[0], b[1])]] }); } }
  { const sg = xsSeg(); if (sg) ents.push({ layer: 'INTERSECTION_LINE', pts: [E(sg[0]), E(sg[1])] }); }
  const T = trackModel(); if (T && T.paths) T.paths.forEach(pth => { if (pth) ents.push({ layer: 'TRACKS', pts: pth.map(p => [G.E + p[0], G.N + p[1], GV ? DEM.zAt(GV, p[0], p[1]) : +S.z0]) }); });
  const readme = `Drill Hole Planner 2.6 - drill plan for mining software (${new Date().toISOString().slice(0, 10)})\r\nProject: ${S.name || ''}\r\nCoordinates: WGS 84 / UTM zone ${zone} (metres). RL = elevation (m).\r\nAZIMUTH_GRID: azimuth from grid north (UTM), degrees. DIP: negative = downwards (e.g. -60).\r\ncollar.csv, survey.csv (every 10 m along the planned path, with the expected deviation), from_to.csv (planned percussion/core intervals and expected units),\r\ntargets.csv (pierce points, probabilities, stop depth if the zone is not met), drill_plan.dxf (3D polylines in UTM: PLANNED_HOLES, CORE_WINDOWS, COLLARS, TARGETS, DRILLED_HOLES, INTERCEPTS, OUTCROP_HW, TRACKS).\r\nImport in Leapfrog, Micromine, Surpac, Datamine or QGIS as collar / survey / interval tables.\r\n`;
  const enc = s => new TextEncoder().encode(s);
  const bytes = XLSX_MINI.zip([{ name: 'collar.csv', data: enc(csv(col)) }, { name: 'survey.csv', data: enc(csv(sur)) }, { name: 'from_to.csv', data: enc(csv(ft)) }, { name: 'targets.csv', data: enc(csv(tg)) }, { name: 'drill_plan.dxf', data: enc(PL.dxf(ents)) }, { name: 'README.txt', data: enc(readme) }]);
  download(new Blob([bytes], { type: 'application/zip' }), `${fileBase()}_mining_software.zip`); toast(tr('mineDone'));
  return { col: col.length - 1, sur: sur.length - 1, ents: ents.length };
}

/* ---------- detail card: probabilities, deviation, zones, field ---------- */
function renderDrilledFit() { drilledModel(); renderDrilled(); }
// probabilities of the final design (after any sizing of the core window), used by every table, report and export
function MCF(r) { return r.mcF || r.mc; }
function detPlus(r) {
  const m = tr('m'), cur = S.cur || ''; let h = '';
  if (r.mc) { const c = Math.round(r.mc.conf * 100), pw = MCF(r).pInWindow;
    h += `<h2 style="font-size:16px;margin-top:8px">${tr('mcH')}</h2><div class="prob"><div class="${MCF(r).pHit < 0.8 ? 'lo' : ''}"><b>${Math.round(MCF(r).pHit * 100)}%</b><span>${tr('mcHit')}</span></div>
<div class="${pw !== null && pw < 0.8 ? 'lo' : ''}"><b>${Math.round(pw * 100) + '%'}</b><span>${tr(r.mcSized ? 'mcWinP2' : 'mcWinP')}</span></div>
<div><b>±${fmt(r.mc.ellA, 1)} / ±${fmt(r.mc.ellB, 1)} ${m}</b><span>${tr('mcEll', { c, k: Math.round((r.mc.ellCov || 0) * 100) })}</span></div>
<div><b>${fmt(r.mc.winLo, 1)} – ${fmt(r.mc.winHi, 1)} ${m}</b><span>${tr('mcWinR', { c })}</span></div></div>`; }
  if (r.path) h += `<p class="note">${tr(r.aimed ? 'devAimed' : 'devOn', { a: fmt(norm360(fromGrid(r.az0)), 1), i: fmt(r.inc0, 1), l: fmt(r.lift, 1), d: fmt(r.drift, 1) })}</p>`;
  if ((r.zoneHits || []).length > 1) h += `<p class="note"><b>${tr('znHits')}</b> ${r.zoneHits.map(z => `${z.main ? tr('znMain') : esc(z.name || '#' + z.k)}: ${z.miss ? tr('znMissed') : fmt(z.entry, 1) + '–' + fmt(z.exit, 1) + ' ' + m}`).join(' · ')}</p>`;
  const x = r.ex; if (x) { const T = TRK && TRK.names ? TRK.len[TRK.names.indexOf(r.name)] : NaN; const it = [];
    if (x.casing > 0) it.push([tr('exCas'), `${fmt(x.casing, 1)} ${m}`, x.casCost ? fmt(x.casCost, 0) + ' ' + cur : '']);
    if (x.nS > 0) it.push([tr('exSamp'), tr('exSampV', { c: x.nCore, p: x.nPerc, q: x.nQ }), x.assay ? fmt(x.assay, 0) + ' ' + cur : '']);
    if (x.gamma > 0) it.push([tr('exGam'), `${fmt(x.gamma, 1)} ${m}`, x.logCost ? fmt(x.logCost, 0) + ' ' + cur : '']);
    if (x.nqLen > 0) it.push([tr('exNQ'), `${fmt(x.nqLen, 1)} ${m}`, '']);
    if (x.days > 0) it.push([tr('exDays'), fmt(x.days, 2), '']);
    it.push([tr('exCont'), `${fmt(r.contTo, 1)} ${m}`, '']);
    if (Number.isFinite(T)) it.push([tr('exTrk'), `${fmt(T, 0)} ${m}`, '']);
    if (Number.isFinite(r.flood)) it.push([tr('exFlood'), `${fmt(r.flood, 0)} ${m}`, '']);
    h += `<div class="dl">${it.map(q => `<div><span>${q[0]}</span><b>${q[1]}</b>${q[2] ? `<span>${q[2]}</span>` : ''}</div>`).join('')}</div>`; }
  return h + `<div class="row noprint"><button type="button" id="ds-one">${tr('dsOne')}</button></div>`;
}

/* ================= KML / GPX ================= */
const xesc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]);
function llOf(x, y) { const b = DH.utm2ll(G.E + x, G.N + y, G.zone, G.south); return b; }
function holeDesc(r) { return `${S.vertical ? tr('vertical') : tr('xAz') + ' ' + fmt(r.azR, 1) + '°, ' + tr('xInc') + ' ' + fmt(r.inc, 1) + '°'}; ${tr('eoh')} ${fmt(r.eoh, 1)} m; ${tr('coreInt')} ${fmt(r.coreFrom, 1)}–${fmt(r.coreTo, 1)} m; ${tr('zoneAt')} ${fmt(r.entry, 1)}–${fmt(r.exit, 1)} m; β ${fmt(r.beta, 0)}°`; }
function exportKML() {
  compute(); if (!G.ok) return;
  const ok = RES.filter(r => r.ok), c = (x, y, z) => { const b = llOf(x, y); return `${b.lon.toFixed(7)},${b.lat.toFixed(7)}${z !== undefined ? ',' + z.toFixed(1) : ''}`; };
  let k = `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${xesc(S.name || tr('xTitle'))}</name>
<Style id="exp"><IconStyle><color>ff00c8ff</color><scale>1.3</scale><Icon><href>http://maps.google.com/mapfiles/kml/shapes/star.png</href></Icon></IconStyle></Style>
<Style id="col"><IconStyle><color>ff2a30c2</color><scale>1.1</scale><Icon><href>http://maps.google.com/mapfiles/kml/shapes/placemark_square.png</href></Icon></IconStyle></Style>
<Style id="hole"><LineStyle><color>ff8a8a8a</color><width>3</width></LineStyle></Style><Style id="core"><LineStyle><color>ff2a30c2</color><width>6</width></LineStyle></Style>
<Placemark><name>${xesc(tr('exposure'))}</name><description>${xesc(`${S.dip}° → ${S.dd}°, t = ${S.t} m`)}</description><styleUrl>#exp</styleUrl><Point><coordinates>${c(0, 0)}</coordinates></Point></Placemark>\n`;
  for (const r of ok) {
    const p = s => [r.C[0] + s * r.h[0], r.C[1] + s * r.h[1]];
    k += `<Placemark><name>${xesc(r.name)}</name><description>${xesc(holeDesc(r))}</description><styleUrl>#col</styleUrl><Point><coordinates>${c(r.C[0], r.C[1])}</coordinates></Point></Placemark>\n`;
    if (!S.vertical) { const a = p(0), b = p(r.eoh), c1 = p(r.coreFrom), c2 = p(r.coreTo);
      k += `<Placemark><name>${xesc(r.name)}</name><styleUrl>#hole</styleUrl><LineString><tessellate>1</tessellate><coordinates>${c(a[0], a[1])} ${c(b[0], b[1])}</coordinates></LineString></Placemark>\n`;
      k += `<Placemark><name>${xesc(r.name + ' – ' + tr('core'))}</name><styleUrl>#core</styleUrl><LineString><tessellate>1</tessellate><coordinates>${c(c1[0], c1[1])} ${c(c2[0], c2[1])}</coordinates></LineString></Placemark>\n`; }
  }
  k += '</Document></kml>\n';
  download(new Blob([k], { type: 'application/vnd.google-earth.kml+xml' }), `${(S.name || 'drilling_plan').replace(/[^\p{L}\p{N}_-]+/gu, '_')}.kml`); toast(tr('kmlDone'));
}
function exportGPX() {
  compute(); if (!G.ok) return;
  const w = (x, y, z, name, desc) => { const b = llOf(x, y); return `<wpt lat="${b.lat.toFixed(7)}" lon="${b.lon.toFixed(7)}"><ele>${z.toFixed(1)}</ele><name>${xesc(name)}</name><desc>${xesc(desc)}</desc></wpt>\n`; };
  let g = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Drill Hole Planner" xmlns="http://www.topografix.com/GPX/1/1">\n` + w(0, 0, +S.z0, tr('exposure'), `${S.dip}° → ${S.dd}°, t = ${S.t} m`);
  RES.filter(r => r.ok).forEach(r => { g += w(r.C[0], r.C[1], r.elev, r.name, holeDesc(r)); });
  g += '</gpx>\n';
  download(new Blob([g], { type: 'application/gpx+xml' }), `${(S.name || 'drilling_plan').replace(/[^\p{L}\p{N}_-]+/gu, '_')}.gpx`); toast(tr('gpxDone'));
}

/* ================= Excel ================= */
function exportXlsx() {
  compute();
  const rtl = LG === 'ar', h = s => ({ v: s, s: 'h' }), b = s => ({ v: s, s: 'b' }), n1 = v => ({ v: Number.isFinite(v) ? r2(v) : null, s: 'n1' }), n2 = v => ({ v: Number.isFinite(v) ? Math.round(v * 1000) / 1000 : null, s: 'n2' }), n0 = v => ({ v: Number.isFinite(v) ? Math.round(v) : null, s: 'n0' }), n6 = v => ({ v: v, s: 'n6' });
  const T = totals(), cur = S.cur || '';
  const meth = { hybrid: tr('mHyb'), core: tr('mCore'), perc: tr('mPerc') }[S.method], rig = { slope: tr('pmSlope'), pad: tr('pmPad'), fix: tr('pmFix') }[S.pm];
  const today = new Date().toISOString().slice(0, 10);
  const sum = [[{ v: tr('xTitle') + (S.name ? ' – ' + S.name : ''), s: 't' }], [{ v: tr('xNote'), s: 'note' }], [],
    [h(tr('xParam')), h(tr('xVal')), h(tr('xUnit'))],
    [tr('xDate'), today], [tr('xProj'), S.name || ''],
    [b(tr('xCoord'))], ['UTM', `${G.zone}${G.south ? 'S' : 'N'}`], [tr('east'), n1(G.E), 'm'], [tr('northing'), n1(G.N), 'm'], [tr('lat'), n6(G.lat), '°'], [tr('lon'), n6(G.lon), '°'], [tr('elev'), n1(+S.z0), 'm'],
    [tr('azref'), tr(S.ref === 'true' ? 'tn' : S.ref === 'mag' ? 'mn' : 'gn')], ...(S.ref === 'mag' ? [[tr('decl'), n1(+S.decl), '°']] : []), [tr('conv'), n2(G.conv), '°'],
    [b(tr('xStruct'))], [tr('dip'), n1(+S.dip), '°'], [tr('dd'), n1(+S.dd), '°'], [tr('t'), n2(+S.t), 'm'], [tr('haloHW'), n2(+S.haloHW), 'm'], [tr('haloFW'), n2(+S.haloFW), 'm'], [tr('dDip'), n1(+S.dDip), '°'],
    [b(tr('xDrill'))], [tr('xDref'), tr(S.dref === 'pad' ? 'drPad' : S.dref === 'elev' ? 'drElev' : 'drExp')], [tr('xType'), S.vertical ? tr('tyV') : tr('tyI')], ...(S.vertical ? [] : [[tr('inc'), n1(+S.inc), '°'], [tr('holeAz'), { hw: tr('fromHW'), fw: tr('fromFW'), custom: tr('custom') + ' ' + S.az + '°' }[S.azMode]]]),
    [tr('xRig'), rig], ...(S.pm === 'slope' ? [[tr('g'), n1(+S.g), '°']] : []), [tr('xMethod'), meth],
    ...(S.method === 'hybrid' ? [[tr('margin'), n1(+S.margin), 'm'], [tr('tail'), n1(+S.tail), 'm'], [tr('tailM'), S.tailMethod === 'core' ? tr('core') : tr('perc')]] : []),
    [tr('cPerc'), n0(+S.cPerc), cur], [tr('cCore'), n0(+S.cCore), cur], [tr('cHole'), n0(+S.cHole), cur],
    ...(GRID ? [[b(tr('xDem'))], [tr('xDem'), (GRID.meta && GRID.meta.demo) ? tr('demDemo') : (GRID.name || '')], ...(GRID.meta && GRID.meta.crs ? [[tr('demCrs'), GRID.meta.crs]] : []), [tr('demRad'), n0((GRID.nx - 1) * GRID.dx / 2), 'm'], ['cell', n2(GRID.dx), 'm'], [tr('padSize'), n0(+S.pad || 20), 'm']] : []),
    ...(S.pm === 'opt' ? [[b(tr('xOpt'))], [tr('maxSlope'), n1(+S.maxSlope), '°'], [tr('srad'), n0(+S.srad), 'm'], [tr('shift'), n0(+S.shift), 'm'], ...(S.vertical ? [[tr('depthTol'), n1(+S.depthTol), 'm']] : [[tr('incMin'), n0(+S.incMin), '°'], [tr('incMax'), n0(+S.incMax), '°'], [tr('azDev'), n0(+S.azDev), '°'], [tr('betaMin'), n0(+S.betaMin), '°'], [tr('allowFW'), S.allowFW ? '✓' : '–']]), [tr('earth'), n1(+S.earth), cur + '/m³']] : []),
    [b(tr('xTot'))], [tr('xHolesN'), T.n], [tr('kTotal'), n1(T.total), 'm'], [tr('xCM'), n1(T.core), 'm'], [tr('xPM'), n1(T.perc), 'm'], [tr('kCost'), n0(T.cost), cur], [tr('xAll'), n0(T.all), cur], [tr('xSav'), n0(T.all - T.cost), cur]];
  const hh = [tr('thHole'), tr('thOff'), tr('xDe'), tr('xDc'), tr('xTz'), tr('xType'), tr('xAz'), tr('xInc'), tr('thE'), tr('thN'), tr('xLat'), tr('xLon'), tr('thZ'), tr('xDist'), tr('xBear'),
    tr('xPM'), tr('xCF'), tr('xCT'), tr('xCM'), tr('xZF'), tr('xZT'), tr('xZD'), tr('thB'), tr('thLc'), tr('thEoh'), tr('xEohD'), `${tr('thCost')} (${cur})`, `${tr('xAll')} (${cur})`, ...(GV ? [tr('xPadSl'), tr('xCut'), tr('xFill'), `${tr('xEw')} (${cur})`] : []), tr('xStatus')];
  const holes = [hh.map(h)];
  RES.forEach(r => {
    if (!r.ok) { holes.push([r.name, n1(+r.H.off || 0), n1(+r.H.D), ...Array(hh.length - 4).fill(''), tr(r.err, fmtV(r.errv))]); return; }
    const coreTo = S.method === 'perc' ? null : S.method === 'core' || S.tailMethod === 'core' ? r.eoh : r.coreTo, coreFrom = S.method === 'perc' ? null : r.coreFrom;
    holes.push([r.name, n1(+r.H.off || 0), n1(r.D), n1(r.D + r.zc), n1(P.z0 - r.D), S.vertical ? tr('vertical') : tr('tyI'), n1(r.azR), n1(r.inc), n2(r.E), n2(r.N), n6(r.lat), n6(r.lon), n1(r.elev), n1(r.xc), n1(r.bearR),
      n1(r.percM), n1(coreFrom), n1(coreTo), n1(r.coreM), n1(r.entry), n1(r.exit), n1(r.depthEntry), n1(r.beta), n2(r.lc), n1(r.eoh), n1(r.depthEOH), n0(r.cost + (r.earthCost || 0)), n0(r.costAllCore + (r.earthCost || 0)), ...(GV ? [n1(r.pad ? r.pad.slope : NaN), n0(r.pad ? r.pad.cut : NaN), n0(r.pad ? r.pad.fill : NaN), n0(r.earthCost || 0)] : []),
      r.warn.length ? r.warn.map(w => tr(w.k, fmtV(w.v))).join(' | ') : tr('xOK')]);
  });
  { const tot = Array(hh.length).fill(''); tot[0] = b(tr('total')); tot[15] = n1(T.perc); tot[18] = n1(T.core); tot[24] = n1(T.total); tot[26] = n0(T.cost); tot[27] = n0(T.all); holes.push(tot); }
  const log = [[h(tr('thHole')), h(tr('xFrom')), h(tr('xTo')), h(tr('xLen')), h(tr('xMeth')), h(tr('xUnitG'))]];
  RES.forEach(r => { if (r.ok) r.log.forEach(iv => log.push([r.name, n2(iv.from), n2(iv.to), n2(iv.to - iv.from), iv.method === 'core' ? tr('core') : tr('perc'), tr(iv.unit)])); });
  const warn = [[h(tr('thHole')), h(tr('xStatus'))]];
  RES.forEach(r => { if (!r.ok) warn.push([r.name, tr(r.err, fmtV(r.errv))]); else r.warn.forEach(w => warn.push([r.name, tr(w.k, fmtV(w.v))])); });
  { const T2 = totals(); sum.push([b(tr('xCamp'))], [tr('kDays'), n1(T2.days)], [tr('kSamples'), T2.samples], [tr('xAssay'), n0(T2.assay), cur], [tr('exGam'), n1(T2.gammaM), 'm'], [tr('exCas'), n1(T2.casing), 'm'], [tr('mob'), n0(T2.mob), cur], [tr('kTrk'), n1(T2.trkM), 'm'], [tr('xTrkC'), n0(T2.trkC), cur], [tr('xExtra'), n0(T2.ex), cur], [b(tr('xUnc'))], [tr('dDd'), n1(+S.dDd), '°'], [tr('dT'), n1(+S.dT), '%'], [tr('dXY'), n1(+S.dXY), 'm'], [tr('dZ'), n1(+S.dZ), 'm'], [tr('lift'), n1(+S.lift), '°/100 m'], [tr('drift'), n1(+S.drift), '°/100 m'], [tr('devR'), n1(+S.devR), '°/100 m'], [tr('mcOn'), S.mc ? `${S.mcN} × ${S.mcConf}%` : '–']); }
  const pl = [[tr('thHole'), tr('xAz0'), tr('xInc0'), tr('thPhit'), tr('thPwin'), tr('xEllA'), tr('xEllB'), tr('xWinLo'), tr('xWinHi'), tr('exCont'), tr('exCas'), tr('xNC'), tr('xNP'), tr('xNQ'), `${tr('xAssay')} (${cur})`, tr('exGam'), tr('exNQ'), tr('exDays'), tr('exTrk'), tr('exFlood'), `${tr('xExtra')} (${cur})`, tr('xCoreWins')].map(h)];
  RES.forEach(r => { if (!r.ok) return; const x = r.ex || {}, tl = TRK && TRK.names ? TRK.len[TRK.names.indexOf(r.name)] : NaN;
    pl.push([r.name, n1(S.vertical ? NaN : norm360(fromGrid(r.azG))), n1(r.inc), r.mc ? n2(MCF(r).pHit) : '', r.mc ? n2(MCF(r).pInWindow) : '', r.mc ? n1(r.mc.ellA) : '', r.mc ? n1(r.mc.ellB) : '', r.mc ? n1(r.mc.winLo) : '', r.mc ? n1(r.mc.winHi) : '', n1(r.contTo), n1(x.casing), x.nCore, x.nPerc, x.nQ, n0(x.assay), n1(x.gamma), n1(x.nqLen), n2(x.days), n0(tl), n0(r.flood), n0(x.extra), (r.windows || []).map(w => w[0].toFixed(1) + '–' + w[1].toFixed(1)).join('; ')]); });
  const dr = DRL && DRL.holes.length ? [[tr('thHole'), tr('thE'), tr('thN'), tr('thZ'), tr('drFrom'), tr('drTo'), tr('drPred'), tr('drDiff'), tr('fitRes'), ...((S.assays || []).length ? [asLabel()] : [])].map(h), ...DRL.holes.map(q => [q.name, n2(G.E + q.C[0]), n2(G.N + q.C[1]), n1(+S.z0 + q.C[2]), n2(q.from), n2(q.to), n2(q.sPred), q.hw ? n2(q.from - q.sPred) : '', n2(q.resid), ...((S.assays || []).length ? [n2(assayAvg(q.name, q.from, q.to))] : [])]), ...(DRL.fit ? [[], [b(tr('fitH'))], [tr('dip'), n1(DRL.fit.dip)], [tr('dd'), n1(norm360(fromGrid(DRL.fit.dd)))], [tr('t'), n2(DRL.fit.t)], [tr('fitRms'), n2(DRL.fit.rms)], [tr('dDip'), DRL.fit.sugDip]] : [])] : null;
  const bytes = XLSX_MINI.build([
    { name: tr('xSum'), rows: sum, widths: [44, 22, 8], rtl },
    { name: tr('xHoles'), rows: holes, widths: [10, 9, 12, 12, 11, 11, 10, 9, 13, 13, 12, 12, 9, 11, 10, 10, 10, 10, 9, 10, 10, 11, 7, 9, 11, 11, 11, 12, 60], rtl, freeze: 1 },
    { name: tr('xLog'), rows: log, widths: [10, 10, 10, 10, 12, 28], rtl, freeze: 1 },
    { name: tr('xWarn'), rows: warn, widths: [10, 110], rtl, freeze: 1 },
    { name: tr('xPlusS'), rows: pl, widths: [10, 10, 9, 8, 8, 9, 9, 9, 9, 10, 9, 8, 8, 8, 10, 9, 9, 8, 9, 9, 10, 26], rtl, freeze: 1 },
    ...(dr ? [{ name: tr('xDrl'), rows: dr, widths: [10, 13, 13, 9, 9, 9, 9, 9, 9], rtl, freeze: 1 }] : []),
    ...(XSI && XSI.X ? [{ name: tr('sXs').slice(0, 30), rows: xsSheet(h), widths: [34, 14, 12, 12, 12, 12, 12], rtl }] : []),
    ...(ICP.length ? [{ name: tr('gt_icpts').slice(0, 30), rows: [[tr('thHole'), tr('icSrc'), tr('drFrom'), tr('drTo'), tr('icLen'), tr('icTT'), tr('icAvg'), 'GT'].map(h), ...ICP.map(c => [c.hole, c.src, n2(c.from), n2(c.to), n2(c.len), n2(c.tt), n2(c.avg), n2(c.gt)])], widths: [12, 8, 9, 9, 9, 11, 12, 12], rtl, freeze: 1 }] : []),
    ...(OCR.some(o => o && !o.err) ? [{ name: tr('gt_ocRows').slice(0, 30), rows: [[tr('thHole'), tr('svD'), tr('ocA'), tr('ocB'), tr('ocSet'), tr('dip'), tr('dd')].map(h), ...(S.ocRows || []).map((q, i) => { const o = OCR[i]; return [String(q.hole ?? ''), n2(+q.d), n1(+q.alpha), n1(+q.beta), String(q.set ?? ''), o && !o.err ? n1(o.dip) : '', o && !o.err ? n1(norm360(fromGrid(o.dd))) : '']; })], widths: [12, 9, 9, 9, 8, 9, 11], rtl, freeze: 1 }] : []),
    ...(QCS && QCS.n ? [{ name: 'QA-QC', rows: [[tr('qcId'), tr('qcType'), tr('qcRef'), tr('qcExp'), tr('qcSd'), tr('qcVal'), tr('qcOrig')].map(h), ...(S.qcRows || []).map(q => [String(q.id ?? ''), String(q.type ?? ''), String(q.ref ?? ''), n2(+q.expected), n2(+q.sd), n2(+q.value), n2(+q.orig)]), [], [b(($('qcinfo') || {}).textContent || '')]], widths: [12, 8, 12, 11, 9, 11, 11], rtl, freeze: 1 }] : []),
    ...(S.sfOn && (S.cpRows || []).length ? [{ name: tr('gt_cpRows').slice(0, 30), rows: [[tr('hName'), tr('hE'), tr('hN'), tr('drZ')].map(h), ...S.cpRows.map(q => [String(q.name ?? ''), n2(+q.e), n2(+q.n), n2(+q.z)])], widths: [12, 13, 13, 10], rtl, freeze: 1 }] : []),
    ...((S.svRows || []).length ? [{ name: tr('gt_svRows'), rows: [[tr('thHole'), tr('svD'), tr('drAz'), tr('drInc')].map(h), ...S.svRows.map(q => [String(q.hole ?? ''), n2(+q.d), n1(+q.az), n1(+q.inc)])], widths: [12, 10, 10, 10], rtl, freeze: 1 }] : []),
    ...((S.assays || []).length ? [{ name: tr('gt_assays'), rows: [[tr('thHole'), tr('drFrom'), tr('drTo'), asLabel()].map(h), ...S.assays.map(q => [String(q.hole ?? ''), n2(+q.from), n2(+q.to), n2(+q.value)])], widths: [12, 10, 10, 14], rtl, freeze: 1 }] : []),
    ...(S.pm === 'opt' ? [{ name: tr('xCands'), rows: [[tr('thHole'), tr('xRank'), tr('thE'), tr('thN'), tr('thZ'), tr('xAz'), tr('xInc'), tr('thB'), tr('thEoh'), tr('xCM'), tr('xPadSl'), tr('xCut'), tr('xFill'), `${tr('thCost')} (${cur})`, `${tr('xEw')} (${cur})`].map(h),
      ...RES.filter(r => r.ok && r.opt).flatMap(r => r.opt.top.map((c, k) => [r.name + (k === r.pickIdx ? ' ✓' : ''), k + 1, n2(G.E + c.C[0]), n2(G.N + c.C[1]), n1(P.z0 + c.C[2]), n1(norm360(fromGrid(c.azG))), n1(c.inc), n1(c.beta), n1(c.eoh), n1(c.coreM), n1(c.pad.slope), n0(c.pad.cut), n0(c.pad.fill), n0(c.totalCost), n0(c.earthCost)]))], widths: [10, 7, 13, 13, 9, 9, 9, 7, 9, 9, 10, 9, 9, 11, 11], rtl, freeze: 1 }] : [])]);
  const fn = `${tr('xFile')}_${(S.name || 'project').replace(/[^\p{L}\p{N}_-]+/gu, '_').slice(0, 40)}_${today}.xlsx`;
  download(new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), fn);
  toast(tr('exported'));
}
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
let tt; function toast(s) { const el = $('toast'); el.textContent = s; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2200); }

/* ================= v2.4 workspace: menus, project tree, data grid, wizards ================= */
const UIK = 'dhp2-ui';
let UI = { node: 'st-exp', gtab: 'holes', side: true, props: true, grid: true, ws: 360, wp: 390, hg: 250 };
try { Object.assign(UI, JSON.parse(localStorage.getItem(UIK) || '{}')); } catch (e) {}
const saveUI = () => { try { localStorage.setItem(UIK, JSON.stringify(UI)); } catch (e) {} };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function applyUI() {
  const m = $('main'); m.classList.toggle('noside', !UI.side); m.classList.toggle('noprops', !UI.props); $('bottom').classList.toggle('min', !UI.grid);
  const st = document.documentElement.style; st.setProperty('--wside', UI.ws + 'px'); st.setProperty('--wprops', UI.wp + 'px'); st.setProperty('--hgrid', UI.hg + 'px');
  [['tg-side', UI.side], ['tg-props', UI.props], ['tg-grid', UI.grid]].forEach(([a, on]) => document.querySelectorAll(`.dd [data-act="${a}"]`).forEach(b => b.setAttribute('aria-checked', on)));
}

/* ---------- project tree and panel ---------- */
const NODES = [['st-exp', 's1'], ['demstep', 'sDem'], ['imgstep', 'sImg2'], ['st-str', 's2', [['ddguide', 'ddgS'], ['rdbox', 'rdS']]], ['xstep', 'sXs'], ['surfstep', 'sSurf', [['g:cpRows', 'gt_cpRows']]], ['ocstep', 'sOc', [['g:ocRows', 'gt_ocRows'], ['fv-stereo', 'fvStereo']]], ['st-drill', 's3'], ['st-holes', 's4'], ['st-core', 's5'], ['uncstep', 's8'], ['fieldstep', 's9'], ['drillstep', 's10', [['g:svRows', 'gt_svRows'], ['g:assays', 'gt_assays']]], ['gamstep', 'sGam', [['g:icpts', 'gt_icpts']]], ['qcstep', 'sQc', [['g:qcRows', 'gt_qcRows'], ['fv-qc', 'fvQc']]]];
const SUBOF = { ddguide: 'st-str', rdbox: 'st-str' };
function renderTree() {
  const t = $('tree'); if (!t) return;
  const nz = v => v ? v : '';
  const cnt = { demstep: GRID ? '✓' : '', imgstep: nz(LAYERS.length + VEC.length), 'st-str': nz((S.trenches || []).length + (S.zones2 || []).length), 'st-holes': S.holes.length, drillstep: nz((S.drilled || []).length), 'g:svRows': nz((S.svRows || []).length), 'g:assays': nz((S.assays || []).length), 'g:cpRows': nz((S.cpRows || []).length), 'g:ocRows': nz((S.ocRows || []).length), 'g:qcRows': nz((S.qcRows || []).length), 'g:icpts': nz(ICP.length), gamstep: nz((S.gLogs || []).length), surfstep: S.sfOn ? '✓' : '', xstep: S.xOn ? '✓' : '', rdbox: nz(String(S.readings || '').split(/\n/).filter(l => l.trim()).length) };
  const b = (id, key) => { const a = id.startsWith('g:') || id.startsWith('fv-') ? id : 'n:' + id, cur = id === UI.node || (id.startsWith('g:') && UI.grid && id.slice(2) === UI.gtab);
    return `<li><button type="button" data-act="${a}"${cur ? ' aria-current="true"' : ''}><span>${tr(key)}</span>${cnt[id] !== undefined && cnt[id] !== '' ? `<span class="cnt">${cnt[id]}</span>` : ''}</button>`; };
  t.innerHTML = `<ul><li><button type="button" class="root" data-act="n:st-exp"><span>${esc(S.name || tr('untitled'))}</span></button><ul>` +
    NODES.map(([id, k, sub]) => b(id, k) + (sub ? '<ul>' + sub.map(([i2, k2]) => b(i2, k2) + '</li>').join('') + '</ul>' : '') + '</li>').join('') + '</ul></li></ul>';
}
function showNode() {
  const sec = SUBOF[UI.node] || UI.node; let found = false;
  document.querySelectorAll('#panel > .step').forEach(s => { const on = s.id === sec; s.classList.toggle('off', !on); if (on) found = true; });
  if (!found) { UI.node = 'st-exp'; const f = $('st-exp'); if (f) f.classList.remove('off'); }
}
function nav(id) {
  UI.node = id; if (!UI.side) UI.side = true; saveUI(); applyUI(); showNode(); renderTree();
  const cur = $('tree').querySelector('[aria-current=true]'); if (cur) cur.scrollIntoView({ block: 'nearest' });
  if (SUBOF[id]) { const d = $(id); if (d) { d.open = true; setTimeout(() => d.scrollIntoView({ block: 'start' }), 0); } } else $('panel').scrollTop = 0;
}

/* ---------- bottom data grid ---------- */
const GCOLS = {
  trenches: [['name', 'hName', 'text'], ['e', 'hE'], ['n', 'hN'], ['z', 'drZ'], ['dip', 'dip'], ['dd', 'dd']],
  zones2: [['name', 'hName', 'text'], ['o', 'znO'], ['t', 'znT']],
  drilled: [['name', 'hName', 'text'], ['e', 'hE'], ['n', 'hN'], ['z', 'drZ'], ['az', 'drAz'], ['inc', 'drInc'], ['from', 'drFrom'], ['to', 'drTo'], ['eoh', 'drEoh'], ['pick', 'drPick', 'text']],
  svRows: [['hole', 'thHole', 'text'], ['d', 'svD'], ['az', 'drAz'], ['inc', 'drInc']],
  assays: [['hole', 'thHole', 'text'], ['from', 'drFrom'], ['to', 'drTo'], ['value', 'asVal']],
  ocRows: [['hole', 'thHole', 'text'], ['d', 'svD'], ['alpha', 'ocA'], ['beta', 'ocB'], ['set', 'ocSet', 'text'], ['_r', 'ocRes', 'ro']],
  qcRows: [['id', 'qcId', 'text'], ['type', 'qcType', 'text'], ['ref', 'qcRef', 'text'], ['expected', 'qcExp'], ['sd', 'qcSd'], ['value', 'qcVal'], ['orig', 'qcOrig']],
  cpRows: [['name', 'hName', 'text'], ['e', 'hE'], ['n', 'hN'], ['z', 'drZ']],
  dipRows: [['d', 'dpD'], ['dip', 'dip']]
};
GCOLS.zones2 = [['name', 'hName', 'text'], ['o', 'znO'], ['t', 'znT'], ['u', 'znU'], ['len', 'znLen']];
function roVal(t, i) { if (t === 'ocRows') { const o = OCR[i]; return !o ? '' : o.err ? tr(o.err) : `${fmt(o.dip, 1)}° / ${fmt(norm360(fromGrid(o.dd)), 0)}°`; } return ''; }
function holeCols() {
  const fix = S.pm === 'fix', c = [['name', 'hName', 'text']];
  if (S.sfOn) { if (S.cs === 'geo') c.push(['plat', 'lat', 'text'], ['plon', 'lon', 'text']); else c.push(['pe', fix ? 'hE' : 'sfTE'], ['pn', fix ? 'hN' : 'sfTN']); if (fix || S.pm === 'pad') c.push(['pz', 'hPz']); return c; }
  if (!(fix && S.vertical)) c.push(['D', S.dref === 'pad' ? 'hDp' : S.dref === 'elev' ? 'hDe' : 'hD']);
  if (S.pm === 'pad' || fix) c.push(['pz', 'hPz']);
  if (fix) { if (S.cs === 'geo') c.push(['plat', 'lat', 'text'], ['plon', 'lon', 'text']); else c.push(['pe', 'hE'], ['pn', 'hN']); } else c.push(['off', 'hOff']);
  return c;
}
const gcols = t => t === 'holes' ? holeCols() : GCOLS[t];
const glist = t => t === 'holes' ? S.holes : (S[t] = S[t] || []);
const colLabel = c => c[0] === 'value' && S.assayName ? S.assayName : tr(c[1]);
function gcount(t) { return t === 'results' ? RES.filter(r => r.ok).length : t === 'icpts' ? ICP.length : glist(t).length; }
function renderGrid(force) {
  const box = $('gridbox'); if (!box) return;
  const ae = document.activeElement;
  document.querySelectorAll('#gtabs [data-gtab]').forEach(b => { const on = b.dataset.gtab === UI.gtab; b.setAttribute('aria-selected', on); b.textContent = tr('gt_' + b.dataset.gtab) + ` (${gcount(b.dataset.gtab)})`; });
  if (!force && ae && box.contains(ae) && ae.tagName === 'INPUT') return;
  const t = UI.gtab, res = t === 'results'; box.hidden = res; $('resbox').hidden = !res;
  if (t === 'icpts') { $('gtools').innerHTML = `<button type="button" data-gop="csv">${tr('gCsv')}</button><span class="note" style="margin:0;align-self:center">${tr('icGridN')}</span>`;
    box.innerHTML = ICP.length ? `<table class="dgrid ro"><thead><tr><th>#</th><th>${tr('thHole')}</th><th>${tr('icSrc')}</th><th>${tr('drFrom')}</th><th>${tr('drTo')}</th><th>${tr('icLen')}</th><th>${tr('icTT')}</th><th>${tr('icAvg')}</th><th>GT</th></tr></thead><tbody>${ICP.map((c, i) => `<tr><td class="rn">${i + 1}</td><td>${esc(c.hole)}</td><td>${c.src}</td><td>${fmt(c.from, 2)}</td><td>${fmt(c.to, 2)}</td><td>${fmt(c.len, 2)}</td><td>${Number.isFinite(c.tt) ? fmt(c.tt, 2) : '–'}</td><td>${fmt(c.avg, 1)} ${esc(c.unit || '')}</td><td>${fmt(c.gt, 1)}</td></tr>`).join('')}</tbody></table>` : `<p class="note" style="padding:10px">${tr('icNone')}</p>`; return; }
  if (!($('gtools').contains(ae) && ae.tagName === 'INPUT'))
    $('gtools').innerHTML = res ? '' : `<button type="button" data-gop="add">+ ${tr('gAdd')}</button><button type="button" data-gop="imp">${tr('tbImp')}</button><button type="button" data-gop="csv">${tr('gCsv')}</button><button type="button" data-gop="clear">${tr('gClear')}</button>` +
      (t === 'assays' ? `<label class="inl">${tr('asName')} <input id="gAsName" data-gasn="1" type="text" dir="auto" value="${esc(S.assayName || '')}" placeholder="${tr('asVal')}" style="width:9em;min-height:30px"></label>` : '') + `<span class="note" style="margin:0;align-self:center">${tr('gPaste')}</span>`;
  if (res) return;
  const cols = gcols(t), L = glist(t);
  const cell = (i, j, f, type, v) => type === 'ro' ? `<span class="ro">${esc(roVal(t, i))}</span>` : t === 'holes' ? `<input data-i="${i}" data-k="${f}" data-gc="${j}" type="${type || 'number'}" ${type === 'text' ? 'dir="ltr"' : 'step="any"'} value="${esc(v ?? '')}" aria-label="${f} ${i + 1}">`
    : `<input data-gl="${t}" data-gi="${i}" data-gf="${f}" data-gc="${j}" type="${type || 'number'}" ${type === 'text' ? 'dir="ltr"' : 'step="any"'} value="${esc(v ?? '')}" aria-label="${f} ${i + 1}">`;
  let h = `<table class="dgrid"><thead><tr><th>#</th>${cols.map(c => `<th>${esc(colLabel(c))}</th>`).join('')}<th></th></tr></thead><tbody>`;
  L.forEach((row, i) => { h += `<tr${t === 'holes' && i === S.sel ? ' class="sel"' : ''}><td class="rn">${i + 1}</td>` + cols.map(([f, , type], j) => `<td>${cell(i, j, f, type, row[f])}</td>`).join('') + `<td><button type="button" class="x" data-grm="${i}" aria-label="${tr('del')} ${i + 1}">×</button></td></tr>`; });
  if (!L.length) h += `<tr><td colspan="${cols.length + 2}" style="padding:10px;color:var(--mut)">${tr('gEmpty')}</td></tr>`;
  box.innerHTML = h + '</tbody></table>';
}
function gridTab(t) { if (!GCOLS[t] && t !== 'holes' && t !== 'results' && t !== 'icpts') return; UI.gtab = t; UI.grid = true; saveUI(); applyUI(); renderGrid(true); renderTree(); }
function blankRow(t, i) {
  const L = glist(t), last = L[L.length - 1];
  if (t === 'holes') { const p = last || { D: 25, pz: S.z0, off: 0 }; return { ...p, name: 'DH-' + (i + 1), D: (+p.D || 0) + 25 }; }
  if (t === 'trenches') return { name: 'T-' + (i + 1), e: '', n: '', z: S.z0, dip: S.dip, dd: S.dd };
  if (t === 'zones2') return { name: 'Z' + (i + 2), o: '', t: '' };
  if (t === 'drilled') return { name: 'DD-' + (i + 1), e: '', n: '', z: '', az: '', inc: '', from: '', to: '', eoh: '' };
  if (t === 'svRows') return { hole: last ? last.hole : (S.drilled[0] || {}).name || '', d: '', az: last ? last.az : '', inc: last ? last.inc : '' };
  if (t === 'ocRows') return { hole: last ? last.hole : (S.drilled[0] || {}).name || '', d: last && numOk(last.d) ? +last.d + 1 : '', alpha: '', beta: '', set: last ? last.set : 'A' };
  if (t === 'qcRows') return { id: '', type: last ? last.type : 'STD', ref: last ? last.ref : '', expected: last ? last.expected : '', sd: last ? last.sd : '', value: '', orig: '' };
  if (t === 'cpRows') return { name: 'C-' + (i + 1), e: '', n: '', z: '' };
  if (t === 'dipRows') return { d: last && numOk(last.d) ? +last.d + 50 : 0, dip: last ? last.dip : S.dip };
  return { hole: last ? last.hole : (S.drilled[0] || {}).name || '', from: last && last.to !== '' ? last.to : '', to: '', value: '' };
}
function afterData() { optCache.clear(); renderInputs(); run(); renderDrilledFit(); renderGrid(true); }
function gridOp(op) {
  const t = UI.gtab; if (t === 'results') return; if (t === 'icpts' && op !== 'csv') return; const L = t === 'icpts' ? [] : glist(t), cols = t === 'icpts' ? [] : gcols(t);
  if (op === 'add') { push(); L.push(blankRow(t, L.length)); if (t === 'holes') S.sel = L.length - 1; afterData(); const q = $('gridbox').querySelectorAll('tbody tr'); const inp = q[q.length - 1] && q[q.length - 1].querySelector('input'); if (inp) { inp.focus(); inp.scrollIntoView({ block: 'nearest' }); } return; }
  if (op === 'imp') return openImport(t);
  if (op === 'clear') { if (!L.length) return; push(); L.length = 0; if (t === 'holes') S.sel = 0; afterData(); toast(tr('gCleared')); return; }
  if (op === 'csv' && t === 'icpts') { const q = v => { const s2 = v == null ? '' : String(v); return /[",;\n]/.test(s2) ? '"' + s2.replace(/"/g, '""') + '"' : s2; }; download(new Blob(['\uFEFF' + [['hole', 'source', 'from', 'to', 'length', 'true_thickness', 'average', 'gt'], ...ICP.map(c => [c.hole, c.src, r2(c.from), r2(c.to), r2(c.len), Number.isFinite(c.tt) ? r2(c.tt) : '', r2(c.avg), r2(c.gt)])].map(r => r.map(q).join(',')).join('\r\n')], { type: 'text/csv' }), `${fileBase()}_intercepts.csv`); return; }
  if (op === 'csv') {
    const q = v => { const s = v == null ? '' : String(v); return /[",;\n\t]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const head = cols.map(c => c[0] === 'value' && S.assayName ? S.assayName : c[0]);
    const txt = '﻿' + [head, ...L.map(r => cols.map(c => r[c[0]]))].map(r => r.map(q).join(',')).join('\r\n');
    download(new Blob([txt], { type: 'text/csv' }), `${fileBase()}_${t}.csv`);
  }
}
function gridPaste(e) {
  const el = e.target; if (!el.matches || !el.matches('input[data-gc]')) return;
  const txt = (e.clipboardData || window.clipboardData).getData('text'); if (!/[\t\n]/.test(txt.replace(/\s+$/, ''))) return;
  e.preventDefault();
  let rows = txt.replace(/\r/g, '').replace(/\n+$/, '').split('\n').map(l => l.split('\t'));
  const t = UI.gtab, cols = gcols(t), L = glist(t), i0 = +(el.dataset.gi ?? el.dataset.i), j0 = +el.dataset.gc;
  const numCols = rows[0].map((v, dj) => cols[j0 + dj]).filter((c, dj) => c && c[2] !== 'text').length;
  if (rows.length > 1 && numCols && rows[0].every((v, dj) => { const c = cols[j0 + dj]; return !c || c[2] === 'text' || (v.trim() !== '' && !Number.isFinite(PL.num(v))); })) rows = rows.slice(1);  // a copied header row
  push();
  rows.forEach((r, di) => { const i = i0 + di; if (!L[i]) L[i] = blankRow(t, i);
    r.forEach((v, dj) => { const c = cols[j0 + dj]; if (!c) return; const s = v.trim(); if (c[2] === 'text') L[i][c[0]] = s; else { const x = PL.num(s); L[i][c[0]] = Number.isFinite(x) ? x : ''; } }); });
  afterData(); toast(tr('gPasted', { n: rows.length }));
}

/* ---------- summaries in the panel (lists are edited in the grid) ---------- */
const SUMM = { trlist: 'trenches', znlist: 'zones2', drlist: 'drilled' };
function listSummary(id, list) {
  const L = S[list] || [], names = L.slice(0, 8).map(r => esc(r.name || '?')).join(', ') + (L.length > 8 ? ' …' : '');
  $(id).innerHTML = `<div class="sumrow"><span>${tr('nRows', { n: L.length })}${L.length ? ': <span dir="ltr">' + names + '</span>' : ''}</span><button type="button" data-act="g:${list}">${tr('gEdit')}</button></div>`;
}

/* ---------- assays ---------- */
function assayAvg(hole, from, to) {
  if (!(to > from)) return NaN; let s = 0, w = 0; const h = String(hole).trim();
  for (const a of S.assays || []) { if (String(a.hole).trim() !== h || a.value === '' || a.from === '' || a.to === '') continue; const f = +a.from, t = +a.to, v = +a.value; if (![f, t, v].every(Number.isFinite)) continue; const L = Math.min(t, to) - Math.max(f, from); if (L > 0) { s += v * L; w += L; } }
  return w > 0 ? s / w : NaN;
}
const asLabel = () => S.assayName || tr('asVal');

/* ---------- status bar ---------- */
function afterRun() {
  renderXsInfo(); renderOcInfo(); renderGam(); renderQcInfo(); renderSurfInfo(); renderDpInfo();
  const el = $('stmsg'); if (el) { const T = totals();
    el.textContent = [G.ok ? `UTM ${G.zone}${G.south ? 'S' : 'N'}  E ${fmt(G.E, 1)}  N ${fmt(G.N, 1)}` : tr('badCoord'), tr('stHoles', { n: T.n, N: T.N }), `${tr('stMeters')} ${fmt(T.total, 1)} ${tr('m')}`, GRID ? `DEM ${GRID.name || ''}`.trim() : '', LAYERS.length + VEC.length ? tr('stLayers', { n: LAYERS.length + VEC.length }) : ''].filter(Boolean).join('   ·   '); }
  const pn = $('pname'); if (pn) pn.textContent = S.name || tr('untitled');
  renderTree(); renderGrid();
}

/* ---------- project files: save, save as, recent ---------- */
function projBase(n) { return String(n || S.name || 'project').replace(/[^\p{L}\p{N}_-]+/gu, '_').slice(0, 60) || 'project'; }
function projectObj() {
  if (!S.pid) S.pid = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const o = Object.assign({}, S);
  if (GRID && GRID.nx * GRID.ny <= 2.6e6) o.demGrid = Object.assign(DEM.packGrid(GRID), { E0: GRID.E0, N0: GRID.N0, zone: GRID.zone, south: GRID.south, name: GRID.name });
  if (LAYERS.length) o.layers = layersForProject(); if (VEC.length) o.vectors = VEC.map(vmeta);
  return o;
}
async function remember(o) {
  try { const list = (await IDB.get('recent')) || [], ent = { id: o.pid, name: o.name || '', t: Date.now(), n: (o.holes || []).length, dem: !!o.demGrid, lay: (o.layers || []).length + (o.vectors || []).length };
    const L = [ent, ...list.filter(x => x.id !== ent.id)], drop = L.splice(8); await IDB.put('proj:' + ent.id, o); for (const d of drop) await IDB.put('proj:' + d.id, null); await IDB.put('recent', L); } catch (e) {}
}
function saveProject(name) { const o = projectObj(); download(new Blob([JSON.stringify(o)], { type: 'application/json' }), `${projBase(name)}.dhp.json`); remember(o); toast(tr('saved')); }
async function loadProjectObj(o) {
  if (!o || o.v !== 2 || !Array.isArray(o.holes)) throw new Error('bad');
  push(); o = Object.assign({}, o); const dg = o.demGrid, ly = o.layers, vv = o.vectors; delete o.demGrid; delete o.layers; delete o.vectors;
  S = migrate(Object.assign(clone(EX), o)); VEC = vv || []; saveVec(); LAYERS = ly ? await layersFromProject(ly) : []; saveLayers(); MAPV = null; optCache.clear();
  if (dg) { GRID = Object.assign(DEM.unpackGrid(dg), { E0: dg.E0, N0: dg.N0, zone: dg.zone, south: dg.south, name: dg.name }); DSRC = null; DEMERR = ''; GSTAMP++; saveGridIDB(); }
  renderInputs(); run(); renderDrilledFit();
}
function openSaveAs() { $('saname').value = S.name || ''; $('sadlg').hidden = false; setTimeout(() => $('saname').select(), 0); }
function doSaveAs() { const v = $('saname').value.trim(); if (!v) return; push(); S.name = v; S.pid = ''; $('sadlg').hidden = true; saveProject(v); renderInputs(); run(); }
async function openRecent() {
  const L = (await IDB.get('recent')) || [], el = $('reclist'), dt = t => new Date(t).toLocaleString(LG === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });
  el.innerHTML = L.length ? L.map(r => `<div class="rec"><div><b>${esc(r.name || tr('untitled'))}</b><small>${dt(r.t)} · ${tr('stHoles', { n: r.n, N: r.n })}${r.dem ? ' · DEM' : ''}${r.lay ? ' · ' + tr('stLayers', { n: r.lay }) : ''}</small></div><button type="button" class="pri" data-recopen="${r.id}">${tr('recOpen')}</button><button type="button" data-recdel="${r.id}" aria-label="${tr('del')}">×</button></div>`).join('') : `<p class="note">${tr('recNone')}</p>`;
  $('recdlg').hidden = false;
}
async function recOpen(id) { const o = await IDB.get('proj:' + id); if (!o) { toast(tr('badFile')); return; } try { await loadProjectObj(o); $('recdlg').hidden = true; remember(projectObj()); toast(tr('loaded')); } catch (e) { toast(tr('badFile')); } }
async function recDel(id) { const L = ((await IDB.get('recent')) || []).filter(x => x.id !== id); await IDB.put('recent', L); await IDB.put('proj:' + id, null); openRecent(); }

/* ---------- new project wizard ---------- */
const KEEPK = ['cur', 'cPerc', 'cCore', 'cHole', 'method', 'margin', 'tail', 'tailMethod', 'rigMax', 'rigMinInc', 'ovb', 'cCas', 'water', 'nqFrom', 'cCoreNQ', 'gamma', 'cGamma', 'gCal', 'sCore', 'sPerc', 'qaqc', 'cAssay', 'rPerc', 'rCore', 'shifts', 'move', 'mob', 'mobDays', 'contPct', 'contMin', 'cTrk', 'trkGrade', 'mc', 'mcN', 'mcConf', 'mcWin', 'aim', 'lift', 'drift', 'devR', 'ref', 'decl', 'pad', 'maxSlope', 'srad', 'shift', 'incMin', 'incMax', 'azDev', 'betaMin', 'depthTol', 'earth', 'inc', 'azMode', 'vertical', 'haloHW', 'haloFW', 'dDip', 'dDd', 'dT', 'dXY', 'dZ', 'mapGrid', 'expSize', 'imgCrs', 'imgZone', 'imgRad'];
function openNew() {
  const lab = (k, inner) => `<label><span>${tr(k)}</span>${inner}</label>`;
  $('npform').innerHTML = `<div class="row"><label style="flex:1"><span>${tr('name')}</span><input id="np-name" type="text" dir="auto" style="width:100%"></label></div>
<div class="row"><span class="seg" role="group"><button type="button" id="np-utm-b" aria-pressed="true">UTM</button><button type="button" id="np-geo-b" aria-pressed="false">${tr('latlon')}</button></span></div>
<div class="row" id="np-utm">${lab('zone', `<input id="np-zone" type="number" class="w5" min="1" max="60" value="${G.ok ? G.zone : 36}">`)}${lab('hemi', `<select id="np-hemi"><option value="N">${tr('north')}</option><option value="S"${G.south ? ' selected' : ''}>${tr('south')}</option></select>`)}${lab('hE', '<input id="np-e" type="number" step="0.1" class="wide">')}${lab('hN', '<input id="np-n" type="number" step="0.1" class="wide">')}</div>
<div class="row" id="np-geo" hidden>${lab('lat', '<input id="np-lat" class="wide" dir="ltr" placeholder="27.1020">')}${lab('lon', '<input id="np-lon" class="wide" dir="ltr" placeholder="33.2550">')}</div>
<div class="row">${lab('elev', '<input id="np-z0" type="number" step="0.1">')}${lab('dip', '<input id="np-dip" type="number" step="1" value="70">')}${lab('dd', '<input id="np-dd" type="number" step="1" value="120">')}${lab('t', '<input id="np-t" type="number" step="0.1" value="1">')}</div>
<p class="note">${tr('npZ0N')}</p>
<fieldset class="npkeep"><legend>${tr('npKeep')}</legend><label class="chk"><input type="checkbox" id="np-kcost" checked> ${tr('npKCost')}</label><label class="chk"><input type="checkbox" id="np-kdem"${GRID ? ' checked' : ''}${GRID ? '' : ' disabled'}> ${tr('npKDem')}</label><label class="chk"><input type="checkbox" id="np-kimg"${LAYERS.length ? ' checked' : ''}${LAYERS.length ? '' : ' disabled'}> ${tr('npKImg')}</label><label class="chk"><input type="checkbox" id="np-kvec"${VEC.length ? ' checked' : ''}${VEC.length ? '' : ' disabled'}> ${tr('npKVec')}</label></fieldset>
<ul class="msgs" id="npmsg"></ul>`;
  $('newdlg').hidden = false; setTimeout(() => $('np-name').focus(), 0);
}
function npCs(geoCs) { $('np-utm').hidden = geoCs; $('np-geo').hidden = !geoCs; $('np-utm-b').setAttribute('aria-pressed', !geoCs); $('np-geo-b').setAttribute('aria-pressed', geoCs); }
function createNew() {
  const v = id => $(id).value.trim(), geoCs = $('np-geo-b').getAttribute('aria-pressed') === 'true', err = [];
  const name = v('np-name') || tr('untitled');
  let co;
  if (geoCs) { const la = DH.parseAngle(v('np-lat')), lo = DH.parseAngle(v('np-lon')); if (!(Math.abs(la) < 84 && Math.abs(lo) <= 180)) err.push(tr('badCoord')); co = { cs: 'geo', lat: v('np-lat'), lon: v('np-lon') }; }
  else { const z = +v('np-zone'), e = +v('np-e'), n = +v('np-n'); if (!(z >= 1 && z <= 60 && e > 100000 && e < 900000 && n >= 0 && n < 1e7) || v('np-e') === '' || v('np-n') === '') err.push(tr('badCoord')); co = { cs: 'utm', zone: z, hemi: v('np-hemi'), e0: e, n0: n }; }
  const dip = +v('np-dip'), dd = +v('np-dd'), t = +v('np-t');
  if (!(dip > 0 && dip <= 90) || !(dd >= 0 && dd <= 360) || !(t > 0)) err.push(tr('badIn'));
  if (err.length) { $('npmsg').innerHTML = err.map(x => `<li class="e">${x}</li>`).join(''); return; }
  push(); const old = S, kCost = $('np-kcost').checked;
  const N = clone(EX); if (kCost) KEEPK.forEach(k => { if (k in old) N[k] = clone(old[k]); });
  Object.assign(N, co, { name, dip, dd, t, trenches: [], zones2: [], drilled: [], svRows: [], assays: [], assayName: kCost ? old.assayName || '' : '', readings: '', surveys: '', pm: 'slope', dref: 'exp', sel: 0, pid: '', fv: 'sec', plunge: 0 });
  if (!$('np-kdem').checked) { GRID = null; DSRC = null; DEMERR = ''; GSTAMP++; saveGridIDB(); }
  if (!$('np-kimg').checked) { LAYERS = []; saveLayers(); }
  if (!$('np-kvec').checked) { VEC = []; saveVec(); }
  S = N; geo(); let z0 = v('np-z0') === '' ? NaN : +v('np-z0');
  if (!Number.isFinite(z0)) { const gv = gridView(); const zd = gv ? DEM.zAt(gv, 0, 0) : NaN; z0 = Number.isFinite(zd) ? r2(zd) : 0; }
  S.z0 = z0; S.holes = [25, 50, 75].map((D, k) => ({ name: 'DH-' + (k + 1), D, pz: z0, off: 0 }));
  MAPV = null; optCache.clear(); $('newdlg').hidden = true;
  renderInputs(); run(); renderDrilledFit(); nav('st-exp'); toast(tr('npDone'));
}

/* ---------- table import wizard (CSV / TXT / XLSX) ---------- */
const IFIELDS = {
  holes: [['name', 'hName', 1], ['D', 'hD'], ['off', 'hOff'], ['pz', 'hPz'], ['E', 'hE'], ['N', 'hN']],
  trenches: [['name', 'hName', 1], ['E', 'hE', 1], ['N', 'hN', 1], ['z', 'drZ'], ['dip', 'dip'], ['dd', 'dd']],
  zones2: [['name', 'hName'], ['o', 'znO', 1], ['t', 'znT', 1]],
  drilled: [['name', 'hName', 1], ['E', 'hE', 1], ['N', 'hN', 1], ['z', 'drZ', 1], ['az', 'drAz'], ['inc', 'drInc'], ['from', 'drFrom'], ['to', 'drTo'], ['eoh', 'drEoh']],
  svRows: [['hole', 'thHole', 1], ['d', 'svD', 1], ['az', 'drAz', 1], ['inc', 'drInc', 1]],
  assays: [['hole', 'thHole', 1], ['from', 'drFrom', 1], ['to', 'drTo', 1], ['value', 'asVal', 1]],
  icpt: [['hole', 'thHole', 1], ['from', 'drFrom', 1], ['to', 'drTo', 1], ['code', 'ipCode', 1]],
  ocRows: [['hole', 'thHole', 1], ['d', 'svD', 1], ['alpha', 'ocA', 1], ['beta', 'ocB', 1], ['set', 'ocSet']],
  qcRows: [['id', 'qcId'], ['type', 'qcType', 1], ['ref', 'qcRef'], ['expected', 'qcExp'], ['sd', 'qcSd'], ['value', 'qcVal', 1], ['orig', 'qcOrig']],
  cpRows: [['name', 'hName'], ['E', 'hE', 1], ['N', 'hN', 1], ['z', 'drZ', 1]]
};
const nh = s => String(s).toLowerCase().replace(/[\s_\-.()\[\]/#°%]+/g, '');
const HN = ['hole', 'holeid', 'bhid', 'dhid', 'name', 'id', 'well', 'borehole', 'اسم', 'الاسم', 'البئر', 'بئر', 'رقمالبئر', 'الحفرة'];
const SYN = {
  name: HN.concat(['trench', 'trenchid', 'zone', 'الخندق', 'خندق', 'النطاق']), hole: HN,
  E: ['e', 'east', 'easting', 'x', 'utme', 'xcoord', 'eastingm', 'lon', 'long', 'longitude', 'lng', 'شرق', 'شرقي', 'الشرقي', 'الشرقيات', 'خطالطول', 'طول'],
  N: ['n', 'north', 'northing', 'y', 'utmn', 'ycoord', 'northingm', 'lat', 'latitude', 'شمال', 'شمالي', 'الشمالي', 'الشماليات', 'خطالعرض', 'عرض'],
  z: ['z', 'rl', 'elev', 'elevation', 'collarz', 'collarrl', 'zcoord', 'height', 'alt', 'altitude', 'الارتفاع', 'منسوب', 'المنسوب', 'الإرتفاع'],
  pz: ['pz', 'padz', 'padelev', 'padrl', 'collarz', 'rl', 'elev', 'elevation', 'z', 'منسوب', 'المنسوب', 'الارتفاع'],
  dip: ['dip', 'الميل', 'ميل'], dd: ['dd', 'dipdir', 'dipdirection', 'dipazimuth', 'dipaz', 'اتجاهالميل'],
  az: ['az', 'azi', 'azim', 'azimuth', 'brg', 'bearing', 'السمت', 'سمت', 'الاتجاه'],
  inc: ['inc', 'incl', 'inclination', 'dip', 'angle', 'plunge', 'الميل', 'ميل', 'زاويةالميل'],
  d: ['depth', 'd', 'at', 'distance', 'md', 'surveydepth', 'العمق', 'عمق'],
  from: ['from', 'depthfrom', 'fromm', 'start', 'من', 'منعمق'], to: ['to', 'depthto', 'tom', 'end', 'إلى', 'الى', 'حتى', 'الىعمق'],
  eoh: ['eoh', 'maxdepth', 'totaldepth', 'depth', 'length', 'td', 'finaldepth', 'العمقالكلي', 'العمقالنهائي', 'الطول', 'العمق'],
  D: ['d', 'depth', 'targetdepth', 'tdepth', 'العمق', 'عمقالهدف'], off: ['off', 'offset', 'along', 'alongstrike', 'الإزاحة', 'ازاحة', 'الازاحة'],
  o: ['o', 'offset', 'sep', 'separation', 'distance', 'الإزاحة', 'المسافة', 'الازاحة'], t: ['t', 'thick', 'thickness', 'width', 'truewidth', 'السمك', 'سمك'],
  value: ['value', 'result', 'grade', 'assay', 'ppm', 'u', 'eu', 'u3o8', 'uppm', 'euppm', 'th', 'thppm', 'au', 'augt', 'cu', 'cupct', 'القيمة', 'التركيز', 'المحتوى'],
  alpha: ['alpha', 'a', 'alfa', 'alphadeg', 'ألفا', 'الفا'], beta: ['beta', 'b', 'betadeg', 'بيتا'], set: ['set', 'family', 'joint', 'jointset', 'المجموعة', 'العائلة'],
  id: ['id', 'sampleid', 'sample', 'رقمالعينة', 'العينة'], type: ['type', 'qctype', 'kind', 'النوع'], ref: ['ref', 'standard', 'crm', 'stdname', 'المعيار'], expected: ['expected', 'certified', 'cert', 'value_exp', 'المتوقع'], sd: ['sd', 'stdev', 'sigma', 'الانحراف'], orig: ['orig', 'original', 'parent', 'الأصل', 'الاصلية'],
  code: ['code', 'lith', 'lithology', 'litho', 'zone', 'ore', 'flag', 'unit', 'domain', 'الوحدة', 'الرمز', 'الصخر', 'نوعالصخر', 'النطاق']
};
let IMP = null;
const IMPT = ['holes', 'trenches', 'zones2', 'drilled', 'svRows', 'assays', 'icpt', 'ocRows', 'qcRows', 'cpRows'];
function openImport(t) { IMP = { target: IMPT.includes(t) ? t : 'holes', sheets: null, sheet: 0, hdr: true, map: {}, mode: t === 'holes' ? 'replace' : 'append', coord: 'utm', codeVal: '' }; renderImp(); $('impdlg').hidden = false; $('ip-file').click(); }
function impTable() { const sh = IMP.sheets && IMP.sheets[IMP.sheet]; if (!sh) return { head: [], data: [] }; const rows = sh.rows, w = Math.max(0, ...rows.slice(0, 200).map(r => r.length));
  const head = IMP.hdr ? Array.from({ length: w }, (_, j) => String(rows[0][j] ?? '').trim() || tr('ipCol', { n: j + 1 })) : Array.from({ length: w }, (_, j) => tr('ipCol', { n: j + 1 }));
  return { head, data: IMP.hdr ? rows.slice(1) : rows }; }
function impGuessHdr() { const r = IMP.sheets[IMP.sheet].rows; IMP.hdr = r.length > 1 && r[0].some(v => v !== '' && !Number.isFinite(PL.num(v))) && r[1].some(v => Number.isFinite(PL.num(v))); }
function impGuessMap() {
  const { head } = impTable(), F = IFIELDS[IMP.target], used = new Set(), m = {}; let mem = {};
  try { mem = (JSON.parse(localStorage.getItem('dhp2-ipmap') || '{}'))[IMP.target] || {}; } catch (e) {}
  for (const [f] of F) { const j = head.indexOf(mem[f]); if (IMP.hdr && j >= 0 && !used.has(j)) { m[f] = j; used.add(j); } }
  for (const pass of [0, 1]) for (const [f] of F) { if (m[f] != null || !IMP.hdr) continue; const syn = SYN[f] || [];
    const j = head.findIndex((h, k) => !used.has(k) && (pass === 0 ? syn.includes(nh(h)) : syn.some(s => s.length > 1 && nh(h).startsWith(s)))); if (j >= 0) { m[f] = j; used.add(j); } }
  if (!IMP.hdr) F.forEach(([f], k) => { if (k < head.length) m[f] = k; });
  IMP.map = m; impGuessCoord();
}
function impGuessCoord() { const { data } = impTable(), m = IMP.map; if (m.E == null || m.N == null) return; const xs = data.slice(0, 50).map(r => [PL.num(r[m.E]), PL.num(r[m.N])]).filter(p => p.every(Number.isFinite));
  IMP.coord = xs.length && xs.every(([x, y]) => Math.abs(x) <= 180 && Math.abs(y) <= 90) ? 'geo' : 'utm'; }
function renderImp() {
  const f = $('ipform'), opt = (v, cur, lab) => `<option value="${v}"${String(v) === String(cur) ? ' selected' : ''}>${lab}</option>`;
  let h = `<div class="row"><button type="button" class="pri" id="ip-pick">${tr('ipPick')}</button><span class="note" style="margin:0;align-self:center" dir="auto">${IMP.sheets ? esc(IMP.name) : tr('ipPickN')}</span></div>
<div class="row"><label><span>${tr('ipTarget')}</span><select id="ip-target">${IMPT.map(t => opt(t, IMP.target, tr('ipT_' + t))).join('')}</select></label>`;
  if (IMP.sheets && IMP.sheets.length > 1) h += `<label><span>${tr('ipSheet')}</span><select id="ip-sheet">${IMP.sheets.map((s, k) => opt(k, IMP.sheet, esc(s.name))).join('')}</select></label>`;
  h += `<label class="chk"><input type="checkbox" id="ip-hdr"${IMP.hdr ? ' checked' : ''}> ${tr('ipHdr')}</label>`;
  if (IMP.target !== 'icpt') h += `<label><span>${tr('ipMode')}</span><select id="ip-mode">${opt('append', IMP.mode, tr('ipAppend'))}${opt('replace', IMP.mode, tr('ipReplace'))}</select></label>`;
  if (IFIELDS[IMP.target].some(x => x[0] === 'E')) h += `<label><span>${tr('ipCoord')}</span><select id="ip-coord">${opt('utm', IMP.coord, tr('ipUtm', { z: G.ok ? G.zone + (G.south ? 'S' : 'N') : '?' }))}${opt('geo', IMP.coord, tr('ipGeo'))}</select></label>`;
  if (IMP.target === 'icpt') h += `<label><span>${tr('ipCodeVal')}</span><input id="ip-codeval" type="text" dir="auto" value="${esc(IMP.codeVal)}" style="width:8em"></label>`;
  h += '</div>';
  if (IMP.target === 'icpt') h += `<p class="note">${tr('ipIcptN')}</p>`;
  if (IMP.target === 'holes') h += `<p class="note">${tr('ipHolesN')}</p>`;
  const { head, data } = impTable();
  if (IMP.sheets) {
    h += `<div class="ipmap scroll"><table><thead><tr>${IFIELDS[IMP.target].map(([fl, k, req]) => `<th>${esc(fl === 'value' && S.assayName ? S.assayName : tr(k))}${req ? ' *' : ''}</th>`).join('')}</tr></thead><tbody><tr>` +
      IFIELDS[IMP.target].map(([fl]) => `<td><select data-ipf="${fl}">${opt('', IMP.map[fl] ?? '', '—')}${head.map((c, j) => opt(j, IMP.map[fl] ?? '', esc(c))).join('')}</select></td>`).join('') + '</tr></tbody></table></div>';
  }
  f.innerHTML = h;
  const mapped = new Set(Object.values(IMP.map).map(Number));
  $('ipprev').innerHTML = IMP.sheets ? `<p class="note" style="margin:8px 0 4px">${tr('ipPrev', { n: data.length })}</p><table class="ipprev"><thead><tr>${head.map((c, j) => `<th${mapped.has(j) ? ' class="on"' : ''}>${esc(c)}</th>`).join('')}</tr></thead><tbody>${data.slice(0, 8).map(r => `<tr>${head.map((c, j) => `<td${mapped.has(j) ? ' class="on"' : ''}>${esc(r[j] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
  $('ipmsg').textContent = ''; $('ip-ok').disabled = !IMP.sheets;
}
async function impFile(f) {
  try {
    let sheets;
    if (/\.xlsx$/i.test(f.name)) sheets = await PL.readXLSX(await f.arrayBuffer(), IMG.unzip);
    else if (/\.xls$/i.test(f.name)) throw new Error(tr('ipXls'));
    else { const buf = await f.arrayBuffer(); let txt; try { txt = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch (e) { txt = new TextDecoder('windows-1256').decode(buf); } sheets = [{ name: f.name, rows: PL.parseDelimited(txt) }]; }
    sheets = sheets.filter(s => s.rows.length); if (!sheets.length) throw new Error(tr('ipEmpty'));
    Object.assign(IMP, { name: f.name, sheets, sheet: 0 }); impGuessHdr(); impGuessMap(); renderImp();
  } catch (err) { $('ipmsg').textContent = tr('ipErr', { e: err.message || err }); }
}
function impApply() {
  const t = IMP.target, F = IFIELDS[t], m = IMP.map, { head, data } = impTable(), msg = $('ipmsg');
  const miss = F.filter(([f, , req]) => req && (m[f] == null || m[f] === '')).map(([f, k]) => f === 'value' && S.assayName ? S.assayName : tr(k));
  if (t === 'holes' && m.D == null && m.E == null) miss.push(tr('hD'));
  if (miss.length) { msg.textContent = tr('ipMiss', { f: miss.join(', ') }); return; }
  if ((m.E != null || m.N != null) && !G.ok && IMP.coord === 'geo') { msg.textContent = tr('badCoord'); return; }
  geo(); const zone = G.ok ? G.zone : null, south = G.ok ? G.south : false;
  const out = []; let skipped = 0;
  for (const r of data) {
    const o = {};
    for (const [f] of F) { const raw = m[f] == null || m[f] === '' ? '' : r[+m[f]]; if (['name', 'hole', 'code', 'set', 'id', 'type', 'ref'].includes(f)) o[f] = String(raw ?? '').trim(); else { const x = PL.num(raw); o[f] = Number.isFinite(x) ? x : ''; } }
    if (F.some(([f, , req]) => req && o[f] === '')) { skipped++; continue; }
    if (o.E !== undefined && o.E !== '' && o.N !== '') {
      if (IMP.coord === 'geo') { const zz = zone || DH.zoneOf(o.E), u = DH.ll2utm(o.N, o.E, zz); o.lat = o.N; o.lon = o.E; o.E = r2(u.E); o.N = r2(u.N); }
      else if (zone) { const b = DH.utm2ll(o.E, o.N, zone, south); o.lat = b.lat; o.lon = b.lon; }
    }
    out.push(o);
  }
  if (!out.length) { msg.textContent = tr('ipNone', { s: skipped }); return; }
  try { const all = JSON.parse(localStorage.getItem('dhp2-ipmap') || '{}'); if (IMP.hdr) { all[t] = Object.fromEntries(Object.entries(m).filter(([, j]) => j !== '' && j != null).map(([f, j]) => [f, head[+j]])); localStorage.setItem('dhp2-ipmap', JSON.stringify(all)); } } catch (e) {}
  push(); let note = '';
  const put = (list, rows) => { if (IMP.mode === 'replace') S[list] = rows; else S[list] = (S[list] || []).concat(rows); };
  const dflt = (v, d) => v === '' || v == null ? d : v;
  if (t === 'trenches') put('trenches', out.map((o, k) => ({ name: o.name || 'T-' + (k + 1), e: o.E, n: o.N, z: dflt(o.z, S.z0), dip: dflt(o.dip, S.dip), dd: dflt(o.dd, S.dd) })));
  else if (t === 'zones2') put('zones2', out.map((o, k) => ({ name: o.name || 'Z' + (k + 2), o: o.o, t: o.t })));
  else if (t === 'drilled') put('drilled', out.map(o => ({ name: o.name, e: o.E, n: o.N, z: o.z, az: o.az, inc: o.inc === '' ? '' : Math.abs(o.inc), from: o.from, to: o.to, eoh: o.eoh })));
  else if (t === 'svRows') put('svRows', out.map(o => ({ hole: o.hole, d: o.d, az: o.az, inc: Math.abs(o.inc) })));
  else if (t === 'assays') put('assays', out.map(o => ({ hole: o.hole, from: o.from, to: o.to, value: o.value })));
  else if (t === 'ocRows') put('ocRows', out.map(o => ({ hole: o.hole, d: o.d, alpha: o.alpha, beta: o.beta, set: o.set || 'A' })));
  else if (t === 'qcRows') put('qcRows', out.map(o => ({ id: o.id, type: o.type, ref: o.ref, expected: o.expected, sd: o.sd, value: o.value, orig: o.orig })));
  else if (t === 'cpRows') put('cpRows', out.map((o, k) => ({ name: o.name || 'C-' + (k + 1), e: o.E, n: o.N, z: o.z })));
  else if (t === 'holes') {
    const fix = out.some(o => o.E !== '' && o.E !== undefined && o.N !== '');
    const rows = out.map((o, k) => { const H = { name: o.name || 'DH-' + (k + 1), D: dflt(o.D, 50), pz: dflt(o.pz, S.z0), off: dflt(o.off, 0) };
      if (fix && o.E !== '' && o.N !== '') { H.pe = o.E; H.pn = o.N; if (Number.isFinite(o.lat)) { H.plat = (+o.lat).toFixed(6); H.plon = (+o.lon).toFixed(6); } } return H; });
    put('holes', rows); if (fix) S.pm = 'fix'; S.sel = 0; if (!S.holes.length) S.holes = rows;
  } else if (t === 'icpt') {
    const want = String(IMP.codeVal).trim().toLowerCase(); if (!want) { hist.pop(); msg.textContent = tr('ipCodeNeed'); return; }
    const by = new Map(); for (const o of out) { if (String(o.code).trim().toLowerCase() !== want || !(o.to > o.from)) continue; const g = by.get(o.hole) || { from: Infinity, to: -Infinity, n: 0 }; g.from = Math.min(g.from, o.from); g.to = Math.max(g.to, o.to); g.n++; by.set(o.hole, g); }
    let upd = 0; const missing = [];
    for (const [h, g] of by) { const D = (S.drilled || []).find(d => String(d.name).trim() === h); if (!D) { missing.push(h); continue; } D.from = r2(g.from); D.to = r2(g.to); upd++; }
    note = ' ' + tr('ipIcptDone', { u: upd, m: missing.length ? missing.join(', ') : '–' });
    if (!upd) { hist.pop(); msg.textContent = tr('ipNone', { s: skipped }) + note; return; }
  }
  $('impdlg').hidden = true; afterData(); gridTab(t === 'icpt' ? 'drilled' : t);
  toast(tr('ipDone', { n: out.length, s: skipped }) + note);
}

/* ---------- action dispatcher ---------- */
function closeMenus() { document.querySelectorAll('#menubar .menu.open').forEach(m => { m.classList.remove('open'); m.querySelector('.mtop').setAttribute('aria-expanded', 'false'); }); }
function openMenu(m, focus) { closeMenus(); m.classList.add('open'); m.querySelector('.mtop').setAttribute('aria-expanded', 'true'); if (focus) { const b = m.querySelector('.dd button'); if (b) b.focus(); } }
function act(a) {
  if (a.startsWith('n:')) return nav(a.slice(2));
  if (a.startsWith('g:')) return gridTab(a.slice(2));
  const A = {
    new: openNew, recent: openRecent, saveas: openSaveAs, bs: () => saveProject(), imp: () => openImport(UI.gtab === 'results' ? 'holes' : UI.gtab),
    mth: () => { $('mthdlg').hidden = false; }, about: () => { $('aboutdlg').hidden = false; },
    'tg-side': () => { UI.side = !UI.side; saveUI(); applyUI(); }, 'tg-props': () => { UI.props = !UI.props; saveUI(); applyUI(); },
    'tg-grid': () => { UI.grid = !UI.grid; saveUI(); applyUI(); }
  };
  if (A[a]) return A[a](); if (clicks[a]) return clicks[a]();
}
function wireMenu() {
  document.addEventListener('click', e => {
    const top = e.target.closest('.mtop');
    if (top) { const m = top.parentElement; if (m.classList.contains('open')) closeMenus(); else openMenu(m); e.stopImmediatePropagation(); return; }
    if (!e.target.closest('#menubar .dd')) closeMenus();
  }, true);
  $('menubar').addEventListener('mouseover', e => { const top = e.target.closest('.mtop'); if (top && document.querySelector('#menubar .menu.open') && !top.parentElement.classList.contains('open')) openMenu(top.parentElement); });
  $('menubar').addEventListener('keydown', e => {
    const m = e.target.closest('.menu'); if (!m) return; const items = [...m.querySelectorAll('.dd button')], i = items.indexOf(document.activeElement), tops = [...document.querySelectorAll('#menubar .menu')], ti = tops.indexOf(m), rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!m.classList.contains('open')) openMenu(m, true); else items[(i + 1) % items.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (m.classList.contains('open')) items[(i - 1 + items.length) % items.length].focus(); }
    else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const d = (e.key === 'ArrowRight') !== rtl ? 1 : -1, n = tops[(ti + d + tops.length) % tops.length]; e.preventDefault(); if (m.classList.contains('open')) openMenu(n, true); else n.querySelector('.mtop').focus(); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (document.querySelector('#menubar .menu.open')) { const m = document.querySelector('#menubar .menu.open'); closeMenus(); m.querySelector('.mtop').focus(); return; } const d = [...document.querySelectorAll('.modal')].find(x => !x.hidden && x.id !== 'gcpdlg'); if (d) { d.hidden = true; return; } }
    const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey;
    if (c && !e.altKey && k === 's') { e.preventDefault(); if (e.shiftKey) openSaveAs(); else saveProject(); }
    else if (c && !e.altKey && k === 'o') { e.preventDefault(); clicks.bo(); }
    else if (c && e.altKey && k === 'n') { e.preventDefault(); openNew(); }
    else if (c && !e.altKey && k === 'i') { e.preventDefault(); act('imp'); }
    else if (c && !e.shiftKey && k === 'z' && !/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '')) { e.preventDefault(); clicks.bu(); }
  });
  document.querySelectorAll('.vsplit,.hsplit').forEach(sp => sp.addEventListener('pointerdown', e => {
    e.preventDefault(); sp.setPointerCapture(e.pointerId); const rtl = document.documentElement.dir === 'rtl', M = $('main').getBoundingClientRect(), B = $('bottom').getBoundingClientRect();
    const mv = ev => { const k = sp.dataset.split;
      if (k === 'grid') { UI.hg = Math.round(clamp(B.bottom - ev.clientY, 90, window.innerHeight * 0.75)); UI.grid = true; }
      else if (k === 'side') UI.ws = Math.round(clamp(rtl ? M.right - ev.clientX : ev.clientX - M.left, 230, Math.min(720, M.width * 0.5)));
      else UI.wp = Math.round(clamp(rtl ? ev.clientX - M.left : M.right - ev.clientX, 240, Math.min(760, M.width * 0.5)));
      applyUI(); };
    const up = () => { sp.removeEventListener('pointermove', mv); sp.removeEventListener('pointerup', up); saveUI(); };
    sp.addEventListener('pointermove', mv); sp.addEventListener('pointerup', up);
  }));
  $('gridbox').addEventListener('paste', gridPaste);
  $('ip-file').addEventListener('change', async e => { const f = e.target.files[0]; e.target.value = ''; if (f) await impFile(f); });
  $('ipform').addEventListener('change', e => { const el = e.target; if (!IMP) return;
    if (el.id === 'ip-target') { IMP.target = el.value; IMP.mode = IMP.target === 'holes' ? 'replace' : 'append'; if (IMP.sheets) impGuessMap(); }
    else if (el.id === 'ip-sheet') { IMP.sheet = +el.value; impGuessHdr(); impGuessMap(); }
    else if (el.id === 'ip-hdr') { IMP.hdr = el.checked; impGuessMap(); }
    else if (el.id === 'ip-mode') IMP.mode = el.value; else if (el.id === 'ip-coord') IMP.coord = el.value; else if (el.id === 'ip-codeval') IMP.codeVal = el.value;
    else if (el.dataset.ipf) { IMP.map[el.dataset.ipf] = el.value === '' ? null : +el.value; if (el.dataset.ipf === 'E' || el.dataset.ipf === 'N') impGuessCoord(); }
    renderImp(); });
  $('ipform').addEventListener('input', e => { if (e.target.id === 'ip-codeval' && IMP) IMP.codeVal = e.target.value; });
  let rzo; if (window.ResizeObserver) new ResizeObserver(() => { clearTimeout(rzo); rzo = setTimeout(() => run(), 90); }).observe($('center'));
}

/* ================= v2.6: structure tools, surfaces, logs, QA/QC, analysis ================= */
// ---------- contact geometry from the inputs: dip with depth, cross-fault ----------
function dipRowsOk() { return (S.dipRows || []).filter(r => numOk(r.d) && +r.dip > 0 && +r.dip < 90); }
function v26Params(ddG) {
  const o = {};
  if (S.dpOn && dipRowsOk().length) { const R0 = dipRowsOk(), e = +S.dDip || 0; o.profs = [STX.dipProfile(R0, 0), STX.dipProfile(R0, -e), STX.dipProfile(R0, e)]; }
  if (S.cfOn && G.ok && +S.cfDip > 0) {
    const n = DH.normal(+S.cfDip, toGrid(+S.cfDd)), Pc = numOk(S.cfE) && numOk(S.cfN) ? [+S.cfE - G.E, +S.cfN - G.N, 0] : [0, 0, 0];
    const sk = [-Math.cos(ddG * RAD), Math.sin(ddG * RAD), 0], hv = +S.cfHeave || 0;
    o.cf = { n, c: n[0] * Pc[0] + n[1] * Pc[1] + n[2] * Pc[2], D: [sk[0] * hv, sk[1] * hv, -(+S.cfThrow || 0)], P: Pc };
  }
  return o;
}

// ---------- target surface (contact, cupola roof) from points: thin-plate spline ----------
let SURF = null;
const surfCache = new Map();
function surfModel() {
  SURF = null; if (!S.sfOn || !G.ok) return null;
  const pts = (S.cpRows || []).filter(r => [r.e, r.n, r.z].every(numOk)).map(r => [+r.e - G.E, +r.n - G.N, +r.z - (+S.z0)]);
  if (S.sfExp) pts.push([0, 0, 0]);
  if (S.sfDrl && DRL) DRL.holes.forEach(h => { if (h.hw) pts.push(h.hw.slice()); });
  if (pts.length < 3) { SURF = { err: 'sfFew', n: pts.length }; return SURF; }
  const key = JSON.stringify([pts, +S.sfSm || 0]); let c = surfCache.get(key);
  if (!c) { const f = STX.tps(pts, +S.sfSm || 0); c = { f, loo: f ? STX.tpsLOO(pts, +S.sfSm || 0) : NaN }; surfCache.set(key, c); if (surfCache.size > 20) surfCache.delete(surfCache.keys().next().value); }
  if (!c.f) { SURF = { err: 'sfBad' }; return SURF; }
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), d = [];
  for (let i = 0; i < pts.length; i++) { let m = Infinity; for (let j = 0; j < pts.length; j++) if (i !== j) m = Math.min(m, Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1])); d.push(m); }
  d.sort((a, b) => a - b); const spacing = d[Math.floor(d.length / 2)] || 50;
  const unc = numOk(S.sfUnc) ? +S.sfUnc : Number.isFinite(c.loo) ? c.loo : 0;
  SURF = { f: c.f, pts, loo: c.loo, unc, spacing, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
  return SURF;
}
function planSurf(H) {
  const name = H.name, SF = SURF; if (!SF || SF.err) return failR(name, SF ? SF.err : 'sfFew', { n: SF ? SF.n || 0 : 0 });
  if (S.pm === 'opt') return failR(name, 'sfOpt');
  const f = SF.f, P0 = P, ddG = P0.dd * RAD, dh = [Math.sin(ddG), Math.cos(ddG), 0];
  const h = S.vertical ? [0, 0, -1] : STX.dirOf(toGrid(+S.az), +S.inc);
  const xy = (() => { if (S.cs === 'geo' && H.plat !== undefined && H.plat !== '') { const la = DH.parseAngle(H.plat), lo = DH.parseAngle(H.plon); if (Number.isFinite(la) && Number.isFinite(lo)) { const u = DH.ll2utm(la, lo, G.zone); return [u.E - G.E, u.N - G.N]; } } return numOk(H.pe) && numOk(H.pn) ? [+H.pe - G.E, +H.pn - G.N] : null; })();
  if (!xy) return failR(name, 'sfNeedXY');
  let C, T, sT;
  if (S.pm === 'fix') {
    let pz = +H.pz; if (!numOk(H.pz) && GV) pz = DEM.zAt(GV, xy[0], xy[1]); if (!Number.isFinite(pz)) return failR(name, 'needPad');
    C = [xy[0], xy[1], pz - P0.z0]; sT = STX.hitSurface(f, C, h); if (!(sT > 0)) return failR(name, 'sfNoHit'); T = [C[0] + sT * h[0], C[1] + sT * h[1], C[2] + sT * h[2]];
  } else {
    T = [xy[0], xy[1], f(xy[0], xy[1])];
    if (T[2] >= 0 && S.pm !== 'pad') return failR(name, 'sfAboveGround');
    if (S.pm === 'slope') { const g = Math.tan((+S.g || 0) * RAD), den = -h[2] + g * (h[0] * dh[0] + h[1] * dh[1]); sT = (g * (T[0] * dh[0] + T[1] * dh[1]) - T[2]) / den; if (!(den > 1e-6) || !(sT > 0)) return failR(name, 'slopeNo'); }
    else if (S.pm === 'pad') { const zc = +H.pz - P0.z0; if (!Number.isFinite(zc)) return failR(name, 'needPadZ'); sT = (T[2] - zc) / h[2]; if (!(sT > 0)) return failR(name, 'targetAbovePad2'); }
    else { if (!GV) return failR(name, 'needDem'); const c = TERRAIN.collarOnGround(GV, P0.z0, T, h); if (c.err) return failR(name, c.err); sT = c.s; }
    C = [T[0] - sT * h[0], T[1] - sT * h[1], T[2] - sT * h[2]];
    const s1 = STX.hitSurface(f, C, h); if (s1 > 0 && s1 < sT - 0.5) sT = s1;   // an earlier crossing of an undulating surface
  }
  const t = Math.max(0.1, +S.sfT || 1), f2 = S.sfSide === 'above' ? (x, y) => f(x, y) + t : (x, y) => f(x, y) - t, s2 = STX.hitSurface(f2, C, h);
  const entry = Math.min(sT, Number.isFinite(s2) ? s2 : sT), exit = Math.max(sT, Number.isFinite(s2) ? s2 : sT + t);
  const gr = f.grad(T[0], T[1]), nn = (v => { const L = Math.hypot(...v); return v.map(x => x / L); })([-gr[0], -gr[1], 1]), nh = Math.max(1e-6, Math.abs(nn[0] * h[0] + nn[1] * h[1] + nn[2] * h[2]));
  const beta = Math.asin(Math.min(1, nh)) / RAD, m = +S.margin || 0, du = SF.unc * nn[2] / nh;
  const a = Math.max(0, entry - (+S.haloHW || 0) / nh - du - m), b = exit + (+S.haloFW || 0) / nh + du + m;
  const r = { name, ok: true, warn: [], C, T, h, D: -T[2], sHW: sT, sFW: s2, entry, exit, fwSide: false, beta, lc: exit - entry, haloInL: (+S.haloHW || 0) / nh, haloOutL: (+S.haloFW || 0) / nh,
    zoneHits: [{ k: 0, o: 0, t, entry, exit, main: true }], lostDips: [], surf: { unc: SF.unc, du, far: f.dmin(T[0], T[1]) } };
  r.zoneWins = [[a, b]]; DH.finish(P0, r, [[a, b]]);
  const sinI = -h[2]; Object.assign(r, { inc: Math.asin(Math.min(1, sinI)) / RAD, azG: norm360(Math.atan2(h[0], h[1]) / RAD), xc: Math.hypot(C[0], C[1]), bearG: norm360(Math.atan2(C[0], C[1]) / RAD), zc: C[2], depthEntry: entry * sinI, depthExit: exit * sinI, depthEOH: r.eoh * sinI, secX: C[0] * dh[0] + C[1] * dh[1] });
  if (beta < 30) r.warn.push({ k: 'lowBeta', v: { b: beta, lc: r.lc, t } });
  if (r.surf.far > Math.max(50, 2 * SF.spacing)) r.warn.push({ k: 'sfFar', v: { d: r.surf.far } });
  return r;
}
function sfGridHoles() {
  const SF = surfModel(); if (!SF || SF.err) { toast(tr('sfFew', { n: SF ? SF.n || 0 : 0 })); return; }
  push(); const sp = Math.max(5, +S.sfGrid || 50), [x0, y0, x1, y1] = SF.box, out = [];
  for (let y = Math.ceil(y0 / sp) * sp; y <= y1 + 1e-9; y += sp) for (let x = Math.ceil(x0 / sp) * sp; x <= x1 + 1e-9; x += sp) {
    if (SF.f.dmin(x, y) > 1.5 * sp) continue; const dz = -SF.f(x, y); if (+S.rigMax > 0 && dz > +S.rigMax) continue;
    const H = { name: 'SF-' + (out.length + 1), D: Math.round(dz * 10) / 10, off: 0, pe: Math.round((G.E + x) * 10) / 10, pn: Math.round((G.N + y) * 10) / 10, pz: S.z0 };
    if (S.cs === 'geo') { const b = DH.utm2ll(G.E + x, G.N + y, G.zone, G.south); H.plat = b.lat.toFixed(6); H.plon = b.lon.toFixed(6); }
    out.push(H);
  }
  if (!out.length) { hist.pop(); toast(tr('sfGridNone')); return; }
  S.holes = out; S.sel = 0; optCache.clear(); renderInputs(); run(); toast(tr('sfGridDone', { n: out.length, s: sp }));
}

// ---------- oriented core ----------
let OCR = [], OCSETS = [];
function holeDirAt(name, d) {
  const hD = DRL && DRL.holes.find(h => String(h.name).trim() === String(name).trim());
  if (hD) { const a = PL.pathAt(hD.path, Math.max(0, d - 0.5)), b = PL.pathAt(hD.path, d + 0.5), v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...v); return { a: v.map(x => x / L), p: PL.pathAt(hD.path, d), src: 'drl' }; }
  const r = RES.find(x => x.ok && String(x.name).trim() === String(name).trim());
  if (r) { const a = ptAt(r, Math.max(0, d - 0.5)), b = ptAt(r, d + 0.5), v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...v); return { a: v.map(x => x / L), p: ptAt(r, d), src: 'plan' }; }
  return null;
}
function ocModel() {
  OCR = (S.ocRows || []).map(q => { if (!q || !numOk(q.d) || !numOk(q.alpha) || !numOk(q.beta)) return null; const hd = holeDirAt(q.hole, +q.d); if (!hd) return { err: 'ocNoHole' };
    const pl = STX.ocToPlane(hd.a, Math.min(90, Math.max(0, +q.alpha)), +q.beta, S.ocRef === 'TOH' ? 'TOH' : 'BOH'); return { dip: pl.dip, dd: pl.dd, n: pl.n, z: hd.p[2], set: String(q.set || '').trim() || 'A', src: hd.src }; });
  const by = new Map(); OCR.forEach(o => { if (o && !o.err) { if (!by.has(o.set)) by.set(o.set, []); by.get(o.set).push(o); } });
  OCSETS = [...by.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([k, L]) => ({ set: k, n: L.length, f: L.length >= 2 ? PL.fisherMean(L.map(o => ({ dip: o.dip, dd: o.dd }))) : { dip: L[0].dip, dd: L[0].dd, n: 1, a95: NaN, k: NaN }, rows: L }));
}
function renderOcInfo() {
  const el = $('ocinfo'); if (!el) return; pressed('oc-boh', S.ocRef !== 'TOH'); pressed('oc-toh', S.ocRef === 'TOH');
  const bad = OCR.filter(o => o && o.err).length;
  el.innerHTML = (OCSETS.length ? `<table class="ict"><thead><tr><th>${tr('ocSet')}</th><th>n</th><th>${tr('dip')}</th><th>${tr('dd')}</th><th>α95</th><th></th></tr></thead><tbody>` + OCSETS.map((s2, i) => `<tr><td>${esc(s2.set)}</td><td>${s2.n}</td><td>${fmt(s2.f.dip, 1)}°</td><td>${fmt(norm360(fromGrid(s2.f.dd)), 0)}°</td><td>${Number.isFinite(s2.f.a95) ? fmt(s2.f.a95, 1) + '°' : '–'}</td><td><button type="button" data-ocuse="${i}:main">${tr('ocUseMain')}</button> <button type="button" data-ocuse="${i}:b">${tr('ocUseB')}</button></td></tr>`).join('') + '</tbody></table>' : `<p class="note">${tr('ocNone')}</p>`) + (bad ? `<p class="note">${tr('ocBad', { n: bad })}</p>` : '');
}
function useSet(dip, ddGrid, target) {
  push(); if (target === 'main') { S.dip = r2(dip); S.dd = r2(norm360(fromGrid(ddGrid))); } else { S.xDip = r2(dip); S.xDd = r2(norm360(fromGrid(ddGrid))); S.xOn = true; S.xKind = 'fault2'; }
  optCache.clear(); renderInputs(); run(); toast(tr(target === 'main' ? 'ocUsedMain' : 'ocUsedB', { d: fmt(dip, 0), a: fmt(norm360(fromGrid(ddGrid)), 0) }));
}
// dip against depth from the oriented-core planes close to the main structure (bins of 20 m)
function dipFromCore() {
  const n0 = DH.normal(+S.dip, toGrid(+S.dd)), L = OCR.filter(o => o && !o.err && Math.abs(o.n[0] * n0[0] + o.n[1] * n0[1] + o.n[2] * n0[2]) >= Math.cos(25 * RAD) && o.z < 0);
  if (L.length < 2) { toast(tr('dpFew')); return; }
  const bins = new Map(); L.forEach(o => { const k = Math.floor(-o.z / 20); if (!bins.has(k)) bins.set(k, []); bins.get(k).push(o.dip); });
  push(); S.dipRows = [...bins.entries()].sort((a, b) => a[0] - b[0]).map(([k, v]) => ({ d: k * 20 + 10, dip: r2(v.reduce((a, b) => a + b, 0) / v.length) }));
  S.dpOn = true; optCache.clear(); renderInputs(); run(); gridTab('dipRows'); toast(tr('dpDone', { n: S.dipRows.length }));
}

// ---------- gamma logs (LAS) and significant intercepts ----------
let ICP = [];
/* best intercept of each hole. Grades of different kinds are never compared: chemical assays are preferred to gamma-derived eU
   when a hole has both, and the GT ranking is made only among intercepts of the same source and unit. */
function bestIcp(needMid) {
  const by = new Map(); ICP.forEach(c => { if (needMid && !c.mid) return; if (!by.has(c.hole)) by.set(c.hole, []); by.get(c.hole).push(c); });
  const best = new Map(); by.forEach((cs, h) => { const src = cs.some(c => c.src === 'assay') ? 'assay' : cs[0].src, pool = cs.filter(c => c.src === src && c.unit === cs.find(x => x.src === src).unit); best.set(h, pool.reduce((b, c) => !b || c.gt > b.gt ? c : b, null)); });
  return best;
}
async function loadLAS(files) {
  let n = 0; push();
  for (const f of files) {
    try { const L = STX.readLAS(await f.text()), mn = L.curves.map(c => c.mn.toUpperCase());
      let di = mn.findIndex(m => /^(DEPT|DEPTH|MD|DEP)$/.test(m)); if (di < 0) di = 0;
      // depth unit: from the depth curve, else from STRT in ~Well; feet are converted to metres, an unknown unit is flagged
      const du = String(L.curves[di].unit || (L.wellU && L.wellU.STRT) || '').trim().toUpperCase(), ft = /^(F|FT|FEET|FOOT)$/.test(du), dK = ft ? 0.3048 : 1;
      // candidate count curves: every curve but depth; prefer a curve whose unit is counts per second, then a gamma-like name
      const cand = L.curves.map((c, i) => ({ i, mn: c.mn, unit: c.unit || '' })).filter(c => c.i !== di);
      let gi = (cand.find(c => STX.isCpsUnit(c.unit) && /^(GR|GAM|GAMMA|CPS|TC|TOT|NGAM|GRC)/i.test(c.mn)) || cand.find(c => STX.isCpsUnit(c.unit)) || cand.find(c => /^(GR|GAM|GAMMA|CPS|TC|TOT|NGAM|GRC)/i.test(c.mn)) || cand[0] || {}).i;
      const depth = L.data[di]; if (!depth || gi == null || !L.data[gi] || depth.length < 2) throw new Error('no data');
      const rnd = v => Number.isFinite(v) ? Math.round(v * 100) / 100 : null;
      S.gLogs = S.gLogs || []; S.gLogs.push({ hole: (L.name || f.name.replace(/\.[^.]+$/, '')).trim(), file: f.name, curve: L.curves[gi].mn, unit: L.curves[gi].unit || '', depthUnit: ft ? 'ft→m' : (du || '?'),
        depth: depth.map(v => Math.round(v * dK * 1000) / 1000), cps: L.data[gi].map(rnd), cpsConfirm: false,
        alts: cand.map(c => ({ mn: c.mn, unit: c.unit, cps: L.data[c.i].map(rnd) })) }); n++;
    } catch (e) { toast(tr('lasErr', { f: f.name, e: e.message || e })); }
  }
  if (!n) { hist.pop(); return; }
  S.lasSel = S.gLogs.length - 1; renderInputs(); run(); nav('gamstep'); toast(tr('lasDone', { n }));
}
function logCpsOk(L) { const c = STX.unitClass(L.unit); return c === 'cps' || (c === 'none' && !!L.cpsConfirm); }
function logEU(L) { if (!logCpsOk(L)) return L.cps.map(() => NaN); return STX.gammaEU(L.cps.map(v => v == null ? NaN : +v), { k: +S.gK || 1, tau: +S.gTau || 0, bg: +S.gBg || 0 }); }
function logFlags(L) { return STX.gammaFlags(L.cps.map(v => v == null ? NaN : +v), { tau: +S.gTau || 0 }); }
function icModel() {
  ICP = []; const o = { cut: +S.icCut || 0, minLen: +S.icMin || 0, maxDil: +S.icDil || 0 };
  const add = (hole, src, iv, unit) => STX.intercepts(iv, o).forEach(c => ICP.push(Object.assign(c, { hole, src, unit })));
  if (S.icLog) (S.gLogs || []).forEach(L => add(L.hole, 'LAS', STX.toIntervals(L.depth, logEU(L)), 'eU ppm'));
  if (S.icAs) { const by = new Map(); (S.assays || []).forEach(a => { if (![a.from, a.to, a.value].every(numOk)) return; const h = String(a.hole).trim(); if (!by.has(h)) by.set(h, []); by.get(h).push({ from: +a.from, to: +a.to, v: +a.value }); }); by.forEach((iv, h) => add(h, 'assay', iv, S.assayName || tr('asVal'))); }
  // true thickness from the hole direction and the local structure (or the target surface)
  for (const c of ICP) { const hd = holeDirAt(c.hole, (c.from + c.to) / 2); if (!hd) continue; let n = DH.normal(+S.dip, P.dd);
    if (P.profs) n = DH.normal(P.profs[0].dipAt(Math.max(0, -hd.p[2])), P.dd); if (SURF && SURF.f) { const g = SURF.f.grad(hd.p[0], hd.p[1]), L = Math.hypot(g[0], g[1], 1); n = [-g[0] / L, -g[1] / L, 1 / L]; }
    c.tt = c.len * Math.abs(n[0] * hd.a[0] + n[1] * hd.a[1] + n[2] * hd.a[2]); c.mid = hd.p; c.src2 = hd.src; }
  ICP.sort((a, b) => String(a.hole).localeCompare(String(b.hole)) || a.from - b.from);
}
function renderGam() {
  const el = $('laslist'); if (!el) return; const L = S.gLogs || [];
  el.innerHTML = L.length ? L.map((g, i) => `<div class="sumrow"><label class="inl"><input type="radio" name="lassel" data-lassel="${i}"${i === (S.lasSel || 0) ? ' checked' : ''}> <input data-lasn="${i}" type="text" dir="ltr" value="${esc(g.hole)}" style="width:8em;min-height:30px"></label><span>${esc(g.file)} · ${g.depth.length} · ${fmt(g.depth[0], 1)}–${fmt(g.depth[g.depth.length - 1], 1)} ${tr('m')} (${esc(g.depthUnit || '?')})${(() => { const ns = logFlags(g).filter(f => f === 'sat').length; return ns ? ' · ' + tr('lasSat', { n: ns }) : ''; })()}</span>${g.alts && g.alts.length > 1 ? `<select data-lascurve="${i}" aria-label="${tr('lasCurve')}">${g.alts.map((c, k) => `<option value="${k}"${c.mn === g.curve ? ' selected' : ''}>${esc(c.mn)} (${esc(c.unit || '?')})</option>`).join('')}</select>` : `<span>${esc(g.curve)} (${esc(g.unit || '?')})</span>`}${STX.unitClass(g.unit) === 'cps' ? '' : STX.unitClass(g.unit) === 'other' ? `<span class="inl" style="color:var(--red)">${tr('lasNoEU', { u: esc(g.unit) })}</span>` : `<label class="inl" style="color:var(--red)"><input type="checkbox" data-lascps="${i}"${g.cpsConfirm ? ' checked' : ''}> ${tr('lasCps', { u: esc(g.unit || '?') })}</label>`}<button type="button" class="x" data-lasdel="${i}" aria-label="${tr('del')}">×</button></div>`).join('') : `<p class="note">${tr('lasNone')}</p>`;
  const lg = L[S.lasSel || 0]; $('lasplot').innerHTML = lg ? lasSvg(lg) : '';
  const best = bestIcp();
  $('icinfo').textContent = ICP.length ? tr('icInfo', { n: ICP.length, h: best.size, m: [...best.values()].sort((a, b) => b.gt - a.gt).slice(0, 3).map(c => `${c.hole} ${fmt(c.from, 1)}–${fmt(c.to, 1)} m @ ${fmt(c.avg, 0)} (${fmt(c.gt, 0)})`).join(' · ') }) : tr('icNone');
}
function lasSvg(lg) {
  const eu = logEU(lg), d = lg.depth, W = 330, H = 230, L = 46, Rr = W - 8, T0 = 10, B = H - 22, dmin = Math.min(...d.filter(Number.isFinite)), dmax = Math.max(...d.filter(Number.isFinite));
  const vmax = Math.max(+S.icCut * 2 || 1, ...eu.filter(Number.isFinite)), X = v => L + (Math.log10(1 + Math.max(0, v)) / Math.log10(1 + vmax)) * (Rr - L), Y = z => T0 + (z - dmin) / (dmax - dmin || 1) * (B - T0);
  let pth = ''; d.forEach((z, i) => { if (Number.isFinite(z) && Number.isFinite(eu[i])) pth += (pth ? 'L' : 'M') + X(eu[i]).toFixed(1) + ' ' + Y(z).toFixed(1); });
  let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px" role="img" aria-label="${esc(lg.hole)}"><rect x="${L}" y="${T0}" width="${Rr - L}" height="${B - T0}" fill="none" stroke="var(--line)"/>`;
  ICP.filter(c => c.hole === lg.hole && c.src === 'LAS').forEach(c => { s += `<rect x="${L}" y="${Y(c.from).toFixed(1)}" width="${Rr - L}" height="${Math.max(1, Y(c.to) - Y(c.from)).toFixed(1)}" fill="var(--yel)" opacity=".45"/>`; });
  s += `<line x1="${X(+S.icCut || 0).toFixed(1)}" y1="${T0}" x2="${X(+S.icCut || 0).toFixed(1)}" y2="${B}" stroke="var(--red)" stroke-dasharray="4 3"/><path d="${pth}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`;
  [dmin, (dmin + dmax) / 2, dmax].forEach(z => { s += `<text x="${L - 4}" y="${Y(z) + 4}" font-size="11" text-anchor="end" fill="var(--mut)">${fmt(z, 0)}</text>`; });
  s += `<text x="${(L + Rr) / 2}" y="${H - 6}" font-size="11" text-anchor="middle" fill="var(--mut)">eU ppm (log) · ${esc(lg.hole)}</text></svg>`;
  return s;
}
function icToDrilled() {
  const best = bestIcp();
  let n = 0; push(); (S.drilled || []).forEach(D => { const c = best.get(String(D.name).trim()); if (c) { D.from = r2(c.from); D.to = r2(c.to); D.pick = c.src === 'assay' ? 'cut-off (assays)' : 'cut-off (eU)'; n++; } });
  if (!n) { hist.pop(); toast(tr('icNoMatch')); return; } optCache.clear(); renderInputs(); run(); renderDrilledFit(); toast(tr('icSet', { n }) + ' ' + tr('icSetN', { n }));
}

// ---------- QA/QC ----------
let QCS = null;
function qcModel() {
  const R0 = S.qcRows || [], typ = r => String(r.type || '').trim().toUpperCase();
  const std = R0.filter(r => /^(STD|CRM|STANDARD|S)$/.test(typ(r))), blk = R0.filter(r => /^(BLK|BLANK|B)$/.test(typ(r))), dup = R0.filter(r => /^(DUP|DUPLICATE|D|FD|PD)$/.test(typ(r)));
  const byStd = new Map(); std.forEach(r => { const k = String(r.ref || 'STD').trim(); if (!byStd.has(k)) byStd.set(k, []); byStd.get(k).push(r); });
  QCS = { std: [...byStd.entries()].map(([k, L]) => ({ ref: k, rows: L, st: STX.qcStandards(L) })), blk: { rows: blk, st: STX.qcBlanks(blk, +S.qcBlk || 0) }, dup: { rows: dup, st: STX.qcDuplicates(dup) }, n: R0.length };
}
function renderQcInfo() {
  const el = $('qcinfo'); if (!el || !QCS) return; const p = v => Math.round(v * 100) + '%', out = [];
  QCS.std.forEach(s2 => { if (s2.st) out.push(tr('qcStd', { r: esc(s2.ref), n: s2.st.n, b: fmt(s2.st.bias, 1), i: p(s2.st.in2), o: s2.st.out3 })); });
  if (QCS.blk.st) out.push(tr('qcBlkR', { n: QCS.blk.st.n, f: QCS.blk.st.fail, l: fmt(+S.qcBlk || 0, 1) }));
  if (QCS.dup.st) out.push(tr('qcDupR', { n: QCS.dup.st.n, a: p(QCS.dup.st.in10), b: p(QCS.dup.st.in20) }));
  el.innerHTML = out.length ? out.map(x => `<div>${x}</div>`).join('') : tr('qcNone');
}
function renderSurfInfo() {
  const el = $('sfinfo'); if (!el) return; $('sfbox').hidden = !S.sfOn;
  if (!S.sfOn) { el.innerHTML = ''; return; }
  const SF = SURF; if (!SF || SF.err) { el.innerHTML = tr(SF ? SF.err : 'sfFew', { n: SF ? SF.n || 0 : 0 }); return; }
  el.innerHTML = [tr('sfInfo', { n: SF.pts.length, s: fmt(SF.spacing, 0), lo: Number.isFinite(SF.loo) ? fmt(SF.loo, 1) : '–', u: fmt(SF.unc, 1) }), tr('sfRange', { a: fmt(+S.z0 + Math.min(...SF.pts.map(p => p[2])), 1), b: fmt(+S.z0 + Math.max(...SF.pts.map(p => p[2])), 1) })].map(x => `<div>${x}</div>`).join('');
}
function renderDpInfo() {
  const el = $('dpinfo'); if (!el) return; const R0 = dipRowsOk();
  el.textContent = !S.dpOn ? '' : R0.length ? tr('dpInfo', { n: R0.length, a: fmt(R0[0].dip, 0), b: fmt(R0[R0.length - 1].dip, 0), d: fmt(R0[R0.length - 1].d, 0) }) : tr('dpNone');
}
function genVeins() {
  const N = Math.max(1, Math.min(50, Math.round(+$('vgN').value || 1))), sp = +$('vgSp').value || 1, t = +$('vgT').value || 0.3, st = +$('vgStep').value || 0, len = +$('vgLen').value || 0;
  push(); S.zones2 = []; for (let k = 1; k < N; k++) S.zones2.push({ name: 'V' + (k + 1), o: r2(k * sp), t, u: r2(k * st), len });
  optCache.clear(); renderInputs(); run(); gridTab('zones2'); toast(tr('vgDone', { n: N }));
}
// ---------- 3D view (canvas, orthographic, painter's order) ----------
let CAM = { az: 215, el: 28, zoom: 1 };
function sceneExtent() {
  const pts = [[0, 0, 0]]; RES.filter(r => r.ok).forEach(r => { pts.push(r.C, ptAt(r, r.eoh)); });
  if (DRL) DRL.holes.forEach(h => { pts.push(h.C, PL.pathAt(h.path, h.eoh)); });
  if (SURF && SURF.pts) SURF.pts.forEach(p => pts.push(p));
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), zs = pts.map(p => p[2]), pad = 0.15 * Math.max(40, Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  return { x0: Math.min(...xs) - pad, x1: Math.max(...xs) + pad, y0: Math.min(...ys) - pad, y1: Math.max(...ys) + pad, z0: Math.min(...zs) - 10, z1: Math.max(...zs, 0) + 10 };
}
function draw3D() {
  const box = $('fig'), W = box.clientWidth || 700, Hh = box.clientHeight || 500, dpr = window.devicePixelRatio || 1;
  let cv = box.querySelector('canvas.v3'); if (!cv) { box.innerHTML = '<canvas class="v3"></canvas>'; cv = box.querySelector('canvas.v3'); wire3D(cv); }
  cv.width = W * dpr; cv.height = Hh * dpr; const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const E = sceneExtent(), ex = Math.max(0.5, +S.v3Ex || 1), cx = (E.x0 + E.x1) / 2, cy = (E.y0 + E.y1) / 2, cz = (E.z0 + E.z1) / 2 * ex;
  const a = CAM.az * RAD, e = CAM.el * RAD, span = Math.max(E.x1 - E.x0, E.y1 - E.y0, (E.z1 - E.z0) * ex), sc = Math.min(W, Hh) / span * 0.9 * CAM.zoom;
  // camera: looking from azimuth a, elevation e (orthographic)
  const vx = [Math.cos(a), -Math.sin(a), 0], vy = [Math.sin(a) * Math.sin(e), Math.cos(a) * Math.sin(e), Math.cos(e)], vd = [Math.sin(a) * Math.cos(e), Math.cos(a) * Math.cos(e), -Math.sin(e)];
  const Pj = p => { const q = [p[0] - cx, p[1] - cy, p[2] * ex - cz]; return [W / 2 + sc * (q[0] * vx[0] + q[1] * vx[1]), Hh / 2 - sc * (q[0] * vy[0] + q[1] * vy[1] + q[2] * vy[2]), q[0] * vd[0] + q[1] * vd[1] + q[2] * vd[2]]; };
  const prim = [], tri = (A, B, C, fill, al = 1) => { const p = [Pj(A), Pj(B), Pj(C)]; prim.push({ t: 0, p, z: (p[0][2] + p[1][2] + p[2][2]) / 3, fill, al }); };
  const seg = (A, B, stroke, w = 1.5, dash) => { const p = [Pj(A), Pj(B)]; prim.push({ t: 1, p, z: (p[0][2] + p[1][2]) / 2 - 0.001, stroke, w, dash }); };
  const lab = (A, s2, col) => { const p = Pj(A); prim.push({ t: 2, p: [p], z: p[2] - 1e6, s: s2, col }); };
  const shade = (A, B, C) => { const u = [B[0] - A[0], B[1] - A[1], (B[2] - A[2]) * ex], v = [C[0] - A[0], C[1] - A[1], (C[2] - A[2]) * ex], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], L = Math.hypot(...n) || 1; return Math.abs((n[0] * -0.4 + n[1] * 0.5 + n[2] * 0.77) / L); };
  // ground: DEM mesh or a flat plane
  const nx = 40, ny = 40, gx = i => E.x0 + (E.x1 - E.x0) * i / nx, gy = j => E.y0 + (E.y1 - E.y0) * j / ny;
  const zg = (x, y) => { if (GV && S.v3Dem !== false) { const z = DEM.zAt(GV, x, y); if (Number.isFinite(z)) return z - (+S.z0); } return 0; };
  const Zg = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) Zg.push(zg(gx(i), gy(j)));
  const zmin = Math.min(...Zg), zmax = Math.max(...Zg);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const A = [gx(i), gy(j), Zg[j * (nx + 1) + i]], B = [gx(i + 1), gy(j), Zg[j * (nx + 1) + i + 1]], C = [gx(i + 1), gy(j + 1), Zg[(j + 1) * (nx + 1) + i + 1]], D = [gx(i), gy(j + 1), Zg[(j + 1) * (nx + 1) + i]];
    const t = zmax > zmin ? ((A[2] + C[2]) / 2 - zmin) / (zmax - zmin) : 0.5, l = 0.55 + 0.45 * shade(A, B, C), col = `rgb(${Math.round((150 + 70 * t) * l)},${Math.round((140 + 50 * t) * l)},${Math.round((110 + 30 * t) * l)})`;
    tri(A, B, C, col, 0.55); tri(A, C, D, col, 0.55);
  }
  // structure: main contact, parallel zones, target surface
  const ddG = P.dd * RAD, dh = [Math.sin(ddG), Math.cos(ddG), 0], sk = [-Math.cos(ddG), Math.sin(ddG), 0], GM = DH.contactGeom(P), Dmax = Math.max(30, -E.z0);
  if (S.v3Pl !== false && !(P.xs && P.xs.only) && !S.sfOn) {
    const us = [E.x0, E.x1, E.y0, E.y1].length && (() => { const c = [[E.x0, E.y0], [E.x1, E.y0], [E.x0, E.y1], [E.x1, E.y1]].map(q => q[0] * sk[0] + q[1] * sk[1]); return [Math.min(...c), Math.max(...c)]; })();
    const zs = [0, -0.25, -0.5, -0.75, -1].map(f => f * Dmax), ust = [us[0], (us[0] + us[1]) / 2, us[1]];
    for (const zo of [0, ...(P.zones || []).map(z => z.o)]) for (let k = 0; k < zs.length - 1; k++) for (let m2 = 0; m2 < ust.length - 1; m2++) {
      const pt = (D, u) => { const T = GM.target(-D, u); return zo ? [T[0] - dh[0] * zo / Math.sin(+S.dip * RAD), T[1] - dh[1] * zo / Math.sin(+S.dip * RAD), T[2]] : T; };
      const A = pt(zs[k], ust[m2]), B = pt(zs[k], ust[m2 + 1]), C = pt(zs[k + 1], ust[m2 + 1]), D = pt(zs[k + 1], ust[m2]);
      tri(A, B, C, zo ? '#d9a400' : '#e0b13d', zo ? 0.25 : 0.42); tri(A, C, D, zo ? '#d9a400' : '#e0b13d', zo ? 0.25 : 0.42);
    }
  }
  if (S.sfOn && SURF && SURF.f) { const n2 = 24; for (let j = 0; j < n2; j++) for (let i = 0; i < n2; i++) { const x = k2 => E.x0 + (E.x1 - E.x0) * k2 / n2, y = k2 => E.y0 + (E.y1 - E.y0) * k2 / n2, f = SURF.f;
    const A = [x(i), y(j), f(x(i), y(j))], B = [x(i + 1), y(j), f(x(i + 1), y(j))], C = [x(i + 1), y(j + 1), f(x(i + 1), y(j + 1))], D = [x(i), y(j + 1), f(x(i), y(j + 1))]; tri(A, B, C, '#c26a2e', 0.45); tri(A, C, D, '#c26a2e', 0.45); } }
  if (P.cf) { const n = P.cf.n, h0 = [n[1], -n[0], 0], L = Math.hypot(...h0) || 1, hz = h0.map(v => v / L), dn = [n[1] * hz[2] - n[2] * hz[1], n[2] * hz[0] - n[0] * hz[2], n[0] * hz[1] - n[1] * hz[0]], c0 = P.cf.P, R0 = (E.x1 - E.x0) / 2;
    const q = (a2, b2) => [c0[0] + a2 * hz[0] + b2 * dn[0], c0[1] + a2 * hz[1] + b2 * dn[1], c0[2] + a2 * hz[2] + b2 * dn[2]]; tri(q(-R0, 0), q(R0, 0), q(R0, Dmax), '#64748b', 0.3); tri(q(-R0, 0), q(R0, Dmax), q(-R0, Dmax), '#64748b', 0.3); }
  // target line, pipe
  if (XSI && XSI.X) { const sg = xsSeg(); seg(sg[0], sg[1], XSCOL, 3, [8, 5]); lab(sg[1], tr('xsName'), XSCOL);
    if (XSI.kind === 'pipe') { const X = XSI.X, q2 = X.q, w2 = [X.l[1] * q2[2] - X.l[2] * q2[1], X.l[2] * q2[0] - X.l[0] * q2[2], X.l[0] * q2[1] - X.l[1] * q2[0]];
      for (let d = 0; d <= Dmax; d += Dmax / 6) { const c = DH.xsTarget(X, Math.max(0.01, d), 0); let prev = null; for (let k = 0; k <= 24; k++) { const t2 = 2 * Math.PI * k / 24, p = [0, 1, 2].map(i => c[i] + X.r * (Math.cos(t2) * q2[i] + Math.sin(t2) * w2[i])); if (prev) seg(prev, p, XSCOL, 1); prev = p; } } } }
  // holes
  for (const r of RES.filter(x => x.ok)) {
    const st = Math.max(1, r.eoh / 40); let prev = r.C; for (let s2 = st; s2 <= r.eoh + 1e-9; s2 += st) { const p = ptAt(r, Math.min(s2, r.eoh)); const inCore = (r.windows || []).some(w => s2 - st / 2 >= w[0] && s2 - st / 2 <= w[1]); seg(prev, p, inCore ? '#c2302a' : '#555', inCore ? 4 : 2.2); prev = p; }
    lab(r.C, r.name, '#111'); }
  if (DRL) for (const h of DRL.holes) { let prev = h.C; for (const st of h.path) { if (st.s > h.eoh) break; seg(prev, st.p, '#1d4ed8', 2.4); prev = st.p; } if (h.hw) lab(h.hw, '●', '#1d4ed8'); lab(h.C, h.name, '#1d4ed8'); }
  seg([0, 0, 0], [0, 0, 0.01], '#000', 1); lab([0, 0, 0], '◎ ' + tr('exposure'), '#000');
  prim.sort((p1, p2) => p2.z - p1.z);
  ctx.fillStyle = cssCol('--bg'); ctx.fillRect(0, 0, W, Hh); ctx.lineCap = 'round';
  for (const q of prim) {
    if (q.t === 0) { ctx.globalAlpha = q.al; ctx.fillStyle = q.fill; ctx.beginPath(); ctx.moveTo(q.p[0][0], q.p[0][1]); ctx.lineTo(q.p[1][0], q.p[1][1]); ctx.lineTo(q.p[2][0], q.p[2][1]); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; }
    else if (q.t === 1) { ctx.strokeStyle = q.stroke; ctx.lineWidth = q.w; ctx.setLineDash(q.dash || []); ctx.beginPath(); ctx.moveTo(q.p[0][0], q.p[0][1]); ctx.lineTo(q.p[1][0], q.p[1][1]); ctx.stroke(); ctx.setLineDash([]); }
  }
  ctx.font = '12px Archivo, "Noto Sans Arabic", sans-serif'; ctx.textAlign = 'left';
  prim.filter(q => q.t === 2).forEach(q => { ctx.fillStyle = q.col; ctx.fillText(q.s, q.p[0][0] + 5, q.p[0][1] - 4); });
  // north arrow and scale hint
  const na = Pj([cx, cy + span * 0.08, cz / ex]), nb = Pj([cx, cy, cz / ex]), ang = Math.atan2(na[1] - nb[1], na[0] - nb[0]);
  ctx.save(); ctx.translate(W - 40, 44); ctx.rotate(ang + Math.PI / 2); ctx.fillStyle = cssCol('--ink'); ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(-7, 8); ctx.lineTo(0, 3); ctx.lineTo(7, 8); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.fillStyle = cssCol('--ink'); ctx.fillText('N', W - 44, 76); ctx.fillStyle = cssCol('--mut'); ctx.fillText(tr('v3Info', { a: fmt(CAM.az, 0), e: fmt(CAM.el, 0), x: fmt(ex, 1) }), 12, Hh - 10);
}
function wire3D(cv) {
  let drag = null;
  cv.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, CAM.az, CAM.el]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag) return; CAM.az = norm360(drag[2] - (e.clientX - drag[0]) * 0.4); CAM.el = Math.max(3, Math.min(89, drag[3] + (e.clientY - drag[1]) * 0.3)); draw3D(); });
  cv.addEventListener('pointerup', () => { drag = null; });
  cv.addEventListener('wheel', e => { e.preventDefault(); CAM.zoom = Math.max(0.2, Math.min(8, CAM.zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15))); draw3D(); }, { passive: false });
  cv.addEventListener('dblclick', () => { CAM = { az: 215, el: 28, zoom: 1 }; draw3D(); });
}

// ---------- stereonet ----------
const SETCOL = ['#c2302a', '#1f5f99', '#2f855a', '#b7791f', '#7c3aed', '#0e7490'];
let STKM = null;
function stereoData() {
  const pl = []; readings().forEach(r => pl.push({ dip: r.dip, dd: toGrid(r.dd), k: 'rd' }));
  trenchList().forEach(t => pl.push({ dip: t.dip, dd: t.dd, k: 'tr', name: t.name }));
  OCR.forEach(o => { if (o && !o.err) pl.push({ dip: o.dip, dd: o.dd, k: 'oc', set: o.set }); });
  return pl;
}
function drawStereo() {
  const box = $('fig'), W = box.clientWidth || 700, Hh = box.clientHeight || 500, Rr = Math.min(W * 0.62, Hh) / 2 - 26, cx = Rr + 30, cy = Hh / 2;
  const XY = q => [cx + q[0] * Rr, cy - q[1] * Rr], pl = stereoData(), V = pl.map(p => STX.normal(p.dip, p.dd));
  let s = `<svg viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(tr('fvStereo'))}"><rect width="${W}" height="${Hh}" fill="var(--bg)"/>`;
  if (S.stDen !== false && V.length >= 5) { const D = STX.density(V, 41), mx = Math.max(...Array.from(D.g).filter(Number.isFinite)), cell = 2 * Rr / (D.m - 1);
    for (let j = 0; j < D.m; j++) for (let i = 0; i < D.m; i++) { const v = D.g[j * D.m + i]; if (!Number.isFinite(v) || v < 1) continue; const t = Math.min(1, v / mx); s += `<rect x="${(cx - Rr + i * cell - cell / 2).toFixed(1)}" y="${(cy + Rr - j * cell - cell / 2).toFixed(1)}" width="${cell.toFixed(1)}" height="${cell.toFixed(1)}" fill="rgb(${Math.round(255 - 60 * t)},${Math.round(240 - 150 * t)},${Math.round(200 - 170 * t)})"/>`; } }
  s += `<circle cx="${cx}" cy="${cy}" r="${Rr}" fill="none" stroke="var(--ink)" stroke-width="1.5"/><line x1="${cx}" y1="${cy - Rr}" x2="${cx}" y2="${cy - Rr - 10}" stroke="var(--ink)"/><text x="${cx}" y="${cy - Rr - 13}" text-anchor="middle" font-size="12">N</text><line x1="${cx - 5}" y1="${cy}" x2="${cx + 5}" y2="${cy}" stroke="var(--mut)"/><line x1="${cx}" y1="${cy - 5}" x2="${cx}" y2="${cy + 5}" stroke="var(--mut)"/>`;
  const gc = (dip, dd, col, w, dash) => { const pts = STX.greatCircle(dip, dd).map(XY); s += `<polyline points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`; };
  const dot2 = (trend, plunge, shape, col, size = 4) => { const [x, y] = XY(STX.proj(trend, plunge)); s += shape === 'sq' ? `<rect x="${x - size}" y="${y - size}" width="${2 * size}" height="${2 * size}" fill="${col}"/>` : shape === 'tri' ? `<path d="M${x} ${y - size - 1}L${x - size} ${y + size}L${x + size} ${y + size}Z" fill="${col}"/>` : shape === 'star' ? `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="${3 * size}" fill="${col}">★</text>` : `<circle cx="${x}" cy="${y}" r="${size}" fill="${col}" stroke="#fff" stroke-width=".8"/>`; };
  // fracture sets by axial k-means
  STKM = null; const K = Math.round(+S.stK || 0);
  if (K > 0 && V.length >= K * 2) { STKM = STX.kmeansAxial(V, K); STKM.centers.forEach((c, i) => { const p = STX.planeOfNormal(c); gc(p.dip, p.dd, SETCOL[i % 6], 1.6, '6 4'); }); }
  gc(+S.dip, P.dd, '#d9a400', 3);
  if (XSI && XSI.X && XSI.kind === 'fault2') gc(+S.xDip, toGrid(+S.xDd), XSCOL, 2.2);
  if (XSI && XSI.X && XSI.kind === 'fold') { gc(+S.fl1Dip, toGrid(+S.fl1Dd), XSCOL, 2); gc(+S.fl2Dip, toGrid(+S.fl2Dd), XSCOL, 2); }
  if (P.cf) { const p = STX.planeOfNormal(P.cf.n); gc(p.dip, p.dd, '#64748b', 2, '3 3'); }
  pl.forEach((p, i) => { const tp = STX.poleTP(p.dip, p.dd), col = STKM ? SETCOL[STKM.label[i] % 6] : p.k === 'oc' ? '#1d4ed8' : p.k === 'tr' ? '#b45309' : '#222'; dot2(tp.trend, tp.plunge, p.k === 'tr' ? 'tri' : 'c', col, p.k === 'rd' ? 3 : 4); });
  if (XSI && XSI.X) dot2(XSI.X.trend, XSI.X.plunge, 'star', XSCOL, 6);
  RES.filter(r => r.ok).forEach(r => dot2(r.azG, r.inc, 'sq', '#c2302a', 3.5));
  // legend
  const lx = cx + Rr + 30; let ly = 30; const li = (html) => { s += `<foreignObject x="${lx}" y="${ly - 14}" width="${W - lx - 8}" height="22"><div xmlns="http://www.w3.org/1999/xhtml" style="font-size:12px;color:var(--ink);white-space:nowrap">${html}</div></foreignObject>`; ly += 22; };
  li(`<b>${tr('stTitle')}</b>`); li(`<span style="color:#d9a400">━</span> ${tr('stMain')}`);
  if (XSI && XSI.X) li(`<span style="color:${XSCOL}">━ ★</span> ${tr('stLine')}`);
  li(`● ${tr('stRd')} · <span style="color:#b45309">▲</span> ${tr('stTr')} · <span style="color:#1d4ed8">●</span> ${tr('stOc')}`); li(`<span style="color:#c2302a">■</span> ${tr('stHolesDir')}`);
  li(tr('stN', { n: pl.length }));
  if (STKM) STKM.centers.forEach((c, i) => { const p = STX.planeOfNormal(c), n2 = STKM.label.filter(l => l === i).length; li(`<span style="color:${SETCOL[i % 6]}">●</span> ${tr('stSet', { k: i + 1, n: n2, d: fmt(p.dip, 0), a: fmt(norm360(fromGrid(p.dd)), 0) })}`); });
  box.innerHTML = s + '</svg>';
  $('stsets').innerHTML = STKM ? STKM.centers.map((c, i) => { const p = STX.planeOfNormal(c); return `<button type="button" data-stuse="${i}:main">${tr('stUseMain', { k: i + 1 })}</button> <button type="button" data-stuse="${i}:b">${tr('stUseB', { k: i + 1 })}</button>`; }).join(' ') : '';
}

// ---------- QA/QC charts ----------
function drawQC() {
  const box = $('fig'), W = box.clientWidth || 700, Hh = box.clientHeight || 500; qcModel();
  if (!QCS || !QCS.n) { box.innerHTML = `<p class="note" style="padding:20px">${tr('qcNone')}</p>`; return; }
  const pw = (W - 40) / 3, ph = Hh - 70; let s = `<svg viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QA/QC"><rect width="${W}" height="${Hh}" fill="var(--bg)"/>`;
  const frame = (x0, title) => { s += `<rect x="${x0}" y="40" width="${pw - 10}" height="${ph}" fill="none" stroke="var(--line)"/><text x="${x0 + 4}" y="30" font-size="13" font-weight="600">${title}</text>`; };
  // standards: z-scores against sequence
  frame(10, tr('qcStdT')); const st = QCS.std.flatMap(s2 => s2.rows.map(r => ({ z: (+r.value - +r.expected) / +r.sd, ref: s2.ref }))).filter(q => Number.isFinite(q.z));
  const zy = z => 40 + ph / 2 - Math.max(-4, Math.min(4, z)) * ph / 8.6;
  [-3, -2, 0, 2, 3].forEach(z => { s += `<line x1="10" x2="${pw}" y1="${zy(z)}" y2="${zy(z)}" stroke="${Math.abs(z) === 3 ? '#c2302a' : Math.abs(z) === 2 ? '#d9a400' : 'var(--mut)'}" stroke-dasharray="${z ? '4 3' : ''}"/><text x="14" y="${zy(z) - 2}" font-size="10" fill="var(--mut)">${z > 0 ? '+' : ''}${z}σ</text>`; });
  st.forEach((q, i) => { s += `<circle cx="${(20 + (pw - 30) * (i + 0.5) / Math.max(1, st.length)).toFixed(1)}" cy="${zy(q.z).toFixed(1)}" r="3.5" fill="${Math.abs(q.z) > 3 ? '#c2302a' : Math.abs(q.z) > 2 ? '#d9a400' : '#1f5f99'}"/>`; });
  // blanks
  const x1 = 20 + pw; frame(x1, tr('qcBlkT')); const bl = QCS.blk.rows.map(r => +r.value).filter(Number.isFinite), lim = +S.qcBlk || 0, bmax = Math.max(lim * 2, ...bl, 1), by = v => 40 + ph - v / bmax * (ph - 10);
  s += `<line x1="${x1}" x2="${x1 + pw - 10}" y1="${by(lim)}" y2="${by(lim)}" stroke="#c2302a" stroke-dasharray="4 3"/>`;
  bl.forEach((v, i) => { const bw = (pw - 30) / Math.max(1, bl.length); s += `<rect x="${(x1 + 10 + i * bw).toFixed(1)}" y="${by(v).toFixed(1)}" width="${Math.max(1, bw - 2).toFixed(1)}" height="${(40 + ph - by(v)).toFixed(1)}" fill="${v > lim ? '#c2302a' : '#94a3b8'}"/>`; });
  // duplicates: original against duplicate, log scales, ±10 % and ±20 % lines
  const x2 = 30 + 2 * pw; frame(x2, tr('qcDupT')); const dp = QCS.dup.rows.map(r => [+r.orig, +r.value]).filter(q => q[0] > 0 && q[1] > 0);
  if (dp.length) { const lo = Math.log10(Math.min(...dp.flat())), hi = Math.log10(Math.max(...dp.flat())) + 1e-9, sz = Math.min(pw - 30, ph - 20), X = v => x2 + 10 + (Math.log10(v) - lo) / (hi - lo) * sz, Y = v => 40 + 10 + sz - (Math.log10(v) - lo) / (hi - lo) * sz;
    const v0 = 10 ** lo, v1 = 10 ** hi; [[1, 'var(--mut)'], [1.1, '#d9a400'], [1 / 1.1, '#d9a400'], [1.2, '#c2302a'], [1 / 1.2, '#c2302a']].forEach(([f, c]) => { s += `<line x1="${X(v0)}" y1="${Y(Math.max(v0, Math.min(v1, v0 * f)))}" x2="${X(Math.min(v1, v1 / Math.max(1, f)))}" y2="${Y(Math.min(v1, v1 / Math.max(1, f)) * f)}" stroke="${c}" stroke-dasharray="${f === 1 ? '' : '4 3'}"/>`; });
    dp.forEach(q => { s += `<circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="3.5" fill="#1f5f99" fill-opacity=".8"/>`; }); }
  const sm = []; QCS.std.forEach(s2 => { if (s2.st) sm.push(`${esc(s2.ref)}: ${tr('qcBias')} ${fmt(s2.st.bias, 1)}%`); }); if (QCS.dup.st) sm.push(`HARD ≤ 10%: ${Math.round(QCS.dup.st.in10 * 100)}%`);
  s += `<text x="10" y="${Hh - 10}" font-size="12" fill="var(--mut)">${esc(sm.join(' · '))}</text>`;
  box.innerHTML = s + '</svg>';
}

// ---------- long section: grade × thickness ----------
function gtPoints() {
  const best = bestIcp(true);
  return [...best.values()].map(c => ({ name: c.hole, p: c.mid, gt: c.gt * (c.tt && c.len ? c.tt / c.len : 1) }));
}
function gtOverlay(X, Y, U, z0, u0, u1, e0, e1) {
  const pts = gtPoints().map(q => ({ u: U(q.p), e: z0 + q.p[2], gt: q.gt, name: q.name })); if (!pts.length) return { svg: '', txt: tr('gtNone') };
  const vals = pts.map(q => q.gt).sort((a, b) => a - b), qn = f => vals[Math.min(vals.length - 1, Math.floor(f * vals.length))], cuts = [qn(0.2), qn(0.4), qn(0.6), qn(0.8)];
  const ramp = ['#fff7bc', '#fec44f', '#fe9929', '#d95f0e', '#993404'], cls = v => cuts.filter(c => v > c).length;
  let s = '';
  if (pts.length >= 3) { const nu = 46, ne = 34, du = (u1 - u0) / nu, de = (e1 - e0) / ne, dmax = Math.max(du, de) * 8;
    for (let j = 0; j < ne; j++) for (let i = 0; i < nu; i++) { const u = u0 + (i + 0.5) * du, e = e0 + (j + 0.5) * de; let sw = 0, sv = 0, dm = Infinity;
      for (const q of pts) { const d = Math.hypot(q.u - u, q.e - e); dm = Math.min(dm, d); const w = 1 / Math.max(1, d) ** 2; sw += w; sv += w * q.gt; }
      if (dm > dmax) continue; s += `<rect x="${X(u0 + i * du).toFixed(1)}" y="${Y(e0 + (j + 1) * de).toFixed(1)}" width="${(du * (X(1) - X(0)) + 0.5).toFixed(1)}" height="${(de * (Y(0) - Y(1)) + 0.5).toFixed(1)}" fill="${ramp[cls(sv / sw)]}" opacity=".55"/>`; } }
  pts.forEach(q => { s += `<circle cx="${X(q.u).toFixed(1)}" cy="${Y(q.e).toFixed(1)}" r="${(4 + 3 * cls(q.gt)).toFixed(1)}" fill="${ramp[cls(q.gt)]}" stroke="#7c2d12" stroke-width="1.2"/>`; });
  // trend of the higher values: principal axis of the points above the median, weighted by GT
  let txt = ''; const hiP = pts.filter(q => q.gt >= qn(0.5));
  if (hiP.length >= 3) { const sw = hiP.reduce((a, q) => a + q.gt, 0), mu = hiP.reduce((a, q) => a + q.gt * q.u, 0) / sw, me = hiP.reduce((a, q) => a + q.gt * q.e, 0) / sw;
    let suu = 0, see = 0, sue = 0; hiP.forEach(q => { suu += q.gt * (q.u - mu) ** 2; see += q.gt * (q.e - me) ** 2; sue += q.gt * (q.u - mu) * (q.e - me); });
    const th = 0.5 * Math.atan2(2 * sue, suu - see), ang = Math.abs(th / RAD), L = Math.max(u1 - u0, e1 - e0) * 0.35;
    s += `<line x1="${X(mu - L * Math.cos(th)).toFixed(1)}" y1="${Y(me - L * Math.sin(th)).toFixed(1)}" x2="${X(mu + L * Math.cos(th)).toFixed(1)}" y2="${Y(me + L * Math.sin(th)).toFixed(1)}" stroke="#993404" stroke-width="2.5" stroke-dasharray="10 5"/>`;
    txt = tr('gtTrend', { a: fmt(Math.min(ang, 180 - ang), 0), s: th > 0 ? tr('gtLeft') : tr('gtRight') }) + (XSI && XSI.X ? ' ' + tr('gtCmp', { p: fmt(XSI.X.plunge, 0) }) : ''); }
  s += `<g font-size="11">${ramp.map((c, i) => `<rect x="${X(u0) + 8 + i * 46}" y="${Y(e0) - 22}" width="44" height="10" fill="${c}"/><text x="${X(u0) + 30 + i * 46}" y="${Y(e0) - 26}" text-anchor="middle" fill="var(--mut)">${i ? fmt(cuts[i - 1], 0) : ''}</text>`).join('')}<text x="${X(u0) + 8}" y="${Y(e0) - 40}" fill="var(--mut)">${tr('gtLeg')}</text></g>`;
  return { svg: s, txt };
}
// ---------- spacing study ----------
function openSpacing() {
  ['spA', 'spB', 'spRot', 'spAA', 'spAB', 'spList'].forEach(k => { $(k).value = S[k] ?? ''; }); $('spout').innerHTML = ''; $('spdlg').hidden = false; runSpacing();
}
function runSpacing() {
  ['spA', 'spB', 'spRot', 'spAA', 'spAB'].forEach(k => { const v = +$(k).value; if (Number.isFinite(v)) S[k] = v; }); S.spList = $('spList').value;
  const list = String(S.spList).split(/[\s,;]+/).map(Number).filter(v => v > 0).sort((a, b) => a - b); if (!list.length) return;
  const ok = RES.filter(r => r.ok), avg = ok.length ? ok.reduce((a, r) => a + r.cost + (r.earthCost || 0) + (r.ex ? r.ex.extra : 0), 0) / ok.length : (+S.cHole || 0) + 60 * (+S.cPerc || 0);
  const rows = list.map(sp => { const m = STX.spacingMC({ a: S.spA / 2, b: S.spB / 2, su: sp, sv: sp, rot: S.spRot, n: 4000 }), n = Math.ceil(S.spAA / sp) * Math.ceil(S.spAB / sp); return { sp, p: m.p, mean: m.mean, n, cost: n * avg }; });
  const cur = S.cur || '', W = 520, H = 190, L = 44, Rr = W - 50, T0 = 12, B = H - 28, X = v => L + (v - list[0]) / Math.max(1, list[list.length - 1] - list[0]) * (Rr - L), Yp = p => B - p * (B - T0), cmax = Math.max(...rows.map(r => r.cost)) || 1, Yc = c => B - c / cmax * (B - T0);
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px"><rect x="${L}" y="${T0}" width="${Rr - L}" height="${B - T0}" fill="none" stroke="var(--line)"/>`;
  svg += `<polyline points="${rows.map(r => X(r.sp).toFixed(1) + ',' + Yp(r.p).toFixed(1)).join(' ')}" fill="none" stroke="#1f5f99" stroke-width="2.4"/><polyline points="${rows.map(r => X(r.sp).toFixed(1) + ',' + Yc(r.cost).toFixed(1)).join(' ')}" fill="none" stroke="#c2302a" stroke-width="2" stroke-dasharray="6 4"/>`;
  rows.forEach(r => { svg += `<circle cx="${X(r.sp).toFixed(1)}" cy="${Yp(r.p).toFixed(1)}" r="3.5" fill="#1f5f99"/><text x="${X(r.sp).toFixed(1)}" y="${H - 12}" font-size="11" text-anchor="middle" fill="var(--mut)">${r.sp}</text>`; });
  svg += `<text x="${L - 6}" y="${T0 + 8}" font-size="11" text-anchor="end" fill="#1f5f99">100%</text><text x="${L - 6}" y="${B}" font-size="11" text-anchor="end" fill="#1f5f99">0</text><text x="${Rr + 4}" y="${T0 + 8}" font-size="11" fill="#c2302a">${fmt(cmax / 1000, 0)}k</text><text x="${(L + Rr) / 2}" y="${H - 1}" font-size="11" text-anchor="middle" fill="var(--mut)">${tr('spAxis')}</text></svg>`;
  $('spout').innerHTML = `<table class="ict"><thead><tr><th>${tr('spSp')}</th><th>${tr('spHoles')}</th><th>${tr('spP')}</th><th>${tr('spMean')}</th><th>${tr('spCost')} (${esc(cur)})</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.sp} × ${r.sp}</td><td>${r.n}</td><td><b>${Math.round(r.p * 100)}%</b></td><td>${fmt(r.mean, 1)}</td><td>${fmt(r.cost, 0)}</td></tr>`).join('')}</tbody></table>${svg}<p class="note">${tr('spFoot', { c: fmt(avg, 0) + ' ' + esc(cur) })}</p>`;
  return rows;
}

// ---------- next holes ----------
function suggestNext() {
  const el = $('nhout'); $('nhdlg').hidden = false;
  if (S.sfOn || S.pm === 'fix') { el.innerHTML = `<p class="note">${tr('nhNoMode')}</p>`; return []; }
  const xs = !!(XSI && XSI.X), sp = Math.max(5, xs ? 0.75 * (+S.xLen || 20) : +S.lsGrid || 50), ok = RES.filter(r => r.ok);
  const Ds = ok.map(r => r.D), us = ok.map(r => +r.H.off || 0), dmax = Math.max(40, ...Ds) + 2 * sp;
  const pts = ok.map(r => ({ u: +r.H.off || 0, v: r.D }));
  if (DRL) DRL.holes.forEach(h => { if (!h.hw) return; if (xs) { const X = XSI.X, w = [h.hw[0] - X.Ps[0], h.hw[1] - X.Ps[1], h.hw[2] - X.Ps[2]]; pts.push({ u: w[0] * X.q[0] + w[1] * X.q[1] + w[2] * X.q[2], v: -h.hw[2] }); } else { const sk = [-Math.cos(P.dd * RAD), Math.sin(P.dd * RAD)]; pts.push({ u: h.hw[0] * sk[0] + h.hw[1] * sk[1], v: -h.hw[2] }); } });
  const gp = gtPoints(), gmax = Math.max(1e-9, ...gp.map(q => q.gt));
  const prior = (u, v) => { if (xs) return Math.exp(-(u * u) / (2 * (2 * (+S.xR || 4)) ** 2)); if (!gp.length) return 1; let sw = 0, sv = 0; const sk = [-Math.cos(P.dd * RAD), Math.sin(P.dd * RAD)]; gp.forEach(q => { const d = Math.hypot(q.p[0] * sk[0] + q.p[1] * sk[1] - u, -q.p[2] - v), w = 1 / Math.max(1, d) ** 2; sw += w; sv += w * q.gt; }); return 0.2 + 0.8 * (sv / sw) / gmax; };
  const umin = xs ? -2 * (+S.xR || 4) : Math.min(0, ...us) - 2 * sp, umax = xs ? 2 * (+S.xR || 4) : Math.max(0, ...us) + 2 * sp, du = xs ? Math.max(1, (umax - umin) / 4) : sp / 2;
  const cand = [], pm0 = S.pm; if (pm0 === 'opt') S.pm = 'dem';
  try { for (let v = Math.max(10, sp / 2); v <= dmax; v += sp / 2) for (let u = umin; u <= umax + 1e-9; u += du) { const H = { name: 'cand', D: Math.round(v * 10) / 10, off: Math.round(u * 10) / 10, pz: S.z0 }; const r = planRef(H); if (!r.ok) continue; if (+S.rigMax > 0 && r.eoh > +S.rigMax) continue; cand.push({ u: H.off, v: H.D, cost: r.cost + (r.earthCost || 0), w: prior(u, v), r }); } }
  finally { S.pm = pm0; }
  const best = STX.nextHoles(cand, pts, sp, 5), cur = S.cur || '';
  el.innerHTML = best.length ? `<table class="ict"><thead><tr><th>#</th><th>${tr('thD')}</th><th>${tr(xs ? 'nhAcross' : 'thOff')}</th><th>${tr('nhGap')}</th><th>${tr('nhPrior')}</th><th>${tr('cost')} (${esc(cur)})</th><th>${tr('nhScore')}</th><th></th></tr></thead><tbody>${best.map((c, i) => `<tr><td>${i + 1}</td><td>${fmt(c.v, 1)}</td><td>${fmt(c.u, 1)}</td><td>${fmt(c.gap, 0)} ${tr('m')}</td><td>${fmt(c.w, 2)}</td><td>${fmt(c.cost, 0)}</td><td>${fmt(c.score, 2)}</td><td><button type="button" data-nhadd="${c.v}:${c.u}">${tr('nhAdd')}</button></td></tr>`).join('')}</tbody></table><p class="note">${tr('nhFoot', { s: fmt(sp, 0) })}</p>` : `<p class="note">${tr('nhNone')}</p>`;
  return best;
}

// ---------- field mode: walk to the collar with the phone's GPS ----------
let FDW = null, FDPOS = null;
function openField() {
  const ok = RES.filter(r => r.ok); $('fd-hole').innerHTML = ok.map(r => `<option value="${esc(r.name)}"${RES[S.sel] === r ? ' selected' : ''}>${esc(r.name)}</option>`).join('');
  $('fielddlg').hidden = false; FDPOS = null; fieldRender();
  if (!navigator.geolocation) { $('fdout').innerHTML = tr('fdNo'); return; }
  if (FDW != null) navigator.geolocation.clearWatch(FDW);
  FDW = navigator.geolocation.watchPosition(p => { FDPOS = p.coords; fieldRender(); }, e => { $('fdout').innerHTML = tr('fdErr', { e: e.message }); }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 30000 });
}
function fieldRender() {
  const r = RES.find(x => x.ok && x.name === $('fd-hole').value), el = $('fdout'); if (!r) { el.innerHTML = ''; return; }
  let h = `<div>${tr('fdTarget')}: <b dir="ltr">${fmt(r.E, 1)} E · ${fmt(r.N, 1)} N</b> · ${fmt(r.elev, 1)} ${tr('m')}</div><div>${tr('dir')}: ${S.vertical ? tr('vertical') : fmt(r.azR, 0) + '° / −' + fmt(r.inc, 0) + '°'}</div>`;
  if (FDPOS) { const u = DH.ll2utm(FDPOS.latitude, FDPOS.longitude, G.zone), dx = r.E - u.E, dy = r.N - u.N, d = Math.hypot(dx, dy), b = norm360(fromGrid(norm360(Math.atan2(dx, dy) / RAD)));
    h += `<div>${tr('fdHere')}: <span dir="ltr">${fmt(u.E, 1)} E · ${fmt(u.N, 1)} N</span> (±${fmt(FDPOS.accuracy, 0)} ${tr('m')})</div><div>${tr('fdGo')}: <b>${fmt(d, 1)} ${tr('m')}</b> ${tr('fdTo')} <b>${fmt(b, 0)}°</b></div>`; }
  else h += `<div class="note">${tr('fdWait')}</div>`;
  el.innerHTML = h;
}
function fieldRecord() {
  const r = RES.find(x => x.ok && x.name === $('fd-hole').value); if (!r || !FDPOS) { toast(tr('fdWait')); return; }
  const u = DH.ll2utm(FDPOS.latitude, FDPOS.longitude, G.zone); let z = Number.isFinite(FDPOS.altitude) ? FDPOS.altitude : NaN; if (GV) { const zg = DEM.zAt(GV, u.E - G.E, u.N - G.N); if (Number.isFinite(zg)) z = zg; } if (!Number.isFinite(z)) z = r.elev;
  push(); S.drilled = S.drilled || []; let D = S.drilled.find(d => d.name === r.name); if (!D) { D = { name: r.name, from: '', to: '', eoh: r2(r.eoh) }; S.drilled.push(D); }
  Object.assign(D, { e: r2(u.E), n: r2(u.N), z: r2(z), az: S.vertical ? 0 : r2(r.azR), inc: S.vertical ? 90 : r2(r.inc) }); renderInputs(); run(); renderDrilledFit(); toast(tr('fdDone', { h: r.name, d: fmt(Math.hypot(r.E - u.E, r.N - u.N), 1) }));
}

// ---------- GIS export: GeoJSON and Shapefile ----------
function gisFeatures() {
  const ok = RES.filter(r => r.ok), ll = p => { const b = DH.utm2ll(G.E + p[0], G.N + p[1], G.zone, G.south); return [+b.lon.toFixed(7), +b.lat.toFixed(7), +(+S.z0 + p[2]).toFixed(2)]; };
  const coll = ok.map(r => ({ type: 'Feature', geometry: { type: 'Point', coordinates: ll(r.C) }, properties: { name: r.name, kind: 'collar', east: r2(r.E), north: r2(r.N), elev: r2(r.elev), azimuth: S.vertical ? 0 : r2(r.azR), dip: S.vertical ? -90 : -r2(r.inc), eoh: r2(r.eoh), core_from: r2(r.coreFrom), core_to: r2(r.coreTo), cost: Math.round(r.cost) } }));
  const tr3 = ok.map(r => { const c = []; for (let s2 = 0; s2 <= r.eoh + 1e-9; s2 += Math.max(1, r.eoh / 30)) c.push(ll(ptAt(r, s2))); c.push(ll(ptAt(r, r.eoh))); return { type: 'Feature', geometry: { type: 'LineString', coordinates: c }, properties: { name: r.name, kind: 'trace', eoh: r2(r.eoh) } }; });
  const tg = ok.map(r => ({ type: 'Feature', geometry: { type: 'Point', coordinates: ll(r.T) }, properties: { name: r.name, kind: 'target', depth: r2(r.D) } }));
  return { coll, tr3, tg, ok };
}
function exportGeoJSON() {
  compute(); if (!G.ok) return; const f = gisFeatures(); if (!f.ok.length) return;
  download(new Blob([JSON.stringify({ type: 'FeatureCollection', name: S.name || 'drill plan', features: [...f.coll, ...f.tr3, ...f.tg] })], { type: 'application/geo+json' }), `${fileBase()}_plan.geojson`); toast(tr('gisDone'));
}
function shpFiles(kind, recs, fields) {   // kind 1 point, 3 polyline; recs: [{ pts: [[x,y],...], attrs: [...] }]
  const parts = recs.map(r => { const n = r.pts.length; if (kind === 1) { const b = new DataView(new ArrayBuffer(20)); b.setInt32(0, 1, true); b.setFloat64(4, r.pts[0][0], true); b.setFloat64(12, r.pts[0][1], true); return b; }
    const xs = r.pts.map(p => p[0]), ys = r.pts.map(p => p[1]), b = new DataView(new ArrayBuffer(44 + 4 + 16 * n)); b.setInt32(0, 3, true); [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].forEach((v, i) => b.setFloat64(4 + 8 * i, v, true)); b.setInt32(36, 1, true); b.setInt32(40, n, true); b.setInt32(44, 0, true); r.pts.forEach((p, i) => { b.setFloat64(48 + 16 * i, p[0], true); b.setFloat64(56 + 16 * i, p[1], true); }); return b; });
  const all = recs.flatMap(r => r.pts), bb = [Math.min(...all.map(p => p[0])), Math.min(...all.map(p => p[1])), Math.max(...all.map(p => p[0])), Math.max(...all.map(p => p[1]))];
  const head = len => { const h = new DataView(new ArrayBuffer(100)); h.setInt32(0, 9994); h.setInt32(24, len / 2); h.setInt32(28, 1000, true); h.setInt32(32, kind, true); bb.forEach((v, i) => h.setFloat64(36 + 8 * i, v, true)); return new Uint8Array(h.buffer); };
  const shpLen = 100 + parts.reduce((a, b) => a + 8 + b.byteLength, 0), shp = new Uint8Array(shpLen), shx = new Uint8Array(100 + 8 * parts.length); shp.set(head(shpLen)); shx.set(head(shx.length));
  let off = 100; parts.forEach((b, i) => { const rh = new DataView(new ArrayBuffer(8)); rh.setInt32(0, i + 1); rh.setInt32(4, b.byteLength / 2); shp.set(new Uint8Array(rh.buffer), off); const xh = new DataView(new ArrayBuffer(8)); xh.setInt32(0, off / 2); xh.setInt32(4, b.byteLength / 2); shx.set(new Uint8Array(xh.buffer), 100 + 8 * i); shp.set(new Uint8Array(b.buffer), off + 8); off += 8 + b.byteLength; });
  // dBASE III table, fields [name, type C|N, length, decimals]
  const rl = 1 + fields.reduce((a, f) => a + f[2], 0), hl = 32 + 32 * fields.length + 1, dbf = new Uint8Array(hl + rl * recs.length + 1), dv = new DataView(dbf.buffer), enc = new TextEncoder();
  dbf[0] = 3; dbf[1] = 126; dbf[2] = 12; dbf[3] = 9; dv.setInt32(4, recs.length, true); dv.setInt16(8, hl, true); dv.setInt16(10, rl, true); dbf[29] = 0x57;
  fields.forEach((f, i) => { const o = 32 + 32 * i; dbf.set(enc.encode(f[0].slice(0, 10)), o); dbf[o + 11] = f[1].charCodeAt(0); dbf[o + 16] = f[2]; dbf[o + 17] = f[3]; }); dbf[hl - 1] = 0x0d;
  recs.forEach((r, k) => { let o = hl + k * rl; dbf[o++] = 0x20; fields.forEach((f, i) => { const v = r.attrs[i], cell = new Uint8Array(f[2]).fill(0x20);
    if (f[1] === 'N') { const t = Number.isFinite(+v) && v !== '' && v != null ? (+v).toFixed(f[3]).slice(-f[2]).padStart(f[2]) : ''.padStart(f[2]); cell.set(enc.encode(t)); }
    else { const by = enc.encode(String(v ?? '')); cell.set(by.slice(0, f[2])); }
    dbf.set(cell, o); o += f[2]; }); });
  dbf[dbf.length - 1] = 0x1a;
  return { shp, shx, dbf };
}
function utmWkt() { const z = G.zone, s = G.south; return `PROJCS["WGS_1984_UTM_Zone_${z}${s ? 'S' : 'N'}",GEOGCS["GCS_WGS_1984",DATUM["D_WGS_1984",SPHEROID["WGS_1984",6378137.0,298.257223563]],PRIMEM["Greenwich",0.0],UNIT["Degree",0.0174532925199433]],PROJECTION["Transverse_Mercator"],PARAMETER["False_Easting",500000.0],PARAMETER["False_Northing",${s ? 10000000 : 0}.0],PARAMETER["Central_Meridian",${(z - 1) * 6 - 180 + 3}.0],PARAMETER["Scale_Factor",0.9996],PARAMETER["Latitude_Of_Origin",0.0],UNIT["Meter",1.0]]`; }
function exportSHP() {
  compute(); if (!G.ok) return; const ok = RES.filter(r => r.ok); if (!ok.length) return;
  const F = [['NAME', 'C', 20, 0], ['EAST', 'N', 12, 2], ['NORTH', 'N', 12, 2], ['ELEV', 'N', 9, 2], ['AZIMUTH', 'N', 7, 1], ['DIP', 'N', 7, 1], ['EOH', 'N', 8, 2], ['CORE_FROM', 'N', 8, 2], ['CORE_TO', 'N', 8, 2]];
  const c = shpFiles(1, ok.map(r => ({ pts: [[r.E, r.N]], attrs: [r.name, r.E, r.N, r.elev, S.vertical ? 0 : r.azR, S.vertical ? -90 : -r.inc, r.eoh, r.coreFrom, r.coreTo] })), F);
  const t = shpFiles(3, ok.map(r => { const p = []; for (let s2 = 0; s2 <= r.eoh + 1e-9; s2 += Math.max(1, r.eoh / 30)) { const q = ptAt(r, s2); p.push([G.E + q[0], G.N + q[1]]); } const q = ptAt(r, r.eoh); p.push([G.E + q[0], G.N + q[1]]); return { pts: p, attrs: [r.name, r.E, r.N, r.elev, S.vertical ? 0 : r.azR, S.vertical ? -90 : -r.inc, r.eoh, r.coreFrom, r.coreTo] }; }), F);
  const prj = new TextEncoder().encode(utmWkt()), cpg = new TextEncoder().encode('UTF-8');
  const bytes = XLSX_MINI.zip([['collars', c], ['traces', t]].flatMap(([nm, f]) => [{ name: nm + '.shp', data: f.shp }, { name: nm + '.shx', data: f.shx }, { name: nm + '.dbf', data: f.dbf }, { name: nm + '.prj', data: prj }, { name: nm + '.cpg', data: cpg }]));
  download(new Blob([bytes], { type: 'application/zip' }), `${fileBase()}_shapefiles.zip`); toast(tr('gisDone'));
}

// ---------- report (print or save as PDF) ----------
function buildReport() {
  compute(); const fv0 = S.fv, out = {};
  try {
    for (const v of ['sec', 'long']) { S.fv = v; run(); out[v] = $('fig').innerHTML; }
    S.fv = 'map'; run(); const T = MAPTF;
    if (T) { const cv = document.createElement('canvas'), Wm = 1400, Hm = Math.round(1400 * T.Hh / T.W); cv.width = Wm; cv.height = Hm; renderMap(cv.getContext('2d'), Wm, Hm, { cx: T.cx, cy: T.cy, sc: T.sc * Wm / T.W }, { bg: '#ffffff' }); out.map = cv.toDataURL('image/jpeg', 0.88); }
    if (stereoData().length) { S.fv = 'stereo'; run(); out.stereo = $('fig').innerHTML; }
  } finally { S.fv = fv0; renderInputs(); run(); }
  const ok = RES.filter(r => r.ok), Tt = totals(), cur = S.cur || '', m = tr('m'), rtl = LG === 'ar';
  let day = 0; const gantt = ok.map(r => { const d = r.ex ? r.ex.days : 1, g = { name: r.name, a: day, b: day + d }; day += d; return g; }), dmax = Math.max(1, day);
  const gsvg = `<svg viewBox="0 0 700 ${24 + 18 * gantt.length}" width="100%"><g font-size="11">${gantt.map((g, i) => `<text x="${rtl ? 690 : 4}" y="${30 + 18 * i}" text-anchor="${rtl ? 'end' : 'start'}">${esc(g.name)}</text><rect x="${90 + g.a / dmax * 560}" y="${20 + 18 * i}" width="${Math.max(2, (g.b - g.a) / dmax * 560)}" height="12" fill="#1f5f99"/>`).join('')}<text x="${90}" y="12" fill="#555">0</text><text x="650" y="12" text-anchor="end" fill="#555">${fmt(dmax, 1)} ${tr('kDays')}</text></g></svg>`;
  const tbl = $('tab') ? $('tab').outerHTML : '';
  const icRows = ICP.slice(0, 60).map(c => `<tr><td>${esc(c.hole)}</td><td>${c.src}</td><td>${fmt(c.from, 2)}</td><td>${fmt(c.to, 2)}</td><td>${fmt(c.len, 2)}</td><td>${Number.isFinite(c.tt) ? fmt(c.tt, 2) : '–'}</td><td>${fmt(c.avg, 1)}</td><td>${fmt(c.gt, 1)}</td></tr>`).join('');
  const warn = ok.flatMap(r => r.warn.map(w => `<li><b>${esc(r.name)}</b>: ${tr(w.k, fmtV(w.v))}</li>`)).join('');
  const css = `:root{color-scheme:light;--bg:#ffffff;--ink:#111111;--mut:#5a5a5a;--line:#d9d9d9;--soft:#f4f2f0;--red:#c2302a;--yel:#e9b308;--halo:#f7e7a6;--rock:#f3e3dc;--perc:#8a8a8a;--bad:#b00020;--ok:#1d7a3a}body{font-family:Archivo,"Noto Sans Arabic",Arial,sans-serif;color:#111;margin:0;padding:18mm 16mm;font-size:12px;line-height:1.55}h1{font-size:22px;margin:0 0 4px}h2{font-size:16px;border-bottom:2px solid #c9971c;padding-bottom:3px;margin:22px 0 8px;break-after:avoid}table{border-collapse:collapse;width:100%;font-size:10.5px;margin:6px 0}th,td{border-bottom:1px solid #ddd;padding:3px 5px;text-align:center}th{background:#13212e;color:#fff;font-weight:600}.kp{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.kp div{border-top:3px solid #13212e;padding:4px 0}.kp b{display:block;font-size:17px}.fig{break-inside:avoid;margin:8px 0}.fig svg,.fig img{width:100%;height:auto;max-height:150mm;border:1px solid #ddd}@page{size:A4;margin:0}.muted{color:#555}`;
  const sec = (t, html) => html ? `<h2>${t}</h2>${html}` : '';
  const html = `<!doctype html><html lang="${LG}" dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><title>${esc(S.name || 'Drill plan')}</title><style>${css}</style></head><body>
<h1>${tr('rpH')}: ${esc(S.name || '')}</h1><div class="muted">${new Date().toISOString().slice(0, 10)} · ${G.ok ? `UTM ${G.zone}${G.south ? 'S' : 'N'} · E ${fmt(G.E, 1)} · N ${fmt(G.N, 1)} · ${fmt(+S.z0, 1)} ${m}` : ''} · Drill Hole Planner 2.6</div>
<h2>${tr('rpSum')}</h2><div class="kp"><div><b>${Tt.n} / ${Tt.N}</b>${tr('kHoles')}</div><div><b>${fmt(Tt.total, 1)} ${m}</b>${tr('kTotal')}</div><div><b>${fmt(Tt.core, 1)} ${m}</b>${tr('kCore', { p: Tt.total ? Math.round(100 * Tt.core / Tt.total) : 0 })}</div><div><b>${fmt(Tt.cost, 0)} ${esc(cur)}</b>${tr('kCost')}</div></div>
<p>${tr('rpStruct', { d: fmt(+S.dip, 0), a: fmt(+S.dd, 0), t: fmt(+S.t, 2) })}${XSI && XSI.X ? ' ' + tr('rpLine', { p: fmt(XSI.X.plunge, 1), a: fmt(norm360(fromGrid(XSI.X.trend)), 0) }) : ''}${S.sfOn && SURF && SURF.f ? ' ' + tr('rpSurf', { n: SURF.pts.length }) : ''}</p>
${out.map ? `<h2>${tr('fvMap')}</h2><div class="fig"><img src="${out.map}" alt=""></div>` : ''}
${sec(tr('fvSec'), out.sec ? `<div class="fig">${out.sec}</div>` : '')}${sec(tr('fvLong'), out.long ? `<div class="fig">${out.long}</div>` : '')}${sec(tr('fvStereo'), out.stereo ? `<div class="fig">${out.stereo}</div>` : '')}
${sec(tr('rpHoles'), tbl)}
${sec(tr('rpIcp'), icRows ? `<table><thead><tr><th>${tr('thHole')}</th><th>${tr('icSrc')}</th><th>${tr('drFrom')}</th><th>${tr('drTo')}</th><th>${tr('icLen')}</th><th>${tr('icTT')}</th><th>${tr('icAvg')}</th><th>GT</th></tr></thead><tbody>${icRows}</tbody></table>` : '')}
${sec(tr('rpSched'), gsvg)}
${QCS && QCS.n ? sec(tr('sQc'), $('qcinfo') ? $('qcinfo').innerHTML : '') : ''}
${sec(tr('rpWarn'), warn ? `<ul>${warn}</ul>` : '')}
<p class="muted">${tr('rpFoot')}</p></body></html>`;
  return html;
}
function exportReport() {
  const html = buildReport(); download(new Blob([html], { type: 'text/html' }), `${fileBase()}_report.html`);
  const w = window.open('', '_blank'); if (w) { w.document.open(); w.document.write(html); w.document.close(); setTimeout(() => { try { w.focus(); w.print(); } catch (e) {} }, 600); }
  toast(tr('rpDone'));
}

/* ================= events ================= */
function push() { hist.push(JSON.stringify(S)); if (hist.length > 60) hist.shift(); }
function upd(fn) { push(); fn(); renderInputs(); run(); }
const NUM = new Set(['zone', 'e0', 'n0', 'z0', 'decl', 'dip', 'dd', 't', 'haloHW', 'haloFW', 'dDip', 'inc', 'az', 'g', 'margin', 'tail', 'cPerc', 'cCore', 'cHole', 'gf', 'gt', 'gs', 'gz', 'demZone', 'demRad', 'demOff', 'pad', 'maxSlope', 'srad', 'shift', 'incMin', 'incMax', 'azDev', 'betaMin', 'depthTol', 'earth', 'imgZone', 'imgRad', 'dDd', 'dT', 'dXY', 'dZ', 'lift', 'drift', 'devR', 'rigMax', 'rigMinInc', 'ovb', 'cCas', 'water', 'nqFrom', 'cCoreNQ', 'cGamma', 'gCal', 'sCore', 'sPerc', 'qaqc', 'cAssay', 'rPerc', 'rCore', 'shifts', 'move', 'mob', 'mobDays', 'contPct', 'contMin', 'accE', 'accN', 'trkGrade', 'cTrk', 'floodA', 'floodB', 'lsGrid', 'plunge']);
const DEMKEYS = new Set(['demCrs', 'demZone', 'demOrder', 'demRad', 'demOff']);
let demT;
let typing = null;
document.addEventListener('input', e => {
  const el = e.target;
  if (el.dataset.gl) { if (typing !== el) { push(); typing = el; } const row = S[el.dataset.gl][+el.dataset.gi]; if (!row) return; row[el.dataset.gf] = el.type === 'number' ? (el.value === '' ? '' : +el.value) : el.value; if (el.dataset.gl === 'trenches' || el.dataset.gl === 'zones2') optCache.clear(); run(); if (['drilled', 'svRows', 'assays'].includes(el.dataset.gl)) renderDrilledFit(); renderInputsLists(); return; }
  if (el.dataset.gasn) { S.assayName = el.value; run(); renderDrilledFit(); return; }
  if (el.dataset.lasn != null) { if (typing !== el) { push(); typing = el; } S.gLogs[+el.dataset.lasn].hole = el.value; run(); return; }
  if (el.dataset.lassel != null) { S.lasSel = +el.dataset.lassel; renderGam(); return; }
  if (el.dataset.lascurve != null) { push(); const g = S.gLogs[+el.dataset.lascurve], c = g.alts[+el.value]; g.curve = c.mn; g.unit = c.unit; g.cps = c.cps; g.cpsConfirm = false; renderInputs(); run(); return; }
  if (el.dataset.lascps != null) { push(); S.gLogs[+el.dataset.lascps].cpsConfirm = el.checked; renderInputs(); run(); return; }
  if (el.closest && (el.closest('#spdlg') || el.closest('#fielddlg'))) return;
  if (el.closest && (el.closest('#npform') || el.closest('#ipform') || el.closest('#sadlg'))) return;
  if (el.dataset.list) { if (typing !== el) { push(); typing = el; } const row = S[el.dataset.list][+el.dataset.i]; row[el.dataset.f] = el.type === 'number' ? (el.value === '' ? '' : +el.value) : el.value; run(); if (el.dataset.list === 'drilled') renderDrilledFit(); return; }
  if (el.dataset.vv != null) { const V = VEC[+el.dataset.vv]; if (V) { V.vis = el.checked; saveVec(); run(); } return; }
  if (el.dataset.vrole != null) { const V = VEC[+el.dataset.vrole]; if (V) { V.role = el.value; saveVec(); optCache.clear(); run(); } return; }
  if (el.dataset.vfield != null) { const V = VEC[+el.dataset.vfield]; if (V) { V.field = el.value; saveVec(); run(); } return; }
  if (el.dataset.vcol != null) { const V = VEC[+el.dataset.vcol]; if (V) { V.color = el.value; saveVec(); if (S.fv === 'map') drawMapSoon(); } return; }
  if (el.dataset.k) { if (typing !== el) { push(); typing = el; } const H = S.holes[+el.dataset.i]; H[el.dataset.k] = el.type === 'number' ? (el.value === '' ? '' : +el.value) : el.value; run(); if ($('gridbox').contains(el)) renderHoles(); return; }
  if (el.dataset.lop != null) { const L = LAYERS[+el.dataset.lop]; if (L) { L.op = +el.value / 100; if (S.fv === 'map') drawMapSoon(); saveLayers(); } return; }
  if (el.dataset.lv != null) { const L = LAYERS[+el.dataset.lv]; if (L) { L.vis = el.checked; run(); saveLayers(); } return; }
  if (el.closest && el.closest('#gcp')) return;
  if (!el.id || el.type === 'file') return;
  if (el.type === 'checkbox') { if (el.id in S) { push(); S[el.id] = el.checked; run(); } return; }
  const key = el.id === 'nm' ? 'name' : el.id; if (!(key in S) && !['name'].includes(key)) return;
  if (typing !== el) { push(); typing = el; }
  S[key] = NUM.has(key) ? (el.value === '' ? '' : +el.value) : el.value;
  if (key === 'z0' && S.pm !== 'fix') S.holes.forEach(H => { if (H.pz === '' || H.pz == null) H.pz = S.z0; });
  if (['dd', 'pm', 'imgCrs', 'mc'].includes(key)) renderInputs();
  if (key === 'readings') renderReadings();
  if (key === 'dip' || key === 'dd' || key === 't') { run(); renderDrilledFit(); return; }
  if (key === 'dd' || key === 'z0') renderInputs();
  if (DEMKEYS.has(key)) { if (key === 'demOrder' && DSRC && DSRC.text) { try { const t = DSRC.text; DSRC = DEM.readXYZ(t, { order: S.demOrder }); DSRC.text = t; } catch (err) { DEMERR = err.message; } } renderInputs(); clearTimeout(demT); demT = setTimeout(() => { rebuildGrid(); renderInputs(); run(); }, 350); return; }
  run();
});
document.addEventListener('change', e => { if (e.target.id === 'hemi') { push(); S.hemi = e.target.value; run(); } typing = null; });
document.addEventListener('focusout', () => { typing = null; });
const clicks = {
  'lg-ar': () => { LG = 'ar'; try { localStorage.setItem('dhp2-lang', LG); } catch (e) {} setText(); renderInputs(); run(); },
  'lg-en': () => { LG = 'en'; try { localStorage.setItem('dhp2-lang', LG); } catch (e) {} setText(); renderInputs(); run(); },
  'cs-geo': () => upd(() => { if (S.cs !== 'geo' && G.ok) { S.lat = G.lat.toFixed(6); S.lon = G.lon.toFixed(6); } S.cs = 'geo'; }),
  'cs-utm': () => upd(() => { if (S.cs !== 'utm' && G.ok) { S.zone = G.zone; S.hemi = G.south ? 'S' : 'N'; S.e0 = r2(G.E); S.n0 = r2(G.N); } S.cs = 'utm'; }),
  'rf-true': () => upd(() => S.ref = 'true'), 'rf-mag': () => upd(() => S.ref = 'mag'), 'rf-grid': () => upd(() => S.ref = 'grid'),
  'ty-v': () => upd(() => S.vertical = true), 'ty-i': () => upd(() => S.vertical = false),
  'xp-exp': () => upd(() => S.xPt = 'exp'), 'xp-pt': () => upd(() => S.xPt = 'pt'), 'xa-best': () => upd(() => S.xAz = 'best'), 'xa-main': () => upd(() => S.xAz = 'main'),
  'xs-plunge': () => xsAddPlunge(), 'xs-fan': () => xsAddFan(),
  'az-hw': () => upd(() => S.azMode = 'hw'), 'az-fw': () => upd(() => S.azMode = 'fw'), 'az-c': () => upd(() => S.azMode = 'custom'),
  'pm-slope': () => upd(() => S.pm = 'slope'), 'pm-pad': () => upd(() => { S.pm = 'pad'; S.holes.forEach(H => { if (!Number.isFinite(+H.pz) || H.pz === '') H.pz = S.z0; }); }), 'pm-fix': () => upd(() => { if (S.pm !== 'fix') fillFix(); S.pm = 'fix'; }),
  'm-hybrid': () => upd(() => S.method = 'hybrid'), 'm-core': () => upd(() => S.method = 'core'), 'm-perc': () => upd(() => S.method = 'perc'),
  'tm-perc': () => upd(() => S.tailMethod = 'perc'), 'tm-core': () => upd(() => S.tailMethod = 'core'),
  add: () => upd(() => { const L = S.holes[S.holes.length - 1] || { D: 25, pz: S.z0, off: 0 }; const k = S.holes.length + 1; S.holes.push({ ...L, name: 'DH-' + k, D: (+L.D || 0) + 25 }); S.sel = S.holes.length - 1; }),
  gb: () => upd(generate),
  'dr-exp': () => upd(() => convRef('exp')), 'dr-pad': () => upd(() => convRef('pad')), 'dr-elev': () => upd(() => convRef('elev')),
  bx: exportXlsx, bk: exportKML, bg: exportGPX,
  'dem-load': () => $('dem-file').click(),
  'dem-demo': () => { geo(); if (!G.ok) return; push(); DSRC = null; DNAME = 'demo'; DEMERR = ''; GRID = Object.assign(DEM.demoGrid(+S.z0, toGrid(+S.dd), { radius: 400, cell: 2 }), { E0: G.E, N0: G.N, zone: G.zone, south: G.south, name: 'demo' }); GSTAMP++; saveGridIDB(); renderInputs(); run(); },
  'dem-del': () => { push(); DSRC = null; GRID = null; DEMERR = ''; GSTAMP++; saveGridIDB(); if (S.pm === 'dem' || S.pm === 'opt') S.pm = 'slope'; renderInputs(); run(); },
  'dem-z0': () => { const zd = GV ? DEM.zAt(GV, 0, 0) : NaN; if (Number.isFinite(zd)) upd(() => { S.z0 = r2(zd); }); },
  'pm-dem': () => upd(() => { S.pm = 'dem'; }), 'pm-opt': () => upd(() => { if (S.dref === 'pad') convRef('exp'); S.pm = 'opt'; }),
  'img-sat': () => { IMGKIND = 'sat'; $('img-file').click(); }, 'img-geo': () => { IMGKIND = 'geo'; $('img-file').click(); },
  'map-fit': () => { MAPV = null; run(); }, 'map-fiti': () => { const b = $('fig'); MAPV = fitView(b.clientWidth || 700, b.clientHeight || 500, true); run(); },
  'map-png': () => exportMapPNG(), 'map-tif': () => exportMapTIFF(),
  'fv-sec': () => { S.fv = 'sec'; renderInputs(); run(); }, 'fv-map': () => { S.fv = 'map'; renderInputs(); run(); }, 'fv-long': () => { S.fv = 'long'; renderInputs(); run(); }, 'fv-3d': () => { S.fv = '3d'; renderInputs(); run(); }, 'fv-stereo': () => { S.fv = 'stereo'; renderInputs(); run(); }, 'fv-qc': () => { S.fv = 'qc'; renderInputs(); run(); },
  'xk-fault2': () => upd(() => S.xKind = 'fault2'), 'xk-shoot': () => upd(() => S.xKind = 'shoot'), 'xk-fold': () => upd(() => S.xKind = 'fold'), 'xk-pipe': () => upd(() => S.xKind = 'pipe'),
  'oc-boh': () => upd(() => S.ocRef = 'BOH'), 'oc-toh': () => upd(() => S.ocRef = 'TOH'), 'vg-go': () => genVeins(), 'dp-oc': () => dipFromCore(), 'sf-grid': () => sfGridHoles(), 'ic-drl': () => icToDrilled(),
  'v3-reset': () => { CAM = { az: 215, el: 28, zoom: 1 }; draw3D(); }, 'sp-run': () => runSpacing(), 'fd-rec': () => fieldRecord(),
  las: () => $('las-file').click(), geojson: () => exportGeoJSON(), shp: () => exportSHP(), report: () => exportReport(), spacing: () => openSpacing(), nexthole: () => suggestNext(), field: () => openField(),
  'tr-add': () => upd(() => { const k = (S.trenches || []).length + 1; S.trenches.push({ name: 'T-' + (k + 3), e: G.ok ? r2(G.E + 50 * -Math.cos(toGrid(+S.dd) * RAD) * k) : '', n: G.ok ? r2(G.N + 50 * Math.sin(toGrid(+S.dd) * RAD) * k) : '', z: S.z0, dip: S.dip, dd: S.dd }); }),
  'zn-add': () => upd(() => { S.zones2.push({ name: 'Z' + (S.zones2.length + 2), o: 10, t: 1 }); }),
  'dr-add': () => upd(() => { const r = RES[S.sel]; S.drilled.push(r && r.ok ? { name: r.name, e: r2(r.E), n: r2(r.N), z: r2(r.elev), az: r2(r.azR), inc: r2(r.inc), from: '', to: '', eoh: r2(r.eoh) } : { name: 'DD-' + (S.drilled.length + 1), e: '', n: '', z: '', az: '', inc: '', from: '', to: '', eoh: '' }); }),
  'rd-use': () => { const f = readingsFit(); if (f) upd(() => { S.dip = r2(f.dip); S.dd = r2(f.dd); S.dDip = Math.max(+S.dDip || 0, f.sugDip); S.dDd = Math.max(+S.dDd || 0, f.sugDd); }); },
  'acc-pick': () => { MAPMODE = 'acc'; S.fv = 'map'; renderInputs(); run(); toast(tr('accClick')); },
  'vec-add': () => $('vec-file').click(), bmine: exportMine, bdrl: () => drillerSheets(false),
  bs: () => saveProject(),
  bo: () => $('fo').click(), bp: () => window.print(),
  bu: () => { if (hist.length) { S = JSON.parse(hist.pop()); renderInputs(); run(); } },
  be: () => upd(() => { S = clone(EX); })
};
document.addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (btn && btn.dataset.act) { closeMenus(); act(btn.dataset.act); return; }
  if (btn && btn.dataset.close) { $(btn.dataset.close).hidden = true; return; }
  if (btn && btn.dataset.gtab) { gridTab(btn.dataset.gtab); return; }
  if (btn && btn.dataset.gop) { gridOp(btn.dataset.gop); return; }
  if (btn && btn.dataset.grm != null) { const t = UI.gtab, i = +btn.dataset.grm; push(); glist(t).splice(i, 1); if (t === 'holes' && S.sel >= S.holes.length) S.sel = Math.max(0, S.holes.length - 1); afterData(); return; }
  if (btn && btn.dataset.recopen) { recOpen(btn.dataset.recopen); return; }
  if (btn && btn.dataset.ocuse) { const [i, tg] = btn.dataset.ocuse.split(':'), st = OCSETS[+i]; if (st) useSet(st.f.dip, st.f.dd, tg); return; }
  if (btn && btn.dataset.stuse) { const [i, tg] = btn.dataset.stuse.split(':'); if (STKM && STKM.centers[+i]) { const p2 = STX.planeOfNormal(STKM.centers[+i]); useSet(p2.dip, p2.dd, tg); } return; }
  if (btn && btn.dataset.nhadd) { const [v, u] = btn.dataset.nhadd.split(':').map(Number); push(); const last = S.holes[S.holes.length - 1] || { pz: S.z0 }; S.holes.push({ ...last, name: 'NX-' + (S.holes.length + 1), D: r2(S.dref === 'elev' ? +S.z0 - v : v), off: r2(u) }); S.sel = S.holes.length - 1; optCache.clear(); renderInputs(); run(); toast(tr('nhAdded')); btn.disabled = true; return; }
  if (btn && btn.dataset.lasdel != null) { push(); S.gLogs.splice(+btn.dataset.lasdel, 1); S.lasSel = 0; renderInputs(); run(); return; }
  if (btn && btn.dataset.recdel) { recDel(btn.dataset.recdel); return; }
  if (btn && btn.id === 'ip-pick') { $('ip-file').click(); return; }
  if (btn && btn.id === 'ip-ok') { impApply(); return; }
  if (btn && btn.id === 'np-ok') { createNew(); return; }
  if (btn && btn.id === 'np-save') { saveProject(); createNew(); return; }
  if (btn && (btn.id === 'np-utm-b' || btn.id === 'np-geo-b')) { npCs(btn.id === 'np-geo-b'); return; }
  if (btn && btn.id === 'sa-ok') { doSaveAs(); return; }
  if (btn && clicks[btn.id]) { clicks[btn.id](); return; }
  if (btn && btn.dataset.del != null) { upd(() => { S.holes.splice(+btn.dataset.del, 1); if (S.sel >= S.holes.length) S.sel = Math.max(0, S.holes.length - 1); }); return; }
  if (btn && btn.dataset.pick != null) { S.sel = +btn.dataset.pick; renderHoles(); run(); return; }
  if (btn && btn.closest('#gcp')) return;
  if (btn && btn.dataset.ddip != null) { push(); S.dDip = +btn.dataset.ddip; renderInputs(); run(); toast(tr('ddgSet', { v: S.dDip })); return; }
  if (btn && btn.dataset.ldel != null) { LAYERS.splice(+btn.dataset.ldel, 1); IMGERR = ''; renderLayers(); run(); saveLayers(); return; }
  if (btn && (btn.dataset.lup != null || btn.dataset.ldn != null)) { const i = +(btn.dataset.lup ?? btn.dataset.ldn), j = btn.dataset.lup != null ? i + 1 : i - 1; if (LAYERS[j]) { [LAYERS[i], LAYERS[j]] = [LAYERS[j], LAYERS[i]]; renderLayers(); run(); saveLayers(); } return; }
  if (btn && btn.dataset.lgcp != null) { const L = LAYERS[+btn.dataset.lgcp]; if (L && L.src) openGCP({ src: L.src, kind: L.kind, name: L.name, fmt: L.info.fmt, replace: L }); return; }
  if (btn && btn.dataset.lcrs != null) { const L = LAYERS[+btn.dataset.lcrs]; if (L && L.src) { try { geo(); const c = imgCrsSel(); addLayer(L.src, c, L.kind, L.name, L.info.fmt, { chosen: true }, L); IMGERR = ''; } catch (err) { IMGERR = tr('imgErr', { f: L.name, e: err.message }); } renderLayers(); run(); saveLayers(); } return; }
  if (btn && btn.dataset.rmlist) { upd(() => { S[btn.dataset.rmlist].splice(+btn.dataset.i, 1); }); return; }
  if (btn && btn.dataset.vdel != null) { VEC.splice(+btn.dataset.vdel, 1); saveVec(); optCache.clear(); renderInputs(); run(); return; }
  if (btn && btn.id === 'fit-apply') { const f = DRL && DRL.fit; if (f) upd(() => { S.dip = r2(f.dip); S.dd = r2(norm360(fromGrid(f.dd))); if (Number.isFinite(f.t)) S.t = r2(f.t); S.dDip = f.sugDip; }); toast(tr('fitDone')); return; }
  if (btn && btn.id === 'ds-one') { drillerSheets(true); return; }
  if (btn && btn.dataset.alt != null) { const H = S.holes[S.sel]; if (H) { push(); H.pick = +btn.dataset.alt; run(); } return; }
  const tr_ = e.target.closest('tr[data-row]'); if (tr_) { S.sel = +tr_.dataset.row; renderHoles(); run(); }
});
document.addEventListener('focusin', e => { const el = e.target; if (el.dataset && el.dataset.i != null && +el.dataset.i !== S.sel) { S.sel = +el.dataset.i; document.querySelectorAll('.hrow').forEach((r, k) => r.classList.toggle('sel', k === S.sel)); run(); } });
$('fo').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try { await loadProjectObj(JSON.parse(await f.text())); remember(projectObj()); toast(tr('loaded')); }
  catch (err) { toast(tr('badFile')); }
  e.target.value = '';
});
function generate() {
  const a = +S.gf, z = +S.gt, st = +S.gs, desc = S.dref === 'elev' && a > z; if (!(st > 0) || !(desc || (a > 0 && z >= a))) return;
  const offs = []; for (const t of String(S.go || '0').split(/[,;\s]+/).filter(x => x !== '')) { const m = t.match(/^(-?[\d.]+):(-?[\d.]+):([\d.]+)$/); if (m) { const a0 = +m[1], b0 = +m[2], st0 = Math.abs(+m[3]) || 1; for (let v = a0; a0 <= b0 ? v <= b0 + 1e-9 : v >= b0 - 1e-9; v += a0 <= b0 ? st0 : -st0) offs.push(r2(v)); } else if (Number.isFinite(+t)) offs.push(+t); } if (!offs.length) offs.push(0);
  const L = []; let k = 1;
  const pz = S.pm === 'pad' && Number.isFinite(+S.gz) && S.gz !== '' ? +S.gz : S.z0;
  for (const o of offs) for (let D = a; (desc ? D >= z - 1e-9 : D <= z + 1e-9) && L.length < 200; D += desc ? -st : st) L.push({ name: 'DH-' + (k++), D: r2(D), pz, off: o });
  S.holes = L; S.sel = 0;
}
function convRef(to) {
  const from = S.dref || 'exp'; if (from === to) return;
  compute();
  S.holes.forEach((H, k) => { const r = RES[k]; if (!r || !r.ok) return; const dExp = r.D, dCol = r.D + r.zc;
    H.D = r2(to === 'exp' ? dExp : to === 'pad' ? dCol : P.z0 - dExp); });
  if (to === 'elev') { S.gf = r2(S.z0 - 25); S.gt = r2(S.z0 - 100); S.gs = 25; } else if (from === 'elev') { S.gf = 25; S.gt = 100; S.gs = 25; }
  S.dref = to;
}
function fillFix() { // give each hole a pad at its present collar so the switch keeps the plan
  compute();
  S.holes.forEach((H, k) => { const r = RES[k]; if (r && r.ok) { H.pe = r2(r.E); H.pn = r2(r.N); H.plat = r.lat.toFixed(6); H.plon = r.lon.toFixed(6); H.pz = r2(r.elev); } else if (H.pz === '' || H.pz == null) H.pz = S.z0; });
}
$('dem-file').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return; toast(tr('demLoading'));
  try {
    const buf = await f.arrayBuffer(), src = await DEM.readAny(f.name, buf);
    if (!src.aff && !src.points) throw new Error('no georeferencing');
    if (/XYZ/.test(src.format)) { const t = new TextDecoder().decode(new Uint8Array(buf)); const s2 = S.demOrder === 'yxz' ? DEM.readXYZ(t, { order: 'yxz' }) : src; s2.text = t; DSRC = s2; } else DSRC = src;
    DNAME = f.name; DEMERR = ''; push(); geo();
    S.demCrs = DSRC.crs && DSRC.crs.kind !== 'geo' ? 'auto' : DSRC.crs ? 'geo' : DSRC.geoGuess ? 'geo' : 'utm'; if (S.demCrs === 'utm') S.demZone = G.zone || '';
    rebuildGrid(); if (GRID) toast(tr('demLoaded'));
  } catch (err) { DSRC = null; DEMERR = err && err.message || String(err); }
  e.target.value = ''; renderInputs(); run();
});
$('img-file').addEventListener('change', async e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) await loadImageFiles(fs, IMGKIND); });
IDB.get('layers').then(async arr => { if (arr && arr.length && !LAYERS.length) { for (const o of arr) { try { LAYERS.push(await layerFromStored(o, o.blob)); } catch (e) {} } renderInputs(); run(); } });
wireGCP();
$('vec-file').addEventListener('change', async e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) await loadVecFiles(fs); });
IDB.get('vectors').then(v => { if (Array.isArray(v) && v.length && !VEC.length) { VEC = v; VSTAMP++; renderInputs(); run(); } });
IDB.get('grid').then(g => { if (g && g.z && !GRID && !DSRC) { GRID = g; GSTAMP++; renderInputs(); run(); } });
let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { run(); if (GCP) drawGCP(); }, 120); });
['tr-add', 'zn-add', 'dr-add'].forEach(k => { const f = clicks[k], t = { 'tr-add': 'trenches', 'zn-add': 'zones2', 'dr-add': 'drilled' }[k]; clicks[k] = () => { f(); gridTab(t); }; });
wireMenu(); applyUI(); showNode();
$('las-file').addEventListener('change', async e => { const fs = [...e.target.files]; e.target.value = ''; if (fs.length) await loadLAS(fs); });
$('fd-hole').addEventListener('change', () => fieldRender());
new MutationObserver(() => { if ($('fielddlg').hidden && FDW != null && navigator.geolocation) { navigator.geolocation.clearWatch(FDW); FDW = null; } }).observe($('fielddlg'), { attributes: true, attributeFilter: ['hidden'] });
$('saname').addEventListener('keydown', e => { if (e.key === 'Enter') doSaveAs(); });
setText(); renderInputs(); run();
window.__dhp = { act, run, XSI: () => XSI, OCR: () => OCR, OCSETS: () => OCSETS, ICP: () => ICP, SURF: () => SURF, QCS: () => QCS, STKM: () => STKM, loadLAS, buildReport, runSpacing, suggestNext, gisFeatures, shpFiles, exportSHP, exportGeoJSON, CAM: () => CAM, openImport, impFile: f => impFile(f), impApply, IMP: () => IMP, UI: () => UI, gridTab, saveProject, projectObj, loadProjectObj, openRecent, createNew, openNew, assayAvg, DRL: () => DRL, VEC: () => VEC, exportMine, drillerHTML, drillerSheets, loadVecFiles, totals, S: () => S, RES: () => RES, GRID: () => GRID, LAYERS: () => LAYERS, MAPTF: () => MAPTF, exportXlsx, exportKML, exportGPX, exportMapPNG, exportMapTIFF, loadImageFiles, setLang: l => { LG = l; setText(); renderInputs(); run(); } };
})();
