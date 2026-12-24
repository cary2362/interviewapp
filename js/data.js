// 複習內容資料：公司、服務、航空、單字、題庫、練習題。修改內容只要改這個檔案。
export const SERVICES=[
{n:'運務服務',e:'Traffic and Customer Service',i:'ticket',k:['運務'],me:1,d:'第一線旅客服務部門（你應徵的單位）：讓旅客在登機前掌握最新航程資訊，同時把關飛航安全。',it:['櫃台報到：劃位、出票、行李托運、查驗目的地簽證文件','票務訂位：開票、退票、換票等諮詢','登機門服務：最新班機動態、登機廣播、協助旅客登機','機坪作業協調及監督：檢視行李裝載、飛機需求、航機地損檢查','行李服務諮詢：轉機行李、遺失與損壞'],u:'service-operation'},
{n:'機坪服務',e:'Ramp Service',i:'plane',k:['機坪'],d:'負責各型航機在桃園機場停降時的場面作業，需會操作重裝備並引導航機安全進出。',it:['航機進、離場引導','輪檔、滅火機作業','車道管制及耳機通話','飲水添加、清廁作業','電源車、氣源車、冷氣車作業','煞車冷卻、擋風玻璃擦拭','推機、移位與異常支援'],u:'service-ramp'},
{n:'旅客服務',e:'Passenger Service',i:'person',k:['旅客'],d:'地勤 6 部中唯一直接面對旅客的部門，提供賓至如歸的協助。',it:['傷患輪椅、擔架服務','出境櫃檯行李裝櫃與拖運','進口行李拆理、轉機處理','出入境旅客推行李車服務'],u:'service-passenger'},
{n:'機艙服務',e:'Cabin Service',i:'seat',k:['機艙','客艙'],d:'人數最多的作業部，負責客艙清潔與侍應品補給，讓航機以全新面貌出發。',it:['機艙深度、中度與一般清潔','機艙垃圾運送傾倒','侍應品裝卸'],u:'service-cabin'},
{n:'客機裝卸',e:'Passenger Flight Loading',i:'bag',k:['客機'],d:'負責客機的行李、貨物、郵件裝卸，講求快速又精確。',it:['進、出口行李貨物與郵件之裝卸、拖運','客機裝卸與機邊拆、打盤（櫃）'],u:'service-passenger-loading'},
{n:'貨機裝卸',e:'Cargo Flight Loading',i:'box',k:['貨機'],d:'負責全貨機的貨物裝卸，包含快遞、精密儀器與特殊貨物。',it:['進、出口貨物、快遞、精密儀器及特殊貨物之裝卸、拖運','貨機裝卸與機邊拆、打盤（櫃）'],u:'service-cargo-loading'},
{n:'貨運服務',e:'Freight Service',i:'boxes',k:['貨運','貨物'],d:'提供貨物與郵件安全完善的裝載調度，確保準確完整送達。',it:['進出口貨物及郵件拖運','貨運倉儲之轉運'],u:'service-cargo'},
{n:'修護服務',e:'Equipment Maintenance',i:'wrench',k:['修護','維修','維護'],d:'修護廠負責維修公司地勤裝備，確保性能與作業安全，也接受外部客戶委修。',it:['品檢：維修品質管制、客戶抱怨處理','補給：裝備器材採購與庫存管理','修管：裝備修護保養管制與性能改進','修護：動力裝備保養、空橋與 400 赫茲電源設備維修、非動力裝備製造'],u:'service-maintenance'},
{n:'作業管制',e:'Operation Control Center (OCC)',i:'tower',k:['管制'],d:'提供最正確的航情資訊，作為人力與裝備調派依據，並負責即時通報與危機處理。',it:['彙整即時客、貨機航情與每季航情資料','制定每日航情到離時刻表，派遣人力裝備','掌握航情變動，及時通報','配合航站緊急應變，提供支援','與航空公司協調溝通，協助解決客戶問題','協助班機調度，提升機坪使用率'],u:'service-control'}
];

export const AIR=`中華航空|China Airlines|臺灣|CI|
UPS|UPS|美國|5X|c
國泰航空|Cathay Pacific|香港|CX|
中國東方航空|China Eastern Airlines|中國|MU|
中國國際航空|Air China|中國|CA|
聯邦快遞|FedEx (Federal Express)|美國|FX|c
中國南方航空|China Southern Airlines|中國|CZ|
日本航空|Japan Airlines|日本|JL|
日本越洋航空|Japan Transocean Air|日本|NU|
泰國航空|Thai Airways|泰國|TG|
菲律賓航空|Philippine Airlines|菲律賓|PR|
馬來西亞航空|Malaysia Airlines|馬來西亞|MH|
聯合航空|United Airlines|美國|UA|
荷蘭皇家航空|KLM Royal Dutch Airlines|荷蘭|KL|
大韓航空|Korean Air|韓國|KE|
華信航空|Mandarin Airlines|臺灣|AE|
盧森堡國際貨運航空|Cargolux Airlines International|盧森堡|CV|c
越南航空|Vietnam Airlines|越南|VN|
阿聯酋航空|Emirates|阿聯酋|EK|
捷星日本航空|Jetstar Japan|日本|GK|
澳門航空|Air Macau|澳門|NX|
海南航空|Hainan Airlines|中國|HU|
中國貨運航空|China Cargo Airlines|中國|CK|c
中國郵政航空|China Postal Airlines|中國|CF|c
山東航空|Shandong Airlines|中國|SC|
深圳航空|Shenzhen Airlines|中國|ZH|
四川航空|Sichuan Airlines|中國|3U|
廈門航空|Xiamen Airlines|中國|MF|
金鵬航空|Suparna Airlines|中國|Y8|c
立榮航空|UNI Air|臺灣|B7|
台灣虎航|Tigerair Taiwan|臺灣|IT|
土耳其航空|Turkish Airlines|土耳其|TK|
真航空|Jin Air|韓國|LJ|
泰瑞航空|Trinity Airways|韓國|TW|
亞洲航空|AirAsia Group|馬來西亞、菲律賓、泰國||
德安航空|Daily Air|臺灣|DA|
泰國獅子航空|Thai Lion Air|泰國|SL|
順豐航空|SF Airlines|中國|O3|c
美國博立航空|Polar Air Cargo|美國|PO|c
香港華民航空|Air Hong Kong|香港|LD|c
濟州航空|Jeju Air|韓國|7C|
樂桃航空|Peach Aviation|日本|MM|
汶萊皇家航空|Royal Brunei Airlines|汶萊|BI|
越竹航空|Bamboo Airways|越南|QH|
馬來西亞峇迪航空|Batik Air Malaysia|馬來西亞|OD|
宿霧太平洋航空|Cebu Pacific Air|菲律賓|5J|
亞特拉斯航空|Atlas Air|美國|5Y|c
香港快運|HK Express|香港|UO|
捷翼航空|ZIPAIR Tokyo|日本|ZG|
中原龍浩航空|Long Hao Aviation|中國|GI|c
大灣區航空|Greater Bay Airlines|香港|HB|
菲律賓皇家航空|Royal Air Philippines|菲律賓|RW|
可依航空|Aero K|韓國|RF|
香港貨運航空|Hong Kong Air Cargo|香港|RH|c
越捷航空|VietJet Air|越南|VJ|
泰國越捷航空|Thai VietJet Air|泰國|VZ|
義大利盧森堡航空|Cargolux Italia|義大利|C8|c
易斯達航空|Eastar Jet|韓國|ZE|
達美航空|Delta Air Lines|美國|DL|
越旅航空|Vietravel Airlines|越南|VU|
普萊米婭航空|Air Premia|韓國|YP|
東南亞國際航空|SE Air|菲律賓||
新加坡航空|Singapore Airlines|新加坡|SQ|
阿提哈德航空|Etihad Airways|阿聯酋|EY|
安捷航空|ANA（官網名稱）|臺灣||
沅星航空|Metarstar Airlines|臺灣||
飛特立航空|Executive Aviation|臺灣||b
飛聖商務航空中心|Skyvision Jet Center|臺灣||b
華捷商務航空|Win Air|臺灣||b
緬甸國際航空|Myanmar Airways International|緬甸|8M|
太陽富國航空|Sun PhuQuoc Airways|越南||`.split('\n').map(l=>{const [z,e,c,code,t]=l.split('|');return {z,e,c,code,t}});
export const AIR_NOTE={'中華航空':'最大股東（49%），華航集團','UPS':'股東之一（6%）','樂桃航空':'2020 起運務一條龍代理；頒發 FY25 準點目標獎','易斯達航空':'2026/2 全代理作業正式啟動','聯合航空':'2005 年台北站客艙清潔評比全球第一'};
export const REG=c=>/臺灣/.test(c)?'台灣':/日本/.test(c)?'日本':/韓國/.test(c)?'韓國':/中國|香港|澳門/.test(c)?'中港澳':/美國|荷蘭|盧森堡|義大利|土耳其|阿聯酋/.test(c)?'歐美中東':'東南亞';

export const VOC_RAW=`#機場航站
第一航廈|Terminal 1 (T1)
報到櫃台|check-in counter
自助報到機|self check-in kiosk / kiosk
登機門|boarding gate / gate
登機證|boarding pass
空橋|jet bridge / boarding bridge / aerobridge
接駁車|shuttle bus
出境|departure
入境|arrival
過境|transit
轉機|transfer / connecting flight|*
管制區|restricted area
證照查驗|immigration / passport control
海關|customs
檢疫|quarantine
免稅店|duty-free shop
貴賓室|lounge
航班資訊看板|flight information display / FIDS
失物招領|lost and found
#票務艙等
頭等艙|first class
商務艙|business class
豪華經濟艙|premium economy class / premium economy|*
經濟艙|economy class
電子機票|e-ticket / electronic ticket
訂位代號|booking reference / PNR
劃位|seat assignment
靠窗座位|window seat
靠走道座位|aisle seat
緊急出口座位|exit row seat
升等|upgrade
超賣|overbooking / overbooked
候補|standby / waitlist
單程票|one-way ticket
來回票|round-trip ticket
開票|ticketing / issue a ticket
退票|refund
改票|reissue / change
護照|passport
簽證|visa
有效期限|expiry date / validity
常客會員|frequent flyer
嬰兒旅客|infant
無人陪伴兒童|unaccompanied minor / UM
輪椅服務|wheelchair service
行動不便旅客|passenger with reduced mobility / PRM
#行李
托運行李|checked baggage
隨身行李|carry-on baggage / hand luggage / cabin baggage
免費行李額度|free baggage allowance / baggage allowance
超重行李|excess baggage / overweight baggage
行李條|baggage tag
行李提領處|baggage claim
行李轉盤|baggage carousel
遺失行李|lost baggage / missing baggage
行李損壞|damaged baggage
行李推車|baggage cart / trolley
易碎物品|fragile item
行李分揀|baggage sorting
優先行李|priority baggage
#安檢危險品
違禁品|prohibited items|*
液體|liquids / liquid|*
危險物品|dangerous goods / DG
鋰電池|lithium battery
行動電源|power bank
尖銳物品|sharp objects
打火機|lighter
安全檢查|security check / security screening
X 光機|X-ray machine
金屬探測門|walk-through metal detector
#航班狀態
準時|on time
延誤|delay / delayed|*
取消|cancellation / cancelled
登機中|now boarding / boarding
最後登機廣播|final call / last call
已起飛|departed
已抵達|arrived / landed
預計起飛時間|estimated time of departure / ETD
表定抵達時間|scheduled time of arrival / STA
轉降|diversion / diverted
登機門更改|gate change
天候不佳|bad weather / adverse weather
機械故障|mechanical problem / technical problem
航空管制|air traffic control / ATC
補償|compensation
餐券|meal voucher
住宿安排|hotel accommodation / accommodation
改訂機位|rebook / rebooking
準點率|on-time performance / OTP
#機坪作業
停機坪|apron / ramp|*
跑道|runway
滑行道|taxiway
停機位|parking stand / parking bay
推機|pushback
拖機|towing
飛機拖車|aircraft tug / tow tractor / tug
輪檔|wheel chock / chock
航機引導|marshalling
引導員|marshaller
耳機員|headset operator
電源車|ground power unit / GPU
氣源車|air start unit / ASU
冷氣車|air conditioning unit / ACU
扶梯車|passenger stairs / step car
滾帶車|belt loader
貨櫃裝卸車|cargo loader / high loader
貨櫃|container / ULD
貨盤|pallet
散艙|bulk hold / bulk compartment
腹艙|lower deck / belly hold
主艙|main deck
清廁車|lavatory service truck / lav truck
飲水車|potable water truck / water truck
加油|refueling
地勤人員|ground staff / ground handling staff
外物損傷|foreign object debris / FOD
載重平衡|weight and balance / load control
艙單|manifest
過站作業時間|turnaround time
#貨運機艙
貨機|freighter / cargo aircraft
客機|passenger aircraft
空運提單|air waybill / AWB
郵件|mail
快遞|express / courier
易腐貨物|perishable cargo / perishables
活體動物|live animals / AVI
打盤|build-up / pallet build-up
拆盤|break-down
倉儲|warehouse / storage
客艙清潔|cabin cleaning
侍應品|catering supplies / in-flight supplies
空服員|flight attendant / cabin crew
機長|captain
頭頂置物櫃|overhead bin / overhead compartment
安全帶|seat belt
#公司專有
桃園航勤股份有限公司|Taoyuan International Airport Services Co., Ltd. / TIAS|*
地勤服務|ground handling services / ground handling
國際航空運輸協會|International Air Transport Association / IATA
地勤作業安全稽核|IATA Safety Audit for Ground Operations / ISAGO
作業管制中心|Operation Control Center / OCC
飛航安全|flight safety / aviation safety
永續經營|sustainable operation / sustainability
企業識別系統|Corporate Identity System / CIS`;
export const VOC=[];{let cat='';for(const l of VOC_RAW.split('\n')){if(l[0]==='#'){cat=l.slice(1);continue}const [z,e,h]=l.split('|');VOC.push({c:cat,z,e,h:!!h})}}
export const CATS=[...new Set(VOC.map(v=>v.c))];

// 句子中翻英：最後有 1 的是面試者回報考過的，其他是自編練習
// 練習紀錄用句子的順序對應（下面的 EZ 也是），所以新句子加在最後面，不要刪除或調換
export const SENT=[
['為確保飛航安全，所有帶上機的隨身行李都需要符合相關規範。','To ensure flight safety, all carry-on baggage brought on board must comply with the relevant regulations.',1],
['桃園航勤致力於提供卓越的地面服務。','Taoyuan International Airport Services is committed to providing excellent ground handling services.',1],
['請出示您的護照和登機證。','May I see your passport and boarding pass, please?'],
['您的班機因天候不佳而延誤，造成不便，敬請見諒。','Your flight has been delayed due to bad weather. We apologize for the inconvenience.'],
['您的行李超重三公斤，需要支付超重費用。','Your baggage is three kilograms overweight, so you will need to pay an excess baggage fee.'],
['行動電源和鋰電池不可放在托運行李中。','Power banks and lithium batteries are not allowed in checked baggage.'],
['每個液體容器不可超過 100 毫升。','Each liquid container must not exceed 100 milliliters.'],
['登機門已更改為 C5，請前往新的登機門。','The boarding gate has been changed to C5. Please proceed to the new gate.'],
['請於起飛前 40 分鐘抵達登機門。','Please arrive at the boarding gate 40 minutes before departure.'],
['轉機旅客請依指標前往轉機櫃台。','Transfer passengers, please follow the signs to the transfer counter.'],
['如果您的行李遺失，請到行李服務櫃台登記。','If your baggage is missing, please report it at the baggage service counter.'],
['我們會盡快為您改訂下一班可搭乘的班機。','We will rebook you on the next available flight as soon as possible.'],
['請將您的行李放在磅秤上。','Please place your baggage on the scale.'],
['您想要靠窗還是靠走道的座位？','Would you like a window seat or an aisle seat?'],
['報到櫃台將於起飛前一小時關閉。','The check-in counter will close one hour before departure.'],
['您的行李會直掛到最終目的地。','Your baggage will be checked through to your final destination.'],
['很抱歉，這班飛機已經客滿。','We are sorry, but this flight is fully booked.'],
['請問您的行李裡有易碎物品嗎？','Do you have any fragile items in your baggage?'],
['因前段航班晚到，本班機將延誤三十分鐘。','This flight will be delayed by 30 minutes due to the late arrival of the incoming aircraft.'],
['需要輪椅服務的旅客，請告知我們的地勤人員。','Passengers who need wheelchair assistance, please inform our ground staff.'],
['您的護照效期不到六個月，可能無法入境。','Your passport is valid for less than six months, so you may be denied entry.'],
['請出示您目的地國家的簽證。','Please show me the visa for your destination country.'],
['為了您的安全，請勿跨越黃線。','For your safety, please do not cross the yellow line.'],
['安全是地勤作業的首要考量。','Safety is the top priority in ground handling.'],
['現在開始登機，請依座位排數排隊。','We are now boarding. Please line up according to your row number.'],
['商務艙旅客可以優先登機。','Business class passengers may board first.'],
['隨身行李的重量不可超過七公斤。','Carry-on baggage must not weigh more than seven kilograms.'],
['您可以在行李轉盤領取行李。','You can collect your baggage at the baggage carousel.'],
['這件行李太大，無法帶上飛機。','This bag is too large to take on board.'],
['請問您今天要托運幾件行李？','How many pieces of baggage would you like to check in today?'],
['對於航班取消造成的不便，我們深感抱歉。','We sincerely apologize for the inconvenience caused by the flight cancellation.'],
['我們會提供餐券給受影響的旅客。','We will provide meal vouchers to the affected passengers.'],
['抵達後，請到轉機櫃台領取下一段的登機證。','After arrival, please go to the transfer counter to collect your next boarding pass.'],
['桃園航勤為七十多家航空公司提供地勤服務。','Taoyuan International Airport Services provides ground handling services for more than seventy airlines.'],
['裝卸人員正在將行李裝上飛機。','The loaders are loading the baggage onto the aircraft.'],
['停機坪上的所有人員都必須穿反光背心。','All staff on the apron must wear high-visibility vests.'],
['刀具不可放在隨身行李中，請改為托運。','Knives are not allowed in carry-on baggage. Please put them in your checked baggage.'],
['這班飛機預計下午三點四十五分抵達。','The flight is expected to arrive at 3:45 p.m.'],
['最後登機廣播，請林先生立即前往 B7 登機門。','This is the final boarding call. Mr. Lin, please proceed to Gate B7 immediately.'],
['準時起飛需要各部門密切合作。','On-time departure requires close cooperation among all departments.']
];

// 每日英翻中（自編練習）
export const EZ=[
['All liquids in your carry-on baggage must be placed in a clear, resealable plastic bag.','隨身行李中的所有液體都必須放在透明、可重複密封的塑膠袋內。'],
['Boarding will begin in ten minutes. Please have your boarding pass and passport ready.','十分鐘後開始登機，請準備好您的登機證和護照。'],
['Due to strong winds, all flights are temporarily suspended.','由於強風，所有航班暫時停飛。'],
['Excess baggage will be charged according to the airline\'s policy.','超重行李將依航空公司的規定收費。'],
['Please make sure the name on your ticket matches the name on your passport.','請確認機票上的姓名與護照上的姓名相符。'],
['The cabin must be cleaned and restocked before the next group of passengers boards.','下一批旅客登機前，客艙必須完成清潔並補充侍應品。'],
['Ground staff are responsible for checking in passengers, handling baggage and assisting with boarding.','地勤人員負責為旅客辦理報到、處理行李，並協助登機。'],
['If you have a connecting flight, please go directly to the transfer counter.','如果您要轉機，請直接前往轉機櫃台。'],
['Unaccompanied minors must be escorted by airline staff at all times.','獨自搭機的未成年旅客，必須全程由航空公司人員陪同。'],
['We are sorry, but the gate has closed and boarding is no longer possible.','很抱歉，登機門已經關閉，無法再登機。'],
['Your baggage was sent to the wrong airport. We will deliver it to your hotel tomorrow.','您的行李被送到錯誤的機場，我們明天會將行李送到您的飯店。'],
['A free shuttle runs between the two terminals.','兩座航廈之間有免費接駁車往返。'],
['Passengers seated in rows 30 to 45 are now invited to board.','現在請座位在第 30 至 45 排的旅客登機。'],
['The flight has been diverted to another airport because of heavy fog.','因為濃霧，該航班已改降其他機場。'],
['Please arrive at the airport at least two hours before your departure time.','請至少在起飛前兩小時抵達機場。'],
['Every vehicle on the apron must give way to moving aircraft.','停機坪上的所有車輛都必須禮讓移動中的航機。'],
['The loading team must make sure that the weight on the aircraft is properly balanced.','裝載人員必須確保飛機上的重量分配平衡。'],
['If you miss your flight, please contact the airline\'s service counter for assistance.','若您錯過班機，請洽航空公司的服務櫃台尋求協助。'],
['Dangerous goods must be declared before they can be accepted for transport.','危險物品必須先申報，才能受理運送。'],
['Please keep your baggage claim tag until you have collected your bags.','請保留您的行李存根，直到領到行李為止。'],
['This seat is next to an emergency exit, so you must be able to assist the crew if necessary.','這個座位在緊急出口旁，因此您必須能在必要時協助機組人員。'],
['The captain has informed us that we will depart as soon as the runway is clear.','機長通知我們，跑道淨空後就會立即起飛。'],
['We offer special assistance to elderly passengers and families with infants.','我們為年長旅客和帶嬰兒的家庭提供特別協助。'],
['This flight is overbooked, and we are looking for volunteers to take a later flight.','本航班超額訂位，我們正在徵求自願改搭較晚班機的旅客。'],
['Good teamwork helps us complete every turnaround on time.','良好的團隊合作讓我們能準時完成每一次航機過站作業。'],
['Please remove your laptop from your bag before going through security.','通過安檢前，請將筆記型電腦從包包中取出。'],
['It was the first ground handling company in Taiwan to pass the ISAGO safety audit.','它是台灣第一家通過 ISAGO 安全稽核的地勤公司。'],
['Passengers must go through immigration before entering the departure lounge.','旅客必須先通過證照查驗，才能進入候機室。'],
['We value safety, efficiency and service in everything we do.','我們在每項工作中都重視安全、效率與服務。'],
['A passenger has left a bag at the gate. Please contact security right away.','有旅客把包包遺留在登機門，請立即聯絡保全人員。'],
['The estimated time of arrival has been changed from 14:20 to 15:05.','預計抵達時間已從 14:20 改為 15:05。'],
['Priority baggage will be delivered to the carousel first.','優先行李會最先送上行李轉盤。'],
['Hearing protection is required when working near running engines.','在運轉中的引擎附近工作時，必須配戴聽力防護具。'],
['We appreciate your patience while we resolve the technical problem.','感謝您在我們排除技術問題期間耐心等候。'],
['Your seat has been upgraded to premium economy at no extra cost.','您的座位已免費升等至豪華經濟艙。'],
['Pets must travel in an approved carrier and be registered in advance.','寵物必須放在合格的運輸籠內，並事先登記。'],
['Shift work is part of this job because flights operate day and night.','因為航班日夜運作，輪班是這份工作的一部分。'],
['Please check the flight number and gate again before making an announcement.','廣播前，請再次確認航班編號和登機門。'],
['Damaged baggage should be reported before you leave the arrival hall.','行李若有損壞，請在離開入境大廳前通報。'],
['Our goal is to make every passenger\'s journey smooth and comfortable.','我們的目標是讓每位旅客的旅程順暢又舒適。']
];

export const PA=[
{t:'開始登機',en:'Good afternoon, ladies and gentlemen. China Airlines flight CI 100 to Tokyo Narita is now boarding at Gate A5. Passengers traveling with small children and those who need special assistance are invited to board first. Please have your passport and boarding pass ready. Thank you.'},
{t:'班機延誤',en:'Ladies and gentlemen, may I have your attention, please. Peach Aviation flight MM 028 to Osaka Kansai has been delayed due to the late arrival of the incoming aircraft. The new departure time is 3:45 p.m. We apologize for the inconvenience and thank you for your patience.'},
{t:'最後登機',en:'This is the final boarding call for passenger Lin Mei-Hua traveling to Bangkok on Thai Airways flight TG 635. Please proceed to Gate B7 immediately. The gate will close in five minutes. Thank you.'},
{t:'登機門更改',en:'Attention, please. Eastar Jet flight ZE 892 to Seoul Incheon will now depart from Gate D3 instead of Gate D1. Passengers on this flight, please proceed to Gate D3. Thank you.'},
{t:'取消與改訂',en:'Ladies and gentlemen, we regret to announce that Jeju Air flight 7C 2602 to Busan has been cancelled due to bad weather. Please go to the service counter near Gate C2, where our ground staff will help you rebook your flight and provide meal vouchers. We sincerely apologize for the inconvenience.'}
];

export const NATO='Alpha Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(' ');
export const NUMS=['Zero','One','Two','Tree','Four','Fife','Six','Seven','Eight','Niner'];

export const QS=[
{id:'intro',q:'請用中文做 1 分鐘自我介紹',w:'表達是否清楚、經歷與運務工作的連結',a:'現況（學歷／現職）→ 1 個最能代表你的服務經驗（有情境、有數字）→ 為什麼適合運務（服務熱忱、抗壓、英文）→ 收尾表達加入意願。控制在 45–60 秒。',s:'三位都被問'},
{id:'why',q:'為什麼想做地勤？為什麼選桃勤？',w:'動機是否務實、能否穩定久任',a:'不要只說「憧憬航空業」。先連結自己的服務經驗，再帶出桃勤是國內規模最大的地勤公司（桃園機場定期航空客戶市占約 80%、台灣首家通過 ISAGO），想在第一線累積專業。',s:'B、C'},
{id:'know',q:'你對桃園航勤了解多少？',w:'有沒有做功課',a:'挑 3 點：① 1979 年隨桃園機場啟用營運，華航、交通部、UPS 合資 ② 九大服務與代理 70 多家航空 ③ 近期亮點：協力桃園機場獲 Skytrax 全球最佳行李運送、樂桃 FY25 準點目標獎、電動裝備與 ISO 14001。可以再補一句 TIAS 四原則。',s:'B'},
{id:'cs',q:'有沒有難忘的客戶服務經驗？',w:'服務態度與解決問題的能力',a:'用 STAR：情境（例如尖峰時段大量旅客、客訴）→ 任務 → 你做了什麼 → 結果。挑有壓力、有轉折的例子。',s:'A'},
{id:'shift',q:'工作要輪班，可能很晚才下班，可以接受嗎？',w:'配合度與穩定性',a:'明確說可以，再給理由：了解航班運作特性、過去有輪班或服務業經驗、住處與交通已規劃好。',s:'三位都被問'},
{id:'commute',q:'你怎麼通勤？住哪裡？會在附近租屋嗎？',w:'能否準時、穩定上班',a:'講具體地名與交通工具（例：錄取後在南崁、菓林、大園一帶租屋；有機車或汽車）。公司福利也有上下班交通車補助。',s:'A、B'},
{id:'cross',q:'為什麼要跨縣市來找工作？',w:'會不會很快離職',a:'如實回答，並說明住處或交通已安排好、願意長期發展。',s:'B'},
{id:'license',q:'有駕照嗎？有車嗎？',w:'輪班時段的交通',a:'如實回答。官網報名資料也把汽車駕照列為「佳」，有的話記得提。',s:'B'},
{id:'pressure',q:'航班一班接一班，一班 delay 就影響後面、常需加班，你能適應嗎？',w:'抗壓度、對工作節奏的認知',a:'先表示理解準點的重要，再舉一個高壓下仍維持品質的例子，最後說自己的調適方式。',s:'B'},
{id:'delay',q:'班機延誤，旅客很生氣，你會怎麼處理？',w:'應變與服務技巧',a:'安撫與同理 → 說明原因與最新資訊 → 依航空公司規定提供方案（改訂機位、餐券、住宿）→ 無法處理時回報主管。語氣穩定、不推卸。',s:'C'},
{id:'start',q:'最快什麼時候可以報到？',w:'時程能否配合',a:'先確認現職交接時間再回答。有面試者被告知報到日若無法配合可能影響錄取，能配合就盡量配合。',s:'B'},
{id:'friend',q:'有認識的人在桃勤工作嗎？',w:'背景與對工作的了解',a:'如實回答；如果有，可以說從對方身上了解到工作辛苦的一面，仍然想加入。',s:'B'},
{id:'ask',q:'有沒有想了解航勤其他單位的事？什麼都可以問',w:'主動性與對公司的興趣（曾被連問兩次）',a:'一定要準備 2–3 個反問題，不要說「沒有」。參考下方建議。',s:'B'},
{id:'hire',q:'我們為什麼要錄取你？',w:'自信與自我定位',a:'三點收束：服務經驗、溝通與英文、抗壓與配合度。語氣要自信。',s:'C 的建議'}
];
// 公司題默寫：{ } 裡是要填的字。練熟後（第 2 級起）改成整句默寫，只要寫出每個 { } 的字就算對
export const CO=[
{id:'name',n:'公司英文全名',tag:'筆試考過',q:'「桃園航勤股份有限公司」的英文全名是？',a:'Taoyuan International Airport Services Co., Ltd.',ok:['Taoyuan International Airport Services','Taoyuan International Airport Services Company Limited']},
{id:'svc',n:'九大服務',tag:'筆試考過',q:'列舉桃勤的服務項目（筆試要寫 5 項，能寫幾項就寫幾項）'},
{id:'tias',n:'TIAS 四大原則',q:'寫出 TIAS 四個字首代表的英文',c:'T　目標 {Target}\nI　智慧 {Intelligence}\nA　積極 {Activeness}\nS　服務 {Service}'},
{id:'vz',n:'願景（中文）',q:'桃勤的願景是什麼？',c:'桃勤專業{有口皆碑}，地勤服務{世界一流}，成為客戶最信賴的{合作夥伴}。'},
{id:'mz',n:'使命（中文）',q:'桃勤的使命是什麼？',c:'提供{安全服務}，精進{智能創新}，營造{友善職場}，追求{永續經營}。'},
{id:'ve',n:'願景（英文）',q:'願景的英文怎麼寫？',c:'{Word-of-Mouth} Proficiency. {World-Class} Ground Service. Worth trusting {partner}.'},
{id:'me',n:'使命（英文）',q:'使命的英文怎麼寫？',c:'Provide {Safety} Service. Improve Intelligence {Innovation}. Build {Friendly} Environment. Aim for {Sustainable} Development.'}
];

export const ASKS=['新進運務員的訓練大約多久？會包含哪些課程？（官網有「運務櫃檯操作」「旅客報到登機訓練」）','運務部目前是幾班制？新人通常從哪個班別開始？','新人一開始通常負責哪幾家航空公司的作業？','未來有沒有機會輪調到作業管制或其他部門學習？','公司導入 AI 智能翻譯、智能排班後，第一線同仁的工作有哪些改變？'];
export const CHECK=['制式履歷表（官網下載，一式兩頁）','一吋半身照（貼在履歷表上）','最高學歷畢業證書影本','身分證正反面影本 2 份（A4 原比例）','戶口名簿或戶籍謄本影本','汽車駕照影本（有的話加分）','6 個月內新進勞工體檢報告（一般體格檢查）','套裝、包頭或馬尾、絲襪（膚色或黑色）','背熟：公司英文全名、九大服務、願景與使命','預留 T1 轉搭機場免費巡迴巴士的時間'];

// 作答紀錄用題目的順序對應，所以新題目加在最後面，不要刪除或調換
export const MCQ=[
{q:'Please ____ your passport and boarding pass at the gate.',o:['show','showing','shown','shows'],a:0,e:'祈使句用原形動詞。'},
{q:'Flight CI 100 has been ____ due to heavy fog.',o:['delay','delayed','delaying','delays'],a:1,e:'has been + 過去分詞（被動）。'},
{q:'Liquids in containers larger than 100 ml are not ____ in carry-on baggage.',o:['allow','allowed','allowing','allows'],a:1,e:'be allowed 被允許。'},
{q:'Your free baggage ____ is 23 kilograms.',o:['allowance','allowed','allow','allows'],a:0,e:'baggage allowance 免費行李額度。'},
{q:'Passengers ____ to Tokyo, please proceed to Gate A3.',o:['travel','traveling','traveled','travels'],a:1,e:'現在分詞修飾 passengers（= who are traveling）。'},
{q:'The aircraft will be ____ back from the gate by a tug.',o:['pushed','pulling','pushes','push'],a:0,e:'pushback 推機；will be + 過去分詞。'},
{q:'We apologize ____ the inconvenience.',o:['to','for','at','with'],a:1,e:'apologize for + 事情。'},
{q:'Power banks must be carried in your ____ baggage.',o:['checked','carry-on','excess','cargo'],a:1,e:'行動電源只能隨身攜帶，不可托運。'},
{q:'The ____ is the area where aircraft are parked, loaded and refueled.',o:['runway','apron','taxiway','terminal'],a:1,e:'apron 停機坪。'},
{q:'Your flight to Osaka is now ____ at Gate B5.',o:['board','boarded','boarding','boards'],a:2,e:'is now boarding 正在登機。'},
{q:'Passengers must check in at least two hours ____ departure.',o:['before','until','during','since'],a:0,e:'before departure 起飛前。'},
{q:'All passengers are requested to ____ their seat belts.',o:['tie','lock','close','fasten'],a:3,e:'fasten your seat belt 繫好安全帶。'},
{q:'Would you like a window seat or an ____ seat?',o:['edge','outside','aisle','corner'],a:2,e:'aisle seat 走道座位。'},
{q:'Passengers with small children may board ____.',o:['at first','firstly','front','first'],a:3,e:'board first 優先登機；at first 是「起初」的意思。'},
{q:'The flight has been ____ because of the typhoon, so we will rebook you for tomorrow.',o:['boarded','landed','canceled','arrived'],a:2,e:'be canceled 被取消。'},
{q:'Please have your boarding pass ____ for inspection.',o:['readily','ready','reading','readiness'],a:1,e:'have + 物 + 形容詞：把登機證準備好。'},
{q:'Passengers ____ connecting flights should go to the transfer counter.',o:['to','by','with','at'],a:2,e:'with connecting flights 有轉機航班的。'},
{q:'Your baggage is five kilograms ____.',o:['overweight','excessive','heavily','weighted'],a:0,e:'overweight 超重（形容詞）。'},
{q:'This is the final ____ for passengers on flight CI 156.',o:['shout','voice','message','call'],a:3,e:'final call 最後登機廣播。'},
{q:'If you ____ your boarding pass, please contact our ground staff.',o:['will lose','lose','losing','to lose'],a:1,e:'if 條件句用現在式表示未來。'},
{q:'Please ____ in this form with your name and address.',o:['write','sign','fill','put'],a:2,e:'fill in 填寫表格。'},
{q:'Dangerous goods, such as fireworks, are strictly ____ on board.',o:['prohibited','permitted','provided','prepared'],a:0,e:'strictly prohibited 嚴格禁止。'},
{q:'The flight from Tokyo is expected to ____ at 3:45 p.m.',o:['arrival','arriving','arrived','arrive'],a:3,e:'be expected to + 原形動詞。'},
{q:'Please keep your passport ____ you at all times.',o:['for','to','of','with'],a:3,e:'keep ... with you 隨身攜帶。'},
{q:'The flight ____ from Taipei two hours ago.',o:['departs','will depart','departed','has departed'],a:2,e:'two hours ago 搭配過去式。'},
{q:'The workers ____ baggage into the aircraft right now.',o:['loaded','are loading','loads','load'],a:1,e:'right now 用現在進行式。'},
{q:'She ____ at the airport since 2020.',o:['has worked','worked','is working','works'],a:0,e:'since + 過去時間點，用現在完成式。'},
{q:'By the time we arrived at the gate, the plane ____.',o:['takes off','has taken off','will take off','had taken off'],a:3,e:'比過去更早發生的事，用過去完成式。'},
{q:'The new gate number will ____ announced shortly.',o:['be','being','been','is'],a:0,e:'will be + 過去分詞（未來被動）。'},
{q:'All carry-on bags must be ____ before boarding.',o:['screening','screens','screen','screened'],a:3,e:'must be + 過去分詞；screen 安全檢查。'},
{q:'The damaged suitcase is ____ repaired now.',o:['be','being','been','to'],a:1,e:'is being + 過去分詞：正在被修理。'},
{q:'If the weather ____ better tomorrow, the flight will leave on time.',o:['being','were','is','will be'],a:2,e:'if 條件句用現在式表示未來。'},
{q:'If I ____ you, I would arrive at the airport earlier.',o:['be','were','am','been'],a:1,e:'與現在事實相反的假設，be 動詞用 were。'},
{q:'This suitcase is ____ than that one.',o:['heaviest','heavy','heavier','heavily'],a:2,e:'than 前面用比較級。'},
{q:'It was the ____ flight I have ever taken.',o:['length','longer','longest','long'],a:2,e:'the + 最高級 + 我經歷過的。'},
{q:'Passengers ____ have a valid visa cannot board the flight.',o:['which do not','whose do not','who do not','do not'],a:2,e:'修飾「人」的關係代名詞用 who。'},
{q:'This is the counter ____ you can report lost baggage.',o:['where','who','what','which'],a:0,e:'修飾地點的關係副詞用 where。'},
{q:'Please wait here ____ your name is called.',o:['despite','during','by','until'],a:3,e:'until + 子句：直到……為止。'},
{q:'____ the heavy rain, the flight landed safely.',o:['However','Because','Despite','Although'],a:2,e:'despite + 名詞；although 後面要接子句。'},
{q:'The flight was delayed ____ a mechanical problem.',o:['because of','although','because','so'],a:0,e:'because of + 名詞；because + 子句。'},
{q:'The passenger was upset, ____ the agent stayed calm and polite.',o:['or','unless','nor','but'],a:3,e:'前後語意相反用 but。'},
{q:'You cannot board the plane ____ you have a boarding pass.',o:['unless','if','because','so'],a:0,e:'unless 除非。'},
{q:'Would you mind ____ your bag on the scale?',o:['to put','puts','put','putting'],a:3,e:'mind + V-ing。'},
{q:'Don\'t forget ____ your passport before you leave home.',o:['check','to check','checked','checking'],a:1,e:'forget to + 動詞：忘記去做某事。'},
{q:'We look forward to ____ you on board again.',o:['see','saw','seen','seeing'],a:3,e:'look forward to + V-ing。'},
{q:'The agent helped the passenger ____ a new flight.',o:['finding','finds','find','found'],a:2,e:'help + 人 +（to）原形動詞。'},
{q:'Passengers are not allowed ____ on the aircraft.',o:['smoke','smoked','smoking','to smoke'],a:3,e:'be allowed to + 原形動詞。'},
{q:'Please make sure that your seat belt ____ fastened.',o:['is','are','being','were'],a:0,e:'seat belt 是單數，用 is。'},
{q:'There ____ a lot of passengers at the counter this morning.',o:['was','is','were','has'],a:2,e:'passengers 是複數，過去的事用 were。'},
{q:'____ luggage would you like to check in?',o:['How long','How many','How much','How often'],a:2,e:'luggage 不可數，用 how much。'},
{q:'Could you tell me where ____?',o:['the baggage claim be','is the baggage claim','the baggage claim is','does the baggage claim'],a:2,e:'間接問句用「主詞 + 動詞」的順序。'},
{q:'He is used to ____ at night.',o:['worked','works','working','work'],a:2,e:'be used to + V-ing：習慣做某事。'},
{q:'I don\'t mind working shifts, and ____ does my colleague.',o:['either','too','so','neither'],a:3,e:'否定句的「也不」用 neither + 助動詞 + 主詞。'},
{q:'The flight to Seoul departs ____ 9:30 a.m.',o:['in','at','to','on'],a:1,e:'時刻前面用 at。'},
{q:'Your flight is scheduled ____ Friday morning.',o:['in','at','to','for'],a:3,e:'be scheduled for + 時間：排定在。'},
{q:'Please go ____ immigration and then proceed to your gate.',o:['along','through','above','over'],a:1,e:'go through immigration 通過證照查驗。'},
{q:'The oversized baggage counter is next ____ the information desk.',o:['to','of','by','from'],a:0,e:'next to 在……旁邊。'},
{q:'Passengers ____ need of assistance should contact our staff.',o:['at','on','with','in'],a:3,e:'in need of 需要。'},
{q:'Thank you ____ flying with us today.',o:['with','to','for','of'],a:2,e:'thank you for + V-ing。'},
{q:'This flight is operated ____ Peach Aviation.',o:['from','with','by','of'],a:2,e:'被動語態的執行者用 by。'},
{q:'Please arrive at the gate ____ time; the plane will not wait.',o:['at','by','on','for'],a:2,e:'on time 準時。'},
{q:'Your bags will be checked ____ to your final destination, so you don\'t need to collect them here.',o:['off','through','away','out'],a:1,e:'check through 行李直掛到目的地。'},
{q:'The plane is about to ____ off.',o:['take','turn','put','get'],a:0,e:'take off 起飛。'},
{q:'The ____ is the long strip where aircraft take off and land.',o:['gate','runway','terminal','apron'],a:1,e:'runway 跑道；apron 停機坪。'},
{q:'A ____ carries passengers by road between the terminal and the aircraft.',o:['jet bridge','shuttle bus','tow bar','forklift'],a:1,e:'shuttle bus 接駁車。'},
{q:'Passengers pick up their checked bags at the ____.',o:['duty-free shop','boarding gate','check-in counter','baggage claim'],a:3,e:'baggage claim 行李提領處。'},
{q:'A passenger who changes planes at an airport is a ____ passenger.',o:['transfer','first-class','no-show','standby'],a:0,e:'transfer passenger 轉機旅客。'},
{q:'If your checked bag is too heavy, you have to pay an ____ baggage fee.',o:['express','except','expert','excess'],a:3,e:'excess baggage fee 超重行李費。'},
{q:'A passenger without a confirmed seat is put on the ____ list.',o:['packing','shopping','standby','price'],a:2,e:'standby list 候補名單。'},
{q:'Passengers with items to declare must fill in a customs ____.',o:['declaration','invitation','reservation','destination'],a:0,e:'customs declaration 海關申報單。'},
{q:'ETA stands for ____ time of arrival.',o:['exact','extended','early','estimated'],a:3,e:'ETA = estimated time of arrival 預計抵達時間。'},
{q:'ETD stands for estimated time of ____.',o:['departure','delay','delivery','duty'],a:0,e:'ETD = estimated time of departure 預計起飛時間。'},
{q:'Parents may use their folding ____ for the baby until they reach the gate.',o:['stroller','ladder','scale','trolley'],a:0,e:'stroller 嬰兒車；trolley 行李推車。'},
{q:'A passenger who cannot walk long distances may request a ____.',o:['window seat','blanket','boarding pass','wheelchair'],a:3,e:'wheelchair 輪椅。'},
{q:'Flights between cities in the same country are ____ flights.',o:['overseas','domestic','foreign','international'],a:1,e:'domestic 國內的。'},
{q:'The ____ is the person in command of the aircraft.',o:['purser','dispatcher','loader','captain'],a:3,e:'captain 機長；purser 座艙長。'},
{q:'Fresh flowers and seafood are examples of ____ cargo.',o:['dangerous','magnetic','oversized','perishable'],a:3,e:'perishable 易腐的。'},
{q:'Boxes with glass inside should be marked with a "____" sticker.',o:['flammable','heavy','fragile','frozen'],a:2,e:'fragile 易碎。'},
{q:'Moving an aircraft backward from the gate with a tug is called ____.',o:['layover','check-in','pushback','touchdown'],a:2,e:'pushback 推機。'},
{q:'The time a passenger spends between two connecting flights is a ____.',o:['takeoff','carry-on','checkout','layover'],a:3,e:'layover 轉機停留時間。'},
{q:'When a flight is ____, more tickets have been sold than there are seats.',o:['overtime','overbooked','overhead','overweight'],a:1,e:'overbooked 超賣。'},
{q:'Please place small bags in the ____ compartment above your seat.',o:['overseas','overtime','overdue','overhead'],a:3,e:'overhead compartment 頭頂置物櫃。'},
{q:'If your baggage is damaged, please fill out a ____ at our counter.',o:['claim form','meal voucher','boarding pass','landing card'],a:0,e:'claim form 申訴（理賠）表。'},
{q:'Because of the long delay, each passenger received a meal ____.',o:['voucher','recipe','menu','receipt'],a:0,e:'meal voucher 餐券。'},
{q:'A ____ flight goes from one city to another without stopping.',o:['transit','nonstop','return','connecting'],a:1,e:'nonstop 直飛、中途不停。'},
{q:'The name on your ticket must match the name on your ____.',o:['passport','meal','seat','suitcase'],a:0,e:'機票姓名必須和護照相同。'},
{q:'Passenger: "I can\'t find my gate." Agent: "____"',o:['I\'m full, thank you.','You are welcome.','Let me check that for you.','That\'s too expensive.'],a:2,e:'Let me check that for you. 我幫您查一下。'},
{q:'Passenger: "Thank you for your help." Agent: "____"',o:['It doesn\'t work.','My pleasure.','I\'m afraid not.','Yes, please.'],a:1,e:'My pleasure. 這是我的榮幸、不客氣。'},
{q:'Which is the most polite way to ask for a passport?',o:['Show it to me now.','You need a passport.','Give me your passport.','May I see your passport, please?'],a:3,e:'May I ...? 是最有禮貌的請求。'},
{q:'____ you like a window seat or an aisle seat?',o:['Have','Is','Are','Would'],a:3,e:'would you like ...? 您想要……嗎？'},
{q:'I\'m sorry, ____ the flight is fully booked.',o:['but','or','so','nor'],a:0,e:'I\'m sorry, but ... 婉轉說明壞消息。'},
{q:'We apologize for any ____ caused by the delay.',o:['inconvenience','convenience','inconvenient','convenient'],a:0,e:'any 後面用名詞；inconvenience 不便。'},
{q:'Passenger: "My bag didn\'t arrive." Agent: "____"',o:['Congratulations!','Please fasten your seat belt.','I\'m sorry to hear that. May I see your claim tag?','Have a nice flight.'],a:2,e:'先表達關心，再請旅客出示行李收據。'},
{q:'____ your attention, please. Flight CI 100 is now ready for boarding.',o:['May I have','I had','You have','Do I have'],a:0,e:'May I have your attention, please. 請注意，廣播開頭用語。'},
{q:'Please remain ____ until the seat belt sign is turned off.',o:['seat','seated','to seat','seats'],a:1,e:'remain seated 留在座位上。'},
{q:'Workers must wear ear ____ near running engines.',o:['protected','protection','protective','protect'],a:1,e:'這裡要用名詞；ear protection 聽力防護。'},
{q:'Smoking is strictly forbidden ____ the apron.',o:['on','with','to','of'],a:0,e:'on the apron 在停機坪上。'},
{q:'The marshaller uses hand ____ to guide the aircraft to its parking position.',o:['tickets','signals','luggage','rules'],a:1,e:'hand signals 手勢信號；marshaller 引導員。'},
{q:'A single loose screw on the ground can ____ serious damage to an engine.',o:['happen','take','cause','make'],a:2,e:'cause damage to 對……造成損壞。'},
{q:'In ground handling, safety always comes ____.',o:['early','first','one','before'],a:1,e:'Safety comes first. 安全第一。'}
];
export const PARA=[
{en:'Ground handling covers all the services an aircraft needs between landing and take-off, such as passenger check-in, baggage loading, cabin cleaning and refueling. Every task must be completed safely and on time, because a single delay can affect the following flights.',zh:'地勤服務涵蓋航機從降落到起飛之間所需的各項服務，例如旅客報到、行李裝載、客艙清潔與加油。每一項作業都必須安全且準時完成，因為一次延誤就可能影響後續的航班。'},
{en:'If your flight is delayed, please stay near the boarding gate and listen carefully to the announcements. Our ground staff will keep you updated with the latest information and help you rebook your flight if necessary.',zh:'若您的班機延誤，請在登機門附近等候並仔細聆聽廣播。我們的地勤人員會隨時提供最新資訊，必要時協助您改訂班機。'},
{en:'Please do not leave your baggage unattended at any time. Unattended items may be removed by airport security. If you see a suspicious bag, please report it to our staff or the airport police immediately.',zh:'請隨時看管好您的行李。無人看管的物品可能會被機場保全人員移走。若您看到可疑的行李，請立即通報我們的工作人員或機場警察。'},
{en:'Check-in counters open three hours before departure and close one hour before departure. Passengers who arrive late may not be accepted on the flight. We recommend that you check in online to save time at the airport.',zh:'報到櫃台於起飛前三小時開放，並於起飛前一小時關閉。遲到的旅客可能無法搭乘該班機。建議您先辦理網路報到，以節省在機場的時間。'},
{en:'Safety is the first priority on the apron. All staff must wear high-visibility vests and hearing protection, and vehicles must follow the speed limit. Loose objects on the ground should be picked up at once because they can damage aircraft engines.',zh:'安全是停機坪的首要原則。所有人員都必須穿著反光背心並配戴聽力防護具，車輛也必須遵守速限。地面上的散落物應立即撿起，因為它們可能會損壞航機引擎。'},
{en:'Passengers who need a wheelchair or other special assistance should inform the airline at least 48 hours before departure. On the day of travel, our staff will meet you at the check-in counter and escort you to the boarding gate.',zh:'需要輪椅或其他特別協助的旅客，應於起飛前至少 48 小時通知航空公司。出發當天，我們的人員會在報到櫃台與您會合，並陪同您前往登機門。'}
];

/* 官網最新消息快照（2026/12/15 擷取），連不上時使用 */
export const SNAP=[['2026-08-27','桃園航勤禮讚中元 祈願作業平安 航班順遂','news12'],['2026-08-27','桃園航勤響應淨零轉型 首批8台電動行李滾帶車到位','news3'],['2026-08-19','桃園航勤展現專業量能 順利完成特殊大型裝備卸載作業','news11'],['2026-07-10','防颱整備不鬆懈 空橋固定作業完成','news19'],['2026-06-30','桃園航勤榮獲樂桃航空頒發「Target Achievement Award – FY25」肯定','news10'],['2026-05-20','桃園航勤攜手桃園機場 締造全球最佳行李運送服務殊榮','news8'],['2026-05-05','桃園航勤公司 115 年模範勞工表揚大會','news9'],['2026-03-23','與全世界一起關燈一小時','news7'],['2026-03-03','桃園航勤春節期間持續堅守崗位 確保航班運行安全順暢','news18'],['2026-02-18','在團圓的時刻，桃勤為春運堅守崗位','news4'],['2026-02-13','【迎春啟航】桃園航勤全新旅客接駁車亮相 喜迎馬年春運','news1'],['2026-02-02','易斯達航空全代理作業正式啟動','news17'],['2025-12-24','桃園航勤展現活力新氣象 聖誕地勤活動為旅程增添驚喜','news16'],['2025-12-01','桃園航勤全面升級制服與車輛塗裝 邁向永續新里程','news15'],['2025-11-13','桃園航勤熱血挺公益 颱風前夕捐血不間斷','news2'],['2025-09-25','桃園航勤新制服登場！ 專業 × 活力 × 制服新裝全面升級 穿上我們的驕傲，走進嶄新的每一天！','news6'],['2025-06-09','桃園航勤攜手航警局 推動反詐騙政令宣導','news5'],['2025-03-25','有關濟州航空 7C-6151 班機輪擋作業期間滑行事件之說明','news13']].map(([d,t,id])=>({d,t,id}));

