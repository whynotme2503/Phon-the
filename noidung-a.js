/* ===== Band A · Sách 1 và 2: chủ đề, ngữ pháp, từ trọng tâm (xem quy ước ở noidung.js) ===== */

/* ---------- SÁCH 1 ---------- */
CD('b1-1','Chào hỏi, hỏi họ tên và quốc tịch');
NP('b1-1',{t:'Câu phán đoán với 是: A 是 B',f:'Chủ ngữ + 是 + danh từ　·　phủ định: 不是　·　hỏi: …是…嗎？',
 e:'是 nối hai danh từ để nói "A là B": giới thiệu thân phận, quốc tịch, nghề nghiệp. Trong câu tiếng Hoa, 是 chỉ dùng trước **danh từ**; trước tính từ thì không dùng 是 (xem bài 4).\nPhủ định đặt 不 ngay trước 是. Muốn hỏi có/không thì thêm 嗎 ở cuối câu, trật tự từ giữ nguyên như câu kể.',
 x:[['我是美國人。','Tôi là người Mỹ.','美國人 là danh từ chỉ quốc tịch: 國名 + 人. Tương tự 臺灣人, 日本人.'],
  ['他不是老師，他是學生。','Anh ấy không phải giáo viên, anh ấy là học sinh.','不 đứng sát trước 是, không đứng sau.'],
  ['請問，您是王先生嗎？','Xin hỏi, ông là ông Vương phải không?','Câu hỏi 嗎 giữ nguyên trật tự câu kể; 請問 mở đầu cho lịch sự.']],
 m:[['他是不臺灣人。','他不是臺灣人。','Từ phủ định phải đứng trước 是.'],['我是很忙。','我很忙。','忙 là tính từ, không cần 是 (xem bài 4: câu vị ngữ tính từ).']],
 c:'Tiếng Việt "là" cũng có lúc dùng trước tính từ để nhấn mạnh ("nó là đẹp lắm"), tiếng Hoa thì không. Nhớ: 是 + danh từ; 很 + tính từ.'});
NP('b1-1',{t:'Hỏi và nói họ tên: 姓, 叫, 貴姓',f:'您貴姓？— 我姓 + họ　·　你叫什麼名字？— 我叫 + họ tên (hoặc tên)',
 e:'姓 chỉ đi với **họ** (王, 李, 林…). 叫 đi với **tên gọi đầy đủ** hoặc tên riêng.\n您貴姓 là câu hỏi họ lịch sự, dùng với người lớn tuổi, người mới gặp. Khi trả lời, không lặp lại 貴: chỉ nói 我姓王, vì 貴 là chữ tôn xưng dành cho người khác.',
 x:[['您貴姓？——我姓李，叫李美美。','Ông/bà họ gì ạ? — Tôi họ Lý, tên là Lý Mỹ Mỹ.','Trả lời họ bằng 姓, rồi nói tên đầy đủ bằng 叫.'],
  ['他叫什麼名字？','Anh ấy tên là gì?','什麼 đứng đúng vị trí của thông tin cần hỏi: 他叫 [王明文] → 他叫 [什麼名字]?'],
  ['我姓林，你可以叫我小林。','Tôi họ Lâm, bạn có thể gọi tôi là Tiểu Lâm.','叫 còn có nghĩa "gọi (ai đó là…)".']],
 m:[['我貴姓王。','我姓王。','貴姓 chỉ dùng khi hỏi người khác.'],['我姓王明文。','我叫王明文。／我姓王。','姓 chỉ đi với họ, không đi với họ tên đầy đủ.']],
 c:'Câu hỏi trong tiếng Hoa không đảo trật tự: muốn hỏi phần nào thì thay phần đó bằng từ để hỏi (什麼, 哪, 誰…) và giữ nguyên vị trí.'});
NP('b1-1',{t:'Câu hỏi tỉnh lược với 呢: "Còn … thì sao?"',f:'Danh từ / đại từ + 呢？',
 e:'Sau khi đã nói về mình, hỏi ngược lại người kia mà không cần lặp lại cả câu: 我是臺灣人，你呢？ Nghĩa của câu hỏi được hiểu theo câu đứng trước.',
 x:[['我叫明文，你呢？','Tôi tên Minh Văn, còn bạn?','= 你叫什麼名字？'],['我是學生。你呢？你也是學生嗎？','Tôi là sinh viên. Còn bạn? Bạn cũng là sinh viên à?','呢 hỏi mở; câu 嗎 sau đó hỏi có/không.']],
 m:[['你是哪國人呢嗎？','你是哪國人？／你是哪國人呢？','Câu đã có từ để hỏi (哪) thì không thêm 嗎; 呢 ở cuối câu loại này chỉ làm giọng mềm hơn.']],
 c:'嗎 hỏi có/không. 呢 hỏi "còn … thì sao" hoặc làm mềm câu đã có từ để hỏi. Không dùng 嗎 cùng 什麼/哪/誰.'});
TV('請問',{p:'cụm động từ (lời mở đầu)',m:'xin hỏi, cho hỏi',u:'Đặt ở đầu câu hỏi để lịch sự, nhất là khi hỏi người lạ, nhân viên, người lớn tuổi. Ở Đài Loan dùng rất thường xuyên, cả trong cửa hàng và trên điện thoại.\nSau 請問 là một câu hỏi hoàn chỉnh.',c:'請問一下|請問您貴姓|請問…在哪裡',x:[['請問，捷運站在哪裡？','Cho hỏi, ga tàu điện ngầm ở đâu?'],['請問您是哪位？','Xin hỏi ai đang gọi ạ? (trên điện thoại)']],d:'請問 là để hỏi; 請 + động từ là để mời/yêu cầu: 請進 (mời vào), 請坐 (mời ngồi).',k:'請 "xin, mời" + 問 "hỏi" → "xin được hỏi".'});
TV('姓',{p:'động từ; danh từ',m:'họ là…; họ (danh từ)',u:'Làm động từ: 我姓王 (tôi họ Vương), phủ định 不姓. Làm danh từ: 他的姓很特別 (họ của anh ấy rất lạ).',c:'貴姓|姓名|姓什麼',x:[['他不姓林，他姓陳。','Anh ấy không họ Lâm, anh ấy họ Trần.']],d:'姓 + họ; 叫 + tên. Xem mục phân biệt.',k:'Chữ 姓 = 女 + 生: thời xa xưa họ được tính theo dòng mẹ.'});
TV('的',{p:'trợ từ kết cấu',m:'của (sở hữu); nối định ngữ với danh từ',u:'Danh từ/đại từ + 的 + danh từ: 我的書. Với người thân, tổ chức gần gũi thường bỏ 的: 我媽媽, 我們學校, 你哥哥.\nTính từ/cụm từ + 的 + danh từ: 很有名的大學.',c:'我的|他的朋友|有名的…',x:[['這是我的手機，不是你的。','Đây là điện thoại của tôi, không phải của bạn.'],['她是我姐姐的同學。','Cô ấy là bạn học của chị tôi.']],d:'Tiếng Việt đặt "của tôi" sau danh từ; tiếng Hoa đặt 我的 trước danh từ.',k:'Định ngữ luôn đứng trước: [ai/thế nào] 的 [cái gì].'});
TV('姊姊',{p:'danh từ',m:'chị gái',u:'Ở Đài Loan cách viết chuẩn là 姊姊 (đọc jiějie), sách và đề TOCFL đều dùng 姊; 姐姐 cũng gặp trong đời thường. 小姐 (cô, quý cô) thì luôn viết 姐.',c:'我姊姊|大姊|姊妹',x:[['我姊姊在銀行工作。','Chị gái tôi làm ở ngân hàng.']],d:'姊妹 = chị em gái; 兄弟姊妹 = anh chị em.',k:'Nhận diện: 姊 có bộ 女 + 市 → gặp trong đề Phồn thể Đài Loan.'});
PB('b1-1',{t:'姓 và 叫',e:'**姓** chỉ nói họ: 我姓王. **叫** nói tên gọi (tên riêng hoặc họ tên đầy đủ): 我叫王明文 / 我叫明文.\nHỏi họ lịch sự: 您貴姓？ Hỏi tên: 你叫什麼名字？ Hỏi họ thân mật: 你姓什麼？',x:[['我姓王，叫王明文。','Tôi họ Vương, tên Vương Minh Văn.'],['大家都叫他小王。','Mọi người đều gọi anh ấy là Tiểu Vương.']]});

CD('b1-2','Gia đình, anh chị em');
NP('b1-2',{t:'有 và phủ định 沒有',f:'Chủ ngữ + 有 + danh từ　·　phủ định: 沒有 (không dùng 不有)　·　hỏi: 有…嗎？／有沒有…？',
 e:'有 diễn tả sở hữu ("có"). Phủ định của 有 **luôn là 沒有**, không bao giờ là 不有.\nCâu hỏi có hai dạng: thêm 嗎 (你有哥哥嗎？) hoặc dạng chính phản 有沒有 (你有沒有哥哥？). Trả lời ngắn: 有 / 沒有.',
 x:[['我有兩個弟弟，沒有妹妹。','Tôi có hai em trai, không có em gái.','有 và 沒有 dùng song song trong một câu.'],
  ['你有沒有兄弟姊妹？——沒有，我只有一個姊姊。','Bạn có anh chị em không? — Không, tôi chỉ có một chị gái.','有沒有 + danh từ = câu hỏi có/không, không thêm 嗎.'],
  ['她沒有手機。','Cô ấy không có điện thoại.','沒有 + danh từ.']],
 m:[['我不有哥哥。','我沒有哥哥。','有 chỉ phủ định bằng 沒.'],['你有沒有哥哥嗎？','你有沒有哥哥？','Dạng chính phản đã là câu hỏi, không thêm 嗎.']],
 c:'不 phủ định động từ/tính từ nói chung (不是, 不忙, 不喜歡). 沒 phủ định 有 và phủ định việc đã xảy ra (sẽ học ở bài sau).'});
NP('b1-2',{t:'Số đếm + lượng từ: 兩 và 二, lượng từ 個',f:'Số + lượng từ + danh từ: 兩個弟弟, 三個人',
 e:'Giữa số và danh từ phải có **lượng từ**. 個 là lượng từ chung nhất cho người và nhiều vật.\nSố 2 trước lượng từ đọc là **兩**: 兩個, 兩本書. 二 dùng khi đếm, khi nói số thứ tự, số điện thoại, ngày tháng, hoặc trong số nhiều chữ số: 第二, 二月, 十二個.',
 x:[['我家有五個人。','Nhà tôi có năm người.','Số 五 + 個 + 人.'],['他有兩個哥哥。','Anh ấy có hai anh trai.','2 + lượng từ → 兩.'],['我們班有十二個學生。','Lớp chúng tôi có mười hai học sinh.','Trong số ghép (12, 22…) vẫn đọc 二.']],
 m:[['我有二個妹妹。','我有兩個妹妹。','2 đứng ngay trước lượng từ dùng 兩.'],['我有兩弟弟。','我有兩個弟弟。','Thiếu lượng từ.']],
 c:'几/幾 dùng hỏi số lượng nhỏ (thường dưới 10): 你有幾個哥哥？ Hỏi số lớn dùng 多少 (bài 10).'});
NP('b1-2',{t:'Trạng từ 也 và 只 đứng trước động từ',f:'Chủ ngữ + 也 / 只 + động từ',
 e:'也 "cũng", 只 "chỉ" là trạng từ, luôn đứng **sau chủ ngữ, trước động từ**. Không đặt 也 ở cuối câu như tiếng Việt ("tôi có em gái nữa").\n只有 thường dùng như một khối "chỉ có".',
 x:[['他有妹妹，我也有妹妹。','Anh ấy có em gái, tôi cũng có em gái.','也 đứng sau chủ ngữ 我.'],['我只有一個哥哥。','Tôi chỉ có một anh trai.','只 trước 有.'],['我們也都是學生。','Chúng tôi cũng đều là học sinh.','Khi có cả 也 và 都: 也 đứng trước 都.']],
 m:[['也我有姊姊。','我也有姊姊。','也 không đứng trước chủ ngữ.'],['我有一個哥哥也。','我也有一個哥哥。','也 không đứng cuối câu.']],
 c:'Tiếng Việt "cũng" có vị trí giống tiếng Hoa (tôi cũng có…), nên ít sai; lỗi hay gặp là đặt 也 cuối câu do ảnh hưởng tiếng Anh "too".'});
TV('兩',{p:'số từ',m:'hai (dùng trước lượng từ)',u:'Dùng trước lượng từ hoặc một số danh từ đơn vị: 兩個, 兩本, 兩點 (hai giờ), 兩年. Số 2 đứng một mình khi đếm (一、二、三) và trong số thứ tự dùng 二.',c:'兩個人|兩點|兩天|兩千',x:[['現在兩點半。','Bây giờ là hai giờ rưỡi.'],['這兩天天氣很好。','Hai hôm nay trời rất đẹp.']],d:'兩 vs 二: xem ngữ pháp bài này. 200 có thể nói 兩百 hoặc 二百, nhưng 2000 thường nói 兩千.',k:'"Hai cái" → 兩個: cứ có lượng từ phía sau là 兩.'});
TV('個',{p:'lượng từ',m:'cái, con, người (lượng từ chung)',u:'Lượng từ phổ biến nhất, dùng cho người và nhiều vật không có lượng từ riêng. Khi chưa chắc lượng từ nào, 個 thường chấp nhận được trong khẩu ngữ, nhưng đề thi sẽ kiểm tra lượng từ riêng (本, 張, 件, 杯…).',c:'一個人|這個|那個|幾個',x:[['這個問題很難。','Câu hỏi này rất khó.']],d:'Với 人 lịch sự hơn dùng 位: 三位老師 (ba thầy cô).',k:'個 gặp trước hầu hết danh từ chỉ người: 一個朋友, 兩個學生.'});
TV('只',{p:'phó từ',m:'chỉ',u:'Đứng trước động từ để giới hạn phạm vi: 只有, 只會, 只喝. Hay đi với 有: 我只有一百塊.',c:'只有|只要 (bài 10)|只是 (sách 4)',x:[['我只會說一點中文。','Tôi chỉ biết nói một chút tiếng Hoa.']],d:'只 đặt trước động từ, không đặt trước danh từ: *只我 → 只有我.',k:'只 = "chỉ"; âm zhǐ gần với "chỉ" Hán Việt.'});

CD('b1-3','Nghề nghiệp, nơi làm việc, học hành');
NP('b1-3',{t:'在 + nơi chốn: "ở" và "tại (làm gì)"',f:'① Chủ ngữ + 在 + nơi chốn　·　② Chủ ngữ + 在 + nơi chốn + động từ',
 e:'① 在 là động từ "ở": 我姊姊在臺北 (chị tôi ở Đài Bắc).\n② 在 là giới từ, nơi chốn đặt **trước động từ** để nói hành động diễn ra ở đâu: 她在銀行工作. Đây là chỗ khác hẳn tiếng Việt ("làm việc ở ngân hàng" — nơi chốn đứng sau).',
 x:[['她在銀行工作。','Cô ấy làm việc ở ngân hàng.','Trật tự: ai + 在 + ở đâu + làm gì.'],['你哥哥在哪裡念書？','Anh bạn học ở đâu?','Hỏi nơi chốn: thay nơi chốn bằng 哪裡, giữ nguyên vị trí.'],['我爸爸不在家。','Bố tôi không có ở nhà.','在 làm động từ; phủ định 不在.']],
 m:[['她工作在銀行。','她在銀行工作。','Cụm 在 + nơi chốn đứng trước động từ.'],['我念書在臺灣大學。','我在臺灣大學念書。','Như trên.']],
 c:'Một số động từ như 住 (bài 5) thì nơi chốn có thể đứng sau: 住在臺北. Còn với 工作, 念書, 吃飯… luôn là 在 + nơi + động từ.'});
NP('b1-3',{t:'都: "đều", tổng kết những gì đứng trước',f:'Chủ ngữ số nhiều + 都 + động từ/tính từ',
 e:'都 tổng kết các người/vật **đứng trước nó**: 他們都是學生 = tất cả bọn họ là học sinh. 都 phải đứng sau chủ ngữ, trước động từ.\nVị trí của 不 làm đổi nghĩa: 都不 = tất cả đều không; 不都 = không phải tất cả.',
 x:[['我爸爸、媽媽都在銀行工作。','Cả bố và mẹ tôi đều làm ở ngân hàng.','都 gom 爸爸、媽媽.'],['他們都不是老師。','Họ đều không phải giáo viên (không ai là giáo viên).','都不: phủ định toàn bộ.'],['他們不都是老師。','Họ không phải ai cũng là giáo viên.','不都: phủ định một phần.']],
 m:[['都他們是學生。','他們都是學生。','都 không đứng trước chủ ngữ.'],['我都有哥哥和姊姊。','我有哥哥，也有姊姊。','都 tổng kết chủ ngữ phía trước, không tổng kết tân ngữ phía sau.']],
 c:'也 "cũng" so sánh với người/việc khác; 都 "đều" tổng kết nhiều người/vật. Đi cùng nhau: 我們也都…'});
NP('b1-3',{t:'了 cuối câu: một sự thay đổi đã xảy ra',f:'Câu + 了',
 e:'了 ở cuối câu cho biết tình huống **đã khác trước**: 她大學畢業了 (trước là sinh viên, giờ đã tốt nghiệp). Người nghe hiểu là có một sự thay đổi trạng thái.',
 x:[['我姊姊結婚了。','Chị tôi lấy chồng rồi.','Trạng thái mới: đã kết hôn.'],['他兒子小學畢業了。','Con trai anh ấy tốt nghiệp tiểu học rồi.',''],['我現在不在銀行工作了。','Bây giờ tôi không làm ở ngân hàng nữa.','不…了 = "không … nữa".']],
 m:[['他昨天是學生了。','他以前是學生。','了 không gắn với 是 để kể trạng thái quá khứ bình thường.']],
 c:'了 cuối câu (thay đổi) khác với 了 sau động từ (hoàn thành hành động, học ở sách 2). Ở cấp này chỉ cần nhớ: 了 cuối câu ≈ "rồi", "nữa (với 不)".'});
TV('畢業',{p:'động từ (ly hợp)',m:'tốt nghiệp',u:'Không mang tân ngữ trực tiếp. Nói "tốt nghiệp đại học": 大學畢業 hoặc 從大學畢業, không nói 畢業大學.\nVì là từ ly hợp (畢+業), có thể chen vào giữa: 畢了業以後 (sau khi tốt nghiệp).',c:'大學畢業|畢業以後|剛畢業|畢業典禮',x:[['她去年大學畢業。','Cô ấy tốt nghiệp đại học năm ngoái.'],['畢業以後你想做什麼？','Tốt nghiệp xong bạn muốn làm gì?']],d:'Hán Việt "tất nghiệp" = hoàn tất việc học, cùng nghĩa với "tốt nghiệp".',k:'畢 = xong, hết; 業 = việc học → học xong.'});
TV('念書',{p:'động từ (ly hợp)',m:'đi học, học (ở trường); đọc sách để học',u:'Ở Đài Loan rất hay dùng 念書 (cũng viết 唸書) với nghĩa "đang đi học": 他在大學念書. Đại lục thường nói 讀書/上學.',c:'在…念書|念大學|念研究所',x:[['我弟弟還在念高中。','Em trai tôi vẫn đang học cấp ba.'],['明天考試，我要念書。','Mai thi, tôi phải học bài.']],d:'念書 nhấn vào việc đi học/học bài; 學 + môn học: 學中文 (học tiếng Hoa).',k:'念 = đọc to → ngày xưa học là đọc to sách.'});
TV('和',{p:'liên từ',m:'và, với',u:'Nối **danh từ/đại từ**: 爸爸和媽媽. Không dùng 和 để nối hai động từ hoặc hai câu (tiếng Việt và tiếng Anh thì được).\nỞ Đài Loan, 和 thường được đọc hàn trong khẩu ngữ (xem mục Từ riêng Đài Loan), trên đài và đề thi vẫn có giọng hé.',c:'A和B|和…一起',x:[['我和我朋友都是臺灣人。','Tôi và bạn tôi đều là người Đài Loan.']],d:'Nối hai vế câu dùng 也, 還, 而且…: *我喜歡唱歌和他喜歡跳舞 → 我喜歡唱歌，他喜歡跳舞.',k:'和 chỉ nối "người/vật" với "người/vật".'});
TV('哪裡',{p:'đại từ nghi vấn',m:'ở đâu, đâu',u:'Hỏi nơi chốn. Ở Đài Loan nói 哪裡, ít nói 哪兒 (giọng Bắc Kinh). 哪裡 còn là lời khiêm tốn khi được khen: 哪裡哪裡 (đâu có, đâu có).',c:'在哪裡|去哪裡|哪裡人',x:[['你家在哪裡？','Nhà bạn ở đâu?'],['你的中文說得真好！——哪裡，哪裡。','Bạn nói tiếng Hoa giỏi quá! — Đâu có ạ.']],d:'哪 + lượng từ hỏi "cái nào": 哪個, 哪國人.',k:'哪 (nǎ) có thanh 3, khác 那 (nà, kia) thanh 4.'});

CD('b1-4','Công việc của bố mẹ, tính từ miêu tả');
NP('b1-4',{t:'Câu vị ngữ tính từ: Chủ ngữ + 很 + tính từ',f:'Chủ ngữ + (很／非常／不) + tính từ　·　không dùng 是',
 e:'Tính từ làm vị ngữ trực tiếp, không cần động từ 是. Trong câu kể khẳng định, thường thêm 很: 他很忙. Ở đây 很 nhiều khi chỉ để câu tròn ý, không thật sự mang nghĩa "rất".\nNếu bỏ 很, câu thường mang ý so sánh/đối lập: 他忙，我不忙 (anh ấy thì bận, tôi thì không).',
 x:[['我爸爸工作很忙，每天都很累。','Bố tôi công việc rất bận, ngày nào cũng mệt.','Hai tính từ 忙, 累 làm vị ngữ với 很.'],['她不累。','Cô ấy không mệt.','Phủ định: 不 + tính từ, không cần 很.'],['你忙不忙？','Bạn có bận không?','Câu hỏi chính phản: tính từ + 不 + tính từ.']],
 m:[['我是很忙。','我很忙。','Không chèn 是 trước tính từ.'],['你很忙嗎不？','你忙不忙？／你很忙嗎？','Hai cách hỏi: chính phản hoặc 嗎, không trộn.']],
 c:'是 + danh từ (他是老師), 很 + tính từ (他很忙). Đây là cặp cần nhớ chắc từ đầu.'});
NP('b1-4',{t:'每 + (lượng từ) + danh từ + 都',f:'每 + 天／年 / 每 + 個 + 人 … + 都 + động từ',
 e:'每 "mỗi" thường đi kèm 都 ở phía sau để nhấn "không trừ ai/lúc nào". Một số danh từ chỉ thời gian đi thẳng với 每 không cần lượng từ: 每天, 每年, 每週. Danh từ khác cần lượng từ: 每個人, 每本書.',
 x:[['他每天都很忙。','Ngày nào anh ấy cũng bận.','每天 + 都.'],['每個學生都有書。','Học sinh nào cũng có sách.','每 + 個 + 學生.'],['我每年都回家。','Năm nào tôi cũng về nhà.','']],
 m:[['每人學生都有手機。','每個學生都有手機。','Thiếu lượng từ 個.'],['我每天喝咖啡都。','我每天都喝咖啡。','都 đứng trước động từ.']],
 c:'常常 (bài 6) = thường; 每天都 = ngày nào cũng, mạnh hơn.'});
TV('很',{p:'phó từ mức độ',m:'rất; (thường dùng để đệm trước tính từ)',u:'Đứng trước tính từ và một số động từ tâm lý: 很好, 很喜歡. Trong câu kể, 很 hay được dùng chỉ để câu tự nhiên, nên dịch "rất" đôi khi quá nặng.',c:'很好|很忙|很喜歡|不很 (ít dùng, thường nói 不太)',x:[['這家餐廳很有名。','Nhà hàng này rất nổi tiếng.']],d:'不很好 nghe cứng; tự nhiên hơn là 不太好 (không tốt lắm).',k:'Thấy tính từ làm vị ngữ → nghĩ đến 很 trước tiên.'});
TV('喜歡',{p:'động từ',m:'thích',u:'Có thể đi với danh từ (喜歡音樂) hoặc với động từ/cụm động từ (喜歡唱歌, 喜歡在家看書). Đi được với 很: 很喜歡, 不太喜歡.',c:'很喜歡|最喜歡|不喜歡',x:[['我媽媽很喜歡她的工作。','Mẹ tôi rất thích công việc của bà.'],['你喜歡做什麼？','Bạn thích làm gì?']],d:'愛 (sách 2) mạnh hơn, "yêu, mê"; 想 = muốn (ý định), không phải "thích".',k:'喜 = vui, 歡 = hoan → vui vẻ đón nhận.'});
TV('累',{p:'tính từ',m:'mệt',u:'Mệt về thể chất hoặc tinh thần. 累了 = mệt rồi (trạng thái mới).',c:'很累|累死了|工作很累',x:[['今天上了八個鐘頭的課，好累！','Hôm nay học tám tiếng, mệt quá!']],d:'累 là mệt; 忙 là bận. Bận chưa chắc mệt.',k:'累 có 田 trên 糸: ruộng (田) và sợi (糸) → việc nặng nhọc, mệt.'});
TV('醫生',{p:'danh từ',m:'bác sĩ',u:'Đài Loan dùng cả 醫生 và 醫師. 醫師 trang trọng hơn, gặp trên biển hiệu, giấy tờ, tin tức (林醫師). Khẩu ngữ hằng ngày vẫn hay nói 醫生.',c:'看醫生|當醫生|牙醫',x:[['我不舒服，想去看醫生。','Tôi không khỏe, muốn đi khám bác sĩ.']],d:'Tương tự 律師 (luật sư), 廚師 (đầu bếp), 老師: hậu tố 師 chỉ người làm nghề chuyên môn.',k:'看醫生 = "khám bệnh" (nghĩa đen: gặp bác sĩ).'});

CD('b1-5','Gặp lại bạn cũ, giới thiệu bạn bè, nơi ở');
NP('b1-5',{t:'Câu liên động: 來／去 + nơi chốn + làm gì',f:'Chủ ngữ + 來／去 + nơi chốn + động từ (mục đích)',
 e:'Hai động từ đứng liền nhau theo **thứ tự thời gian**: đi đến đâu trước, rồi làm gì ở đó. Động từ sau nói mục đích của việc đi.\n來 hướng về phía người nói, 去 hướng ra xa người nói.',
 x:[['他來臺灣玩。','Anh ấy đến Đài Loan chơi.','來 + 臺灣 + 玩 (mục đích).'],['我想去公園跑步。','Tôi muốn ra công viên chạy bộ.','想 đứng trước cả chuỗi động từ.'],['你明天來我家吃飯吧！','Mai bạn đến nhà tôi ăn cơm nhé!','']],
 m:[['他玩來臺灣。','他來臺灣玩。','Đi trước, làm sau.'],['我去在公園跑步。','我去公園跑步。','Sau 去 nơi chốn đi thẳng, không cần 在.']],
 c:'Tiếng Việt có cùng trật tự ("đến Đài Loan chơi"), chỉ cần chú ý không thêm 在.'});
NP('b1-5',{t:'住在 + nơi chốn; 想 + động từ',f:'住在 + nơi　·　想 + động từ (muốn, định)',
 e:'住 "sống, ở" là một trong số ít động từ mà nơi chốn có thể đứng **sau**: 住在臺北 (cũng nói được 在臺北住).\n想 + động từ = muốn làm gì (ý định, mong muốn nhẹ nhàng). 想 + người/nơi = nhớ: 我想家 (tôi nhớ nhà).',
 x:[['他現在住在臺北。','Bây giờ anh ấy sống ở Đài Bắc.','Nơi chốn sau 住 phải có 在.'],['放假的時候，我想去日本玩。','Khi được nghỉ, tôi muốn đi Nhật chơi.','想 + 去 + 日本 + 玩.'],['我很想我媽媽。','Tôi rất nhớ mẹ.','想 + người = nhớ.']],
 m:[['我住臺北。','我住在臺北。','Khi nơi chốn đứng sau 住, cần 在.'],['我想要去不。','我不想去。','Phủ định: 不想 + động từ.']],
 c:'想 (muốn, nhẹ, ý định) — 要 (muốn/sẽ, quyết hơn, bài 8). Từ chối lịch sự thường dùng 不想 hoặc 不用 thay vì 不要.'});
TV('認識',{p:'động từ',m:'quen biết (người); nhận biết (chữ, đường)',u:'Dùng với người: 認識他 (quen anh ấy). Câu chào khi mới gặp: 很高興認識你 (rất vui được làm quen). Cũng dùng với chữ: 認識這個字 (biết mặt chữ này).',c:'很高興認識你|認識字|認識路',x:[['你們認識嗎？——認識，我們是同學。','Hai bạn quen nhau à? — Quen, bọn tôi là bạn học.']],d:'認識 vs 知道: 認識 là quen biết người, nhận ra; 知道 là biết một thông tin. *我認識他是老師 → 我知道他是老師.',k:'認 = nhận ra, 識 = biết → "nhận biết được mặt".'});
TV('玩',{p:'động từ',m:'chơi; đi chơi, đi thăm',u:'Ngoài nghĩa "chơi", 玩 rất hay dùng với nghĩa "đi du lịch, đến chơi": 來臺灣玩, 去日本玩. Ở Đài Loan khẩu ngữ đọc wán.',c:'好玩|去…玩|玩遊戲|玩得很開心',x:[['臺北很好玩。','Đài Bắc chơi rất vui.'],['週末來我家玩吧。','Cuối tuần đến nhà tôi chơi nhé.']],d:'好玩 (vui, thú vị khi chơi) khác 好看 (đẹp, hay khi xem).',k:'"Đến chơi" = 來玩, đúng như tiếng Việt.'});
TV('不見',{p:'động từ',m:'không gặp; (đồ vật) biến mất, không thấy đâu',u:'Hay gặp nhất trong câu chào 好久不見 (lâu rồi không gặp), dùng khi gặp lại người quen, không dùng với người mới gặp lần đầu.\nNghĩa thứ hai rất thông dụng: 不見了 = mất, không thấy đâu nữa: 我的鑰匙不見了.',c:'好久不見|…不見了|不見不散 (không gặp không về)',x:[['好久不見！你最近好嗎？','Lâu quá không gặp! Dạo này bạn khỏe không?'],['我的手機不見了，你看到了嗎？','Điện thoại của tôi mất đâu rồi, bạn có thấy không?']],d:'不見了 (không thấy đâu, có thể tìm lại) vs 丟了 (đánh rơi, làm mất).',k:'不 + 見 (thấy) → không thấy.'});
PB('b1-5',{t:'認識 và 知道',e:'**認識**: quen biết một người, nhận ra một chữ/con đường. **知道**: biết một sự việc, một thông tin.\nMẹo: sau 知道 thường là một câu hoặc một thông tin (他住在哪裡, 這件事); sau 認識 thường là người.',x:[['我認識王老師，可是不知道她住在哪裡。','Tôi quen cô Vương, nhưng không biết cô ấy sống ở đâu.']]});

CD('b1-6','Sở thích, thể thao, cuối tuần');
NP('b1-6',{t:'Động từ đi với môn thể thao và hoạt động',f:'打 + 網球／籃球／棒球　·　踢 + 足球　·　游泳　·　跑步　·　唱歌　·　跳舞',
 e:'Môn chơi bằng tay, có đánh/ném bóng dùng **打**; bóng đá dùng **踢** (đá). Một số hoạt động là từ ly hợp có sẵn tân ngữ bên trong: 唱歌 (hát bài), 跳舞 (nhảy múa), 跑步 (chạy bước).\nVì đã có tân ngữ bên trong, không thêm tân ngữ nữa: *唱歌中文歌 → 唱中文歌.',
 x:[['我週末常常跟朋友打網球。','Cuối tuần tôi thường chơi tennis với bạn.','打網球.'],['他喜歡踢足球，不喜歡打籃球。','Anh ấy thích đá bóng, không thích bóng rổ.','踢 vs 打.'],['她很會唱歌。','Cô ấy hát rất hay.','會 + động từ = giỏi làm gì.']],
 m:[['我喜歡玩網球。','我喜歡打網球。','Môn bóng dùng 打/踢, không dùng 玩.'],['我們唱歌了一首歌。','我們唱了一首歌。','唱歌 đã có 歌; nếu nói rõ bài hát thì dùng 唱 + bài hát.']],
 c:'做運動 = tập thể dục nói chung. 運動 cũng là động từ: 你常常運動嗎？'});
NP('b1-6',{t:'Trạng từ tần suất và 可是',f:'Chủ ngữ + 常常／平常／有時候 + động từ　·　Câu 1，可是 + Câu 2',
 e:'常常 (thường xuyên) đứng trước động từ. 平常 "bình thường, thường ngày" nói về thói quen thông thường, có thể đứng đầu câu. 有時候 "có lúc".\n可是 "nhưng" đứng đầu vế sau, nối hai ý tương phản.',
 x:[['我平常晚上在家看電視，有時候去跑步。','Bình thường buổi tối tôi ở nhà xem TV, có lúc đi chạy bộ.','平常 đầu câu; 有時候 trước động từ.'],['他喜歡聽音樂，可是不喜歡唱歌。','Anh ấy thích nghe nhạc nhưng không thích hát.','可是 nối hai ý trái ngược.'],['你常常運動嗎？——不常。','Bạn có hay tập thể thao không? — Không hay.','Phủ định 常常 là 不常.']],
 m:[['我看電視常常。','我常常看電視。','Trạng từ đứng trước động từ.'],['我不常常去。','我不常去。','Phủ định thường nói 不常.']],
 c:'常常 hỏi về tần suất; 平常 nói về "ngày thường" đối lập với dịp đặc biệt: 平常很忙，週末比較輕鬆.'});
TV('打',{p:'động từ',m:'đánh; chơi (môn bóng); gọi (điện thoại)',u:'Từ đa nghĩa, đi với nhiều tân ngữ cố định: 打網球 (chơi tennis), 打電話 (gọi điện), 打工 (làm thêm), 打字 (gõ chữ), 打折 (giảm giá, sách 6).',c:'打球|打電話|打工|打掃 (sách 3)',x:[['我晚上給你打電話。','Tối tôi gọi điện cho bạn.']],d:'踢 chỉ dùng với bóng đá; 玩 dùng với trò chơi (玩遊戲).',k:'Thấy hành động "dùng tay tác động" → nghĩ tới 打.'});
TV('可是',{p:'liên từ',m:'nhưng, nhưng mà',u:'Đứng đầu vế sau. Khẩu ngữ, dùng nhiều ở Đài Loan. Đồng nghĩa 但是 (trang trọng hơn một chút, sách 2) và 不過 (nhẹ hơn, sách 3).',c:'…，可是…|雖然…，可是… (sách 2)',x:[['這件衣服很好看，可是太貴了。','Cái áo này đẹp, nhưng đắt quá.']],d:'可是 không đứng cuối câu, không đứng sau chủ ngữ của vế sau: *我可是不喜歡 → 可是我不喜歡.',k:'Gặp 可是 → chờ một ý trái ngược.'});
TV('週末',{p:'danh từ',m:'cuối tuần',u:'Đài Loan viết 週末 (Đại lục 周末). Dùng làm trạng ngữ thời gian, đứng trước động từ hoặc đầu câu: 週末你做什麼？',c:'這個週末|週末愉快|上個週末',x:[['這個週末我要去看電影。','Cuối tuần này tôi sẽ đi xem phim.']],d:'Cùng bộ: 週 = tuần (一週, 每週, 週一 = thứ Hai).',k:'週 (vòng, tuần) + 末 (cuối) = cuối tuần.'});

CD('b1-7','Gọi điện thoại, nhắn lời, số điện thoại');
NP('b1-7',{t:'給 + người + động từ: làm gì cho/đến ai',f:'Chủ ngữ + 給 + người + 打電話／寫信／買…',
 e:'給 làm giới từ, đứng **trước động từ**, chỉ người nhận hành động. "Gọi điện cho anh ấy" = 給他打電話 (không nói 打電話給他 cũng được trong khẩu ngữ, nhưng dạng 給 + người + động từ là chuẩn nhất).\n給 còn là động từ "đưa, cho": 給我一杯水 (cho tôi một cốc nước).',
 x:[['請她下午給我打電話。','Nhờ cô ấy chiều gọi điện cho tôi.','請 + người + làm gì; 給 + 我 + 打電話.'],['我晚上給你打。','Tối tôi gọi cho bạn.','Khẩu ngữ: 打 = 打電話.'],['他給我一本書。','Anh ấy đưa tôi một quyển sách.','給 làm động từ: 給 + người + vật.']],
 m:[['我打電話他。','我給他打電話。','打電話 không mang tân ngữ chỉ người trực tiếp.']],
 c:'跟 + người + 說話 (nói chuyện với ai) khác 給 + người + 打電話 (gọi cho ai). Đừng dùng 跟 thay 給 ở đây.'});
NP('b1-7',{t:'Số điện thoại, hỏi số lượng: 幾 và 多少',f:'你的手機號碼是多少？　·　幾 + lượng từ (số nhỏ)',
 e:'Hỏi số điện thoại, số phòng, giá tiền dùng 多少 (không cần lượng từ). 幾 hỏi số lượng nhỏ, đoán dưới 10, luôn cần lượng từ: 幾個人？\nĐọc số điện thoại từng chữ số một. Ở Đài Loan chữ số 1 trong số điện thoại thường đọc yī; cách đọc yāo phổ biến ở Đại lục.',
 x:[['你的手機號碼是多少？','Số di động của bạn là bao nhiêu?','Số điện thoại: 多少.'],['他有幾個孩子？','Anh ấy có mấy đứa con?','Số nhỏ: 幾 + 個.'],['林小姐下午三點以後回來。','Sau 3 giờ chiều cô Lâm sẽ về.','以後 sau mốc thời gian = "sau khi".']],
 m:[['你的號碼是幾？','你的號碼是多少？','Số điện thoại hỏi bằng 多少.'],['你有幾哥哥？','你有幾個哥哥？','幾 cần lượng từ.']],
 c:'以後 đứng sau mốc thời gian hoặc sự việc: 三點以後, 下班以後. Đứng một mình đầu câu = "về sau, sau này".'});
TV('麻煩',{p:'động từ; tính từ',m:'làm phiền, nhờ (lịch sự); phiền phức',u:'Làm động từ, dùng mở lời nhờ vả lịch sự: 麻煩您請她給我打電話. Làm tính từ: 這件事很麻煩 (việc này rắc rối).\nLời cảm ơn khi được giúp: 麻煩你了 (làm phiền bạn rồi).',c:'麻煩你|麻煩您了|很麻煩|不麻煩',x:[['麻煩你幫我拿一下。','Phiền bạn cầm giúp tôi một chút.'],['不麻煩，不麻煩。','Không phiền đâu.']],d:'請 + người + V: mời/nhờ (trung tính); 麻煩 + người + V: nhờ vả, khiêm tốn hơn.',k:'麻 (tê) + 煩 (phiền) → việc làm người ta tê đầu.'});
TV('位',{p:'lượng từ',m:'vị (lượng từ lịch sự cho người)',u:'Dùng thay 個 khi nói về người một cách tôn trọng: 這位先生, 三位客人. Câu hỏi điện thoại 請問您是哪位？ (xin hỏi ai đầu dây).',c:'哪位|這位|各位 (sách 3)|幾位',x:[['請問幾位？——兩位。','Xin hỏi mấy vị ạ? — Hai người. (ở nhà hàng)']],d:'Không dùng 位 khi nói về chính mình: *我是一位學生 → 我是一個學生 / 我是學生.',k:'Hán Việt "vị" như "quý vị".'});
TV('一下',{p:'lượng từ động tác',m:'một chút, một lát (làm nhẹ ngữ khí)',u:'Đặt sau động từ để hành động nhẹ nhàng, ngắn, lịch sự hơn: 等一下 (đợi một chút), 看一下, 請問一下. Đài Loan còn nói 一下下 (một chút xíu).',c:'等一下|看一下|休息一下|介紹一下',x:[['請等一下，她馬上來。','Xin đợi một chút, cô ấy đến ngay.']],d:'V一下 tương đương lặp động từ V一V / VV: 看看 = 看一下.',k:'Muốn nói gì đó nhẹ nhàng, lịch sự → thêm 一下.'});

CD('b1-8','Sinh nhật, tuổi tác, quà tặng');
NP('b1-8',{t:'Ngày tháng và tuổi: câu vị ngữ danh từ',f:'…月…號（日）星期…　·　Chủ ngữ + (今年) + số + 歲　·　hỏi: 幾歲？／多大？',
 e:'Ngày tháng nói từ lớn đến nhỏ: năm → tháng → ngày → thứ. Khẩu ngữ dùng 號, văn viết dùng 日.\nTuổi, ngày, giá tiền có thể làm vị ngữ trực tiếp, không cần 是: 他今年三十歲, 明天五月八號. Phủ định thì phải có 不是: 他不是三十歲.\nHỏi tuổi trẻ con: 幾歲？; hỏi người lớn: 多大？; người lớn tuổi: 您多大年紀？',
 x:[['明天是我的生日，五月八號。','Mai là sinh nhật tôi, ngày 8 tháng 5.','Ngày: 月 trước 號 sau.'],['我哥哥今年三十歲。','Anh tôi năm nay 30 tuổi.','Không cần 是.'],['你弟弟幾歲？——十一歲。','Em trai bạn mấy tuổi? — 11 tuổi.','']],
 m:[['我八號五月生日。','我的生日是五月八號。','Tháng đứng trước ngày.'],['他今年不三十歲。','他今年不是三十歲。','Phủ định câu vị ngữ danh từ cần 不是.']],
 c:'Tiếng Việt nói ngày trước tháng (8 tháng 5), tiếng Hoa ngược lại (五月八號).'});
NP('b1-8',{t:'要 và 可以: muốn/sẽ và được phép',f:'要 + động từ (muốn, sẽ)　·　可以 + động từ (được phép, có thể)　·　phủ định: 不可以／不行',
 e:'要 diễn tả ý muốn rõ ràng hoặc việc sắp làm: 我要送他一雙鞋. Khi từ chối "không muốn", người ta thường nói 不想 (mềm hơn 不要).\n可以 hỏi xin phép hoặc nói việc được cho phép: 我可以進來嗎？ Trả lời: 可以 / 不可以 (hoặc 不行).',
 x:[['我要買一個生日禮物給他。','Tôi sẽ mua một món quà sinh nhật cho anh ấy.','要 = dự định chắc chắn.'],['我可以用你的手機嗎？——可以，沒問題。','Tôi dùng điện thoại của bạn được không? — Được, không vấn đề gì.','Xin phép bằng 可以.'],['這裡不可以照相。','Ở đây không được chụp ảnh.','Cấm đoán: 不可以.']],
 m:[['我要不去。','我不想去。／我不要去。','Phủ định đứng trước 要/想.']],
 c:'要 (muốn chắc chắn, sẽ) > 想 (muốn, định). Lịch sự khi gọi món: 我要一杯咖啡 là bình thường ở Đài Loan; 我想要… mềm hơn.'});
NP('b1-8',{t:'送 + người + vật (động từ hai tân ngữ)',f:'送／給 + người nhận + vật',
 e:'Một số động từ mang hai tân ngữ: người nhận đứng trước, vật đứng sau. 送 = tặng; 給 = đưa, cho.',
 x:[['我要送他一雙運動鞋。','Tôi sẽ tặng anh ấy một đôi giày thể thao.','送 + 他 + 一雙運動鞋.'],['朋友送我一本書。','Bạn tặng tôi một quyển sách.','']],
 m:[['我送一雙鞋他。','我送他一雙鞋。／我送一雙鞋給他。','Người nhận đứng ngay sau 送; nếu vật đứng trước thì phải dùng 給.']],
 c:'送 còn nghĩa "tiễn, đưa (ai đi đâu)": 送朋友去機場.'});
TV('雙',{p:'lượng từ',m:'đôi (vật đi thành cặp)',u:'Dùng cho vật đi theo cặp: 一雙鞋 (một đôi giày), 一雙筷子 (một đôi đũa), 一雙手.',c:'一雙鞋|兩雙襪子|一雙筷子',x:[['這雙鞋多少錢？','Đôi giày này bao nhiêu tiền?']],d:'對 cũng là "đôi", dùng cho người/vật thành cặp theo nghĩa phối hợp: 一對夫妻 (một đôi vợ chồng).',k:'雙 = hai con chim (隹 隹) trên một bàn tay (又) → một đôi.'});
TV('送',{p:'động từ',m:'tặng; tiễn, đưa (ai đi)',u:'Hai nghĩa chính: tặng quà (送禮物) và tiễn/đưa (送你回家). Còn nghĩa giao hàng: 送貨, 外送 (giao đồ ăn, Đài Loan rất phổ biến).',c:'送禮物|送給|送朋友去機場|外送',x:[['你生日的時候，我送你一個蛋糕。','Sinh nhật bạn, tôi tặng bạn một cái bánh kem.']],d:'送 (tặng) vs 給 (đưa, cho): 送 mang nghĩa biếu tặng, 給 chỉ hành động trao.',k:'Có bộ 辶 (đi) → đưa ai/vật gì đi.'});
TV('祝',{p:'động từ',m:'chúc',u:'祝 + người + lời chúc: 祝你生日快樂. Cũng dùng đứng một mình trong thiệp: 祝 生日快樂.',c:'祝你生日快樂|祝你好運|祝福 (sách 4)',x:[['祝你生日快樂！','Chúc bạn sinh nhật vui vẻ!'],['祝大家新年快樂！','Chúc mọi người năm mới vui vẻ!']],d:'Không dùng 希望 để chúc trực tiếp như tiếng Việt "chúc"; 希望 là "hy vọng".',k:'Hán Việt "chúc" — giống hệt tiếng Việt.'});

CD('b1-9','Hẹn ăn tối, ngày trong tuần, giờ giấc');
NP('b1-9',{t:'Cách nói giờ và vị trí của trạng ngữ thời gian',f:'… 點 (… 分)／點半　·　Chủ ngữ + thời gian + (nơi chốn) + động từ',
 e:'Giờ: 六點 (6 giờ), 六點半 (6 giờ rưỡi), 六點十分 (6 giờ 10), 差五分七點 (7 giờ kém 5). Thường nói thẳng số phút.\nTrạng ngữ thời gian đứng **trước động từ** (sau hoặc trước chủ ngữ), không đứng cuối câu như tiếng Việt.\nThứ tự đầy đủ: ai + khi nào + ở đâu + làm gì.',
 x:[['我們六點半在餐廳見。','Chúng ta gặp nhau ở nhà hàng lúc 6 rưỡi.','Thời gian → nơi chốn → động từ.'],['星期五晚上我要跟同事吃飯。','Tối thứ Sáu tôi ăn cơm với đồng nghiệp.','Thời gian đầu câu cũng được.'],['他每天十一點睡覺。','Ngày nào anh ấy cũng ngủ lúc 11 giờ.','']],
 m:[['我們見面六點半。','我們六點半見面。','Thời gian không đứng cuối câu.'],['我在餐廳六點吃飯。','我六點在餐廳吃飯。','Thời gian trước nơi chốn.']],
 c:'Thời lượng (bao lâu) thì đứng sau động từ: 睡八個鐘頭 (ngủ tám tiếng) — học ở sách 2.'});
NP('b1-9',{t:'跟…一起 + động từ; 太…了',f:'A 跟 B 一起 + động từ　·　太 + tính từ + 了',
 e:'跟 "với" + người + 一起 "cùng nhau" + động từ. 一起 không đứng cuối câu.\n太…了 diễn tả mức độ quá cao, thường là chê (太貴了) hoặc cảm thán vui (太好了！).',
 x:[['星期六你跟我一起去看電影，好嗎？','Thứ Bảy bạn đi xem phim với tôi nhé?','跟 + 我 + 一起 + 去.'],['太好了！星期六見。','Tốt quá! Thứ Bảy gặp.','太好了 = cảm thán.'],['這家餐廳太貴了。','Nhà hàng này đắt quá.','太…了 = quá.']],
 m:[['我去看電影一起跟你。','我跟你一起去看電影。','跟…一起 đứng trước động từ.'],['太貴。','太貴了。','Thường có 了 đi kèm.']],
 c:'太 (quá, thường không hài lòng) khác 很 (rất). 不太 + tính từ = không … lắm: 不太難.'});
TV('跟',{p:'giới từ; liên từ',m:'với, cùng; và',u:'Khẩu ngữ Đài Loan dùng 跟 rất nhiều, cả để nối danh từ (我跟他 = tôi và anh ấy) lẫn làm giới từ (跟朋友吃飯).',c:'跟…一起|跟…說|跟…一樣 (sách 2)',x:[['我想跟你說一件事。','Tôi muốn nói với bạn một chuyện.']],d:'跟 và 和 đều nối danh từ; 跟 khẩu ngữ hơn. Nói "nói với ai" dùng 跟…說, không dùng 給…說.',k:'跟 có bộ 足 (chân) → đi theo, đi cùng.'});
TV('行',{p:'động từ/tính từ (khẩu ngữ)',m:'được, ổn',u:'Trả lời đồng ý: 行 / 行啊. Hỏi: 星期六行嗎？ Phủ định: 不行 (không được). Còn nghĩa "giỏi": 他真行.',c:'行嗎|不行|行啊',x:[['明天下午行不行？——不行，我要上班。','Chiều mai được không? — Không được, tôi phải đi làm.']],d:'行 (xíng) "được"; 銀行 (yínháng) đọc háng — cùng chữ, khác âm và nghĩa.',k:'行 = "đi được" → được.'});
TV('睡覺',{p:'động từ (ly hợp)',m:'ngủ, đi ngủ',u:'Là từ ly hợp: 睡 (ngủ) + 覺 (giấc). Thời lượng chen giữa: 睡了八個小時的覺, hoặc nói 睡八個小時. Không nói 睡覺八個小時.',c:'去睡覺|睡午覺|睡不著 (không ngủ được)',x:[['我昨天十二點才睡覺。','Hôm qua 12 giờ tôi mới đi ngủ.']],d:'睡 một mình cũng là "ngủ": 睡得很好 (ngủ ngon).',k:'覺 trong 睡覺 đọc jiào; trong 覺得 đọc jué.'});
PB('b1-9',{t:'時間 và 時候',e:'**時間** là "thời gian" (khoảng thời gian, có thể có hoặc không có): 我沒有時間, 時間到了. **時候** chỉ "lúc, khi" (một thời điểm): 什麼時候？, 吃飯的時候.',x:[['你什麼時候有時間？','Khi nào bạn có thời gian?'],['上課的時候不可以用手機。','Trong giờ học không được dùng điện thoại.']]});

CD('b1-10','Học tiếng Hoa: nói, viết, nghỉ giải lao');
NP('b1-10',{t:'Bổ ngữ trạng thái: động từ + 得 + tính từ',f:'Chủ ngữ + (động từ + tân ngữ) + động từ + 得 + (很) + tính từ',
 e:'Dùng để đánh giá **một hành động diễn ra thế nào** (nhanh, chậm, giỏi, dở). Tính từ đứng sau 得.\nNếu có tân ngữ, phải lặp lại động từ hoặc đưa tân ngữ lên trước: 他說中文說得很好 = 他中文說得很好.\nPhủ định đặt 不 trước tính từ, không đặt trước động từ: 說得不好.',
 x:[['她寫字寫得很漂亮。','Cô ấy viết chữ rất đẹp.','Lặp động từ 寫.'],['你中文說得真好！','Bạn nói tiếng Hoa giỏi thật!','Tân ngữ 中文 đưa lên trước.'],['我跑得不快。','Tôi chạy không nhanh.','Phủ định: 得 + 不 + tính từ.']],
 m:[['他說中文得很好。','他說中文說得很好。','得 phải đứng ngay sau động từ, không sau tân ngữ.'],['我不說得好。','我說得不好。','不 đứng sau 得.']],
 c:'很會 + động từ cũng nói ai giỏi việc gì: 他很會唱歌 ≈ 他唱歌唱得很好.'});
NP('b1-10',{t:'有一點(兒) + tính từ và tính từ + 一點',f:'有一點／有點 + tính từ (than phiền nhẹ)　·　tính từ + 一點 (so sánh, yêu cầu)',
 e:'有點 + tính từ: nói mức độ nhẹ, thường mang sắc thái **không hài lòng**: 有點難, 有點貴.\nTính từ + 一點: "hơn một chút", dùng khi so sánh hoặc đề nghị: 便宜一點 (rẻ hơn chút), 快一點！ (nhanh lên).',
 x:[['寫字有點難。','Viết chữ hơi khó.','Than nhẹ.'],['可以便宜一點嗎？','Có thể rẻ hơn một chút không?','Đề nghị: tính từ + 一點.'],['我今天有點累，想休息一下。','Hôm nay tôi hơi mệt, muốn nghỉ một chút.','']],
 m:[['這件衣服一點貴。','這件衣服有點貴。','Than phiền dùng 有點 trước tính từ.'],['請你有點快。','請你快一點。','Đề nghị dùng tính từ + 一點.']],
 c:'有點 thường đi với tính từ tiêu cực (難, 貴, 累). Ít nói *有點好 / *有點便宜.'});
NP('b1-10',{t:'會, 能, 可以: ba nghĩa của "có thể"',f:'會 + V: biết làm (do học) · 能 + V: có khả năng/điều kiện · 可以 + V: được phép',
 e:'**會**: kỹ năng học được: 會說中文, 會游泳. Còn nghĩa "sẽ (dự đoán)": 明天會下雨.\n**能**: có năng lực hoặc điều kiện khách quan: 我今天不能來 (hôm nay không đến được).\n**可以**: được phép, hoặc đề nghị: 這裡可以抽煙嗎？',
 x:[['我會寫三十個字。','Tôi biết viết 30 chữ.','Kỹ năng học được.'],['我感冒了，今天不能上課。','Tôi bị cảm, hôm nay không thể đi học.','Điều kiện không cho phép.'],['你可以跟我一起練習。','Bạn có thể luyện cùng tôi.','Gợi ý, cho phép.']],
 m:[['我可以說中文。','我會說中文。','Muốn nói "biết nói (vì đã học)" thì dùng 會. 可以 là "được phép, có điều kiện để"; câu 我可以說中文 không sai ngữ pháp nhưng nghĩa là "tôi được/có thể nói tiếng Trung (trong tình huống này)".']],
 c:'Câu hỏi xin phép: 可以…嗎？ thông dụng nhất. Từ chối: 不可以 / 不行; không nói 不會 khi từ chối cho phép.'});
NP('b1-10',{t:'吧 cuối câu: đề nghị và đoán',f:'Câu + 吧',
 e:'吧 làm câu mềm đi: ① đề nghị, rủ rê: 我們休息一下吧 (mình nghỉ chút nhé); ② đoán và hỏi xác nhận: 你是新同學吧？ (bạn là bạn học mới phải không?).',
 x:[['我們喝杯咖啡吧。','Mình uống cà phê đi.','Rủ rê.'],['你累了吧？','Bạn mệt rồi phải không?','Đoán, chờ xác nhận.']],
 m:[['你是學生吧嗎？','你是學生吧？','Không dùng 吧 cùng 嗎.']],
 c:'嗎: hỏi thật, chưa biết. 吧: đã đoán được, chỉ hỏi để xác nhận.'});
TV('覺得',{p:'động từ',m:'cảm thấy, thấy rằng (ý kiến)',u:'Nêu cảm nhận hoặc ý kiến cá nhân: 我覺得學中文不太難. Sau 覺得 có thể là tính từ hoặc cả một câu.',c:'我覺得…|覺得怎麼樣|覺得很累',x:[['你覺得這部電影怎麼樣？','Bạn thấy bộ phim này thế nào?'],['我覺得有點冷。','Tôi thấy hơi lạnh.']],d:'覺得 (ý kiến chủ quan, nhẹ) vs 認為 (nhận định, trang trọng hơn, sách 4).',k:'覺 = cảm giác, 得 = được → cảm nhận được.'});
TV('會',{p:'động từ năng nguyện',m:'biết (làm gì); sẽ',u:'① Biết làm (do học): 會開車. ② Dự đoán "sẽ": 明天會下雨. ③ Giỏi: 很會做菜 (nấu ăn giỏi).',c:'會說|很會|不會|一定會',x:[['你會不會打網球？','Bạn có biết chơi tennis không?'],['他明天一定會來。','Mai anh ấy chắc chắn sẽ đến.']],d:'Xem ngữ pháp bài 10: 會 / 能 / 可以.',k:'Học xong thì 會.'});
TV('差不多',{p:'phó từ; tính từ',m:'gần như, xấp xỉ; na ná nhau',u:'Phó từ: 差不多三十個字 (khoảng 30 chữ), 差不多到了 (sắp tới rồi). Tính từ: 這兩件衣服差不多 (hai cái áo này na ná).',c:'差不多了|差不多一樣',x:[['我們差不多六點到。','Chúng tôi khoảng 6 giờ tới.']],d:'大概 (sách 3) "đại khái, chắc là" thiên về phỏng đoán; 差不多 thiên về "xấp xỉ".',k:'差 (kém) + 不多 (không nhiều) → kém không bao nhiêu.'});
TV('聊天',{p:'động từ (ly hợp)',m:'tán gẫu, nói chuyện phiếm',u:'Là từ ly hợp: 聊一下天, 聊了很久的天, hoặc lặp 聊聊天. Không mang tân ngữ chỉ người: 跟朋友聊天.',c:'跟…聊天|聊聊天|聊得很開心',x:[['下課以後，我常常跟同學聊天。','Tan học tôi thường tán gẫu với bạn.']],d:'說話 = nói (nói chung); 聊天 = trò chuyện thoải mái; 談 (sách 3) = bàn bạc nghiêm túc.',k:'聊 có bộ 耳 (tai) → nói và nghe qua lại.'});
TV('有點',{p:'phó từ',m:'hơi, có hơi',u:'= 有一點(兒). Đứng trước tính từ hoặc động từ tâm lý, thường mang sắc thái tiêu cực: 有點冷, 有點擔心.',c:'有點難|有點累|有點貴',x:[['今天有點熱。','Hôm nay hơi nóng.']],d:'Xem ngữ pháp bài 10: 有點 + tính từ vs tính từ + 一點.',k:'Than phiền → 有點.'});

/* ---------- SÁCH 2 ---------- */
CD('b2-1','Thời tiết và các mùa');
NP('b2-1',{t:'So sánh với 比',f:'A 比 B + tính từ (+ 一點／得多／多了)　·　phủ định: A 沒有 B (那麼) + tính từ',
 e:'Mẫu so sánh hơn cơ bản. Sau 比 B chỉ có tính từ trần, hoặc thêm mức chênh lệch ở **sau** tính từ: 熱一點 (nóng hơn chút), 熱得多／熱多了 (nóng hơn nhiều).\nKhông được dùng 很, 非常, 太 trước tính từ trong câu 比, vì 比 đã mang nghĩa so sánh. Có thể dùng 更 / 還 (còn … hơn): 今天比昨天更冷.\nPhủ định thông dụng: A 沒有 B 那麼 + tính từ (A không … bằng B).',
 x:[['臺灣的夏天比我的國家熱。','Mùa hè Đài Loan nóng hơn nước tôi.','A 比 B + tính từ.'],['今天比昨天冷多了。','Hôm nay lạnh hơn hôm qua nhiều.','Mức độ đặt sau tính từ.'],['臺北的冬天沒有北京那麼冷。','Mùa đông Đài Bắc không lạnh bằng Bắc Kinh.','Phủ định bằng 沒有…那麼.']],
 m:[['臺灣比日本很熱。','臺灣比日本熱。','Không dùng 很 trong câu 比.'],['臺灣比日本不熱。','臺灣沒有日本熱。','Phủ định câu so sánh dùng 沒有.']],
 c:'比較 + tính từ (bài 2) là "tương đối, khá", không cần nêu B. 跟…一樣 (bài 4) là so sánh bằng.'});
NP('b2-1',{t:'可能, 一定 và 希望',f:'可能 + V／câu (có lẽ)　·　一定 + V (chắc chắn; nhất định)　·　希望 + câu',
 e:'可能: phỏng đoán khả năng: 明天可能下雨. Làm danh từ/tính từ: 不可能 (không thể nào).\n一定: chắc chắn (dự đoán) hoặc nhất định phải (yêu cầu): 你一定要來. Phủ định 不一定 = chưa chắc.\n希望: mong rằng, sau đó là một câu: 我希望明天是晴天.',
 x:[['天氣預報說明天可能會下雨。','Dự báo nói mai có thể mưa.','可能 + 會: rất hay đi cùng.'],['你一定要來我家玩。','Bạn nhất định phải đến nhà tôi chơi.','Yêu cầu nhiệt tình.'],['我希望週末天氣好一點。','Mong cuối tuần trời đẹp hơn chút.','希望 + câu.']],
 m:[['我希望你生日快樂。','祝你生日快樂。','Lời chúc trực tiếp dùng 祝.'],['他一定不會來嗎？','他一定不會來吧？','一定 (chắc chắn) không hợp với câu hỏi 嗎; dùng 吧 để đoán.']],
 c:'不一定 = chưa chắc; 一定不 = chắc chắn không. Vị trí của 不 làm đổi nghĩa như 都不/不都.'});
TV('舒服',{p:'tính từ',m:'dễ chịu, thoải mái; khỏe (sức khỏe)',u:'Nói thời tiết, chỗ ở, cảm giác cơ thể: 天氣很舒服. 不舒服 rất hay dùng với nghĩa "không khỏe, hơi ốm": 我今天不舒服.',c:'很舒服|不舒服|舒服一點',x:[['春天的天氣很舒服。','Thời tiết mùa xuân rất dễ chịu.'],['你哪裡不舒服？','Bạn khó chịu ở đâu? (bác sĩ hỏi)']],d:'方便 = tiện; 舒服 = dễ chịu về cảm giác.',k:'"Thư phục" → thư thái, dễ chịu.'});
TV('下雨',{p:'động từ (ly hợp)',m:'mưa',u:'Tiếng Hoa nói "rơi mưa": 下雨, 下雪. Phủ định việc đã xảy ra dùng 沒: 昨天沒下雨. Có thể chen giữa: 下大雨 (mưa to), 下了一天的雨.',c:'下大雨|快下雨了|下雪',x:[['外面下雨了，你帶傘了嗎？','Ngoài trời mưa rồi, bạn mang ô chưa?']],d:'Không nói *雨了 hay *有雨 để chỉ "đang mưa"; dùng 下雨了 / 在下雨.',k:'Mưa từ trời "rơi xuống" → 下.'});
TV('真',{p:'phó từ; tính từ',m:'thật, thật là',u:'Phó từ cảm thán trước tính từ: 真熱！ (nóng thật!). Khác 很: 真 bày tỏ cảm xúc của người nói, thường dùng trong câu cảm thán, ít dùng trong câu miêu tả trung tính hoặc trước danh từ có 的 (*真好的人 → 很好的人).',c:'真好|真的 (sách 4)|真是',x:[['這裡的風景真漂亮！','Phong cảnh ở đây đẹp thật!']],d:'很 miêu tả khách quan; 真 cảm thán chủ quan.',k:'Cảm thán "…thật!" → 真.'});
TV('因為',{p:'liên từ',m:'vì, bởi vì',u:'Thường đi cặp 因為…所以… (bài 2). Có thể bỏ một trong hai vế liên từ. Trả lời câu hỏi 為什麼 bằng 因為….',c:'因為…所以…|是因為…',x:[['因為天氣太熱，所以我不想出門。','Vì trời nóng quá nên tôi không muốn ra ngoài.']],d:'Tiếng Hoa cho phép dùng cả 因為 và 所以 trong một câu, tiếng Việt thường chỉ dùng một.',k:'Nguyên nhân trước, kết quả sau.'});

CD('b2-2','Mua quà, dạo phố và mua trên mạng');
NP('b2-2',{t:'又 A 又 B: vừa … vừa …',f:'又 + tính từ/động từ + 又 + tính từ/động từ',
 e:'Liệt kê hai đặc điểm cùng tồn tại. Hai vế nên cùng chiều cảm xúc (cùng tốt hoặc cùng xấu): 又便宜又好看; 又貴又不好吃.',
 x:[['網路上的東西又便宜又方便。','Đồ trên mạng vừa rẻ vừa tiện.','Hai ưu điểm.'],['這家店的衣服又貴又不好看。','Quần áo cửa hàng này vừa đắt vừa không đẹp.','Hai nhược điểm.'],['他又會唱歌又會跳舞。','Anh ấy vừa biết hát vừa biết nhảy.','Dùng được với động từ.']],
 m:[['這件衣服又便宜又不好看。','這件衣服很便宜，可是不好看。','Một tốt một xấu thì dùng 可是.'],['又很便宜又很好看。','又便宜又好看。','Thường không thêm 很.']],
 c:'一邊…一邊… (sách sau) là "vừa làm … vừa làm …" cho hai hành động diễn ra đồng thời.'});
NP('b2-2',{t:'為什麼 … ？ 因為 … 所以 …',f:'為什麼 + V？　·　因為 + nguyên nhân，所以 + kết quả',
 e:'為什麼 hỏi lý do, đứng sau chủ ngữ hoặc đầu câu. Trả lời bằng 因為; kết quả nối bằng 所以.',
 x:[['你為什麼不在網路上買？','Sao bạn không mua trên mạng?','為什麼 sau chủ ngữ.'],['因為我喜歡逛街，所以常常去商店買東西。','Vì tôi thích dạo phố nên hay đến cửa hàng mua đồ.','']],
 m:[['為什麼你不來嗎？','你為什麼不來？','Đã có 為什麼 thì không thêm 嗎.']],
 c:'怎麼 (bài 9) cũng hỏi lý do nhưng mang ý ngạc nhiên: 你怎麼沒來？ (sao bạn lại không đến?).'});
NP('b2-2',{t:'比較 + tính từ: "khá, tương đối, hơn"',f:'Chủ ngữ + 比較 + tính từ',
 e:'Ở Đài Loan 比較 rất phổ biến trong khẩu ngữ, khi ngầm so sánh với một cái khác không nói ra: 網路上的東西比較便宜 (đồ trên mạng rẻ hơn). Không cần B, không dùng với 比.',
 x:[['我比較喜歡喝茶。','Tôi thích uống trà hơn.','Ngầm so với thứ khác (cà phê).'],['走路比較快。','Đi bộ nhanh hơn.','']],
 m:[['我比較他高。','我比他高。','Có đối tượng so sánh dùng 比.']],
 c:'比較 (khẩu ngữ, ngầm so sánh) vs 比 (so sánh có nêu đối tượng).'});
TV('網路',{p:'danh từ',m:'mạng Internet',u:'Đài Loan dùng 網路 (Đại lục 網絡/网络). 上網 = lên mạng. 網路購物 = mua sắm trực tuyến.',c:'上網|網路上|網路購物|網站 (sách 5)',x:[['現在很多人在網路上買東西。','Bây giờ nhiều người mua đồ trên mạng.']],d:'Xem mục Từ riêng Đài Loan: 網路 (TW) – 网络 (ĐL).',k:'網 = lưới, 路 = đường → đường lưới.'});
TV('逛街',{p:'động từ (ly hợp)',m:'dạo phố, đi shopping',u:'Đi dạo các cửa hàng, có thể mua hoặc không. 逛 một mình đi với nơi chốn: 逛夜市 (dạo chợ đêm), 逛百貨公司.',c:'去逛街|逛夜市|逛一逛',x:[['週末我們去逛街吧。','Cuối tuần mình đi dạo phố nhé.']],d:'散步 (bài 7) = đi dạo để thư giãn; 逛街 = dạo phố, xem hàng.',k:'逛 có bộ 辶 (đi) + 狂 (cuồng) → đi khắp nơi.'});
TV('東西',{p:'danh từ',m:'đồ, đồ vật, thứ',u:'Đọc dōngxi (thanh nhẹ ở 西) khi là "đồ vật". Đọc dōngxī khi là "đông tây" (phương hướng). Ở Đài Loan, nhiều người đọc rõ thanh của 西 cả khi nói "đồ vật".',c:'買東西|吃東西|好東西',x:[['你想買什麼東西？','Bạn muốn mua đồ gì?']],d:'事情 (sách 4) = việc, chuyện; 東西 = vật.',k:'Đồ vật đến từ "đông" và "tây".'});
TV('件',{p:'lượng từ',m:'chiếc, cái (quần áo phần trên); việc',u:'Dùng cho áo, áo khoác: 一件衣服, 一件外套. Cũng dùng cho việc, chuyện: 一件事.',c:'一件衣服|這件事|一件禮物',x:[['這件外套多少錢？','Áo khoác này bao nhiêu tiền?']],d:'Quần, váy dùng 條 (bài 5): 一條褲子.',k:'Áo → 件; quần → 條.'});

CD('b2-3','Gọi món ở nhà hàng, mùi vị món ăn');
NP('b2-3',{t:'還是 (câu hỏi lựa chọn) và 或是 (câu kể)',f:'A 還是 B？ (hỏi chọn)　·　A 或是／或者 B (câu kể)',
 e:'Hỏi người khác chọn một trong hai dùng **還是**; câu này đã là câu hỏi, không thêm 嗎.\nTrong câu trần thuật "A hoặc B đều được" dùng **或是／或者** (sách 3 học kỹ).',
 x:[['你要喝茶還是喝咖啡？','Bạn muốn uống trà hay cà phê?','Câu hỏi lựa chọn.'],['你想吃魚還是吃雞？','Bạn muốn ăn cá hay ăn gà?',''],['喝茶或是喝咖啡都可以。','Uống trà hoặc cà phê đều được.','Câu kể dùng 或是.']],
 m:[['你要茶還是咖啡嗎？','你要茶還是咖啡？','Không thêm 嗎.'],['我想喝茶還是咖啡。','我想喝茶或是咖啡。','Câu kể không dùng 還是.']],
 c:'還是 còn nghĩa "vẫn" (他還是不喜歡) và "tốt hơn là" (我們還是走路吧).'});
NP('b2-3',{t:'Lượng từ món ăn, đồ uống',f:'一盤 (đĩa) · 一碗 (bát) · 一瓶 (chai) · 一杯 (cốc, ly) · 一個 (cái) · 一份 (phần, sách 3)',
 e:'Gọi món thường dùng lượng từ chỉ đồ đựng. Câu gọi món ở Đài Loan: 我要一碗牛肉麵, 給我一瓶啤酒, 來一盤炒青菜 (khẩu ngữ: "cho một đĩa…").',
 x:[['我們要一盤炒青菜、一條魚和兩碗飯。','Chúng tôi lấy một đĩa rau xào, một con cá và hai bát cơm.','Cá nguyên con dùng 條.'],['再來一瓶啤酒。','Cho thêm một chai bia.','來 = cho (khẩu ngữ khi gọi món).']],
 m:[['我要一個湯。','我要一碗湯。','"Một bát canh" dùng 碗. Khi gọi món, người Đài Loan cũng nói 一個湯 với nghĩa "một món canh", nhưng muốn nói một bát thì phải là 一碗湯.']],
 c:'Một số món dùng lượng từ riêng: 一條魚, 一隻雞 (một con gà), 一塊蛋糕 (một miếng bánh).'});
TV('聽說',{p:'động từ',m:'nghe nói',u:'Đầu câu hoặc sau chủ ngữ: 聽說這家餐廳很有名. Muốn nói nghe ai nói: 聽 + người + 說.',c:'我聽說|聽朋友說|聽說…很…',x:[['聽說臺灣的小吃很好吃。','Nghe nói đồ ăn vặt Đài Loan rất ngon.']],d:'聽說 = thông tin gián tiếp; 聽見 (sách 4) = nghe thấy âm thanh.',k:'聽 (nghe) + 說 (nói) → nghe người ta nói.'});
TV('青菜',{p:'danh từ',m:'rau xanh',u:'Ở Đài Loan 青菜 là từ thông dụng chỉ rau xanh nói chung trong bữa ăn (炒青菜 = rau xào). 蔬菜 (sách 5) trang trọng hơn, dùng trong văn viết, siêu thị.',c:'炒青菜|吃青菜|燙青菜',x:[['多吃青菜對身體好。','Ăn nhiều rau tốt cho sức khỏe.']],d:'Đại lục 青菜 còn có thể chỉ riêng cải thìa; ở Đài Loan thường là rau nói chung.',k:'青 = màu xanh → rau xanh.'});
TV('辣',{p:'tính từ',m:'cay',u:'Gọi món: 不要辣 (không cay), 小辣 (cay ít), 大辣 (rất cay) — cách nói thường gặp ở quán Đài Loan.',c:'很辣|不辣|怕辣 (sợ cay)',x:[['我不太能吃辣。','Tôi không ăn cay được lắm.']],d:'Các vị: 酸 chua, 甜 ngọt, 苦 đắng (sách 3), 辣 cay, 鹹 mặn.',k:'辣 có 辛 (cay đắng) bên phải.'});
TV('非常',{p:'phó từ',m:'vô cùng, rất',u:'Mạnh hơn 很, dùng trước tính từ và động từ tâm lý: 非常好吃, 非常喜歡.',c:'非常好|非常感謝|非常重要',x:[['這裡的魚非常新鮮。','Cá ở đây vô cùng tươi.']],d:'Không dùng 非常 trong câu 比 (giống 很).',k:'非常 = "phi thường" → hơn hẳn bình thường.'});

CD('b2-4','Quán đồ uống, gọi nước, so sánh bằng');
NP('b2-4',{t:'如果 … 就 …: nếu … thì …',f:'如果 + điều kiện，(chủ ngữ +) 就 + kết quả',
 e:'如果 nêu điều kiện giả định; 就 đứng **sau chủ ngữ** của vế sau, trước động từ. Có thể thêm 的話 ở cuối vế điều kiện: 如果…的話.',
 x:[['如果你不喜歡甜的，就點無糖的。','Nếu bạn không thích ngọt thì gọi loại không đường.','就 trước động từ 點.'],['如果明天下雨的話，我們就不去了。','Nếu mai mưa thì chúng ta không đi nữa.','的話 + 就.']],
 m:[['如果你有時間，就我們去看電影。','如果你有時間，我們就去看電影。','就 đứng sau chủ ngữ 我們.']],
 c:'要是 (sách 3) đồng nghĩa, khẩu ngữ hơn. 只要…就… (sách 1, bài 10 có 只要) = chỉ cần … là ….'});
NP('b2-4',{t:'So sánh bằng: A 跟 B 一樣 (+ tính từ)',f:'A 跟 B 一樣 (+ tính từ)　·　phủ định: A 跟 B 不一樣',
 e:'Diễn tả hai thứ giống nhau, hoặc giống nhau về một mặt nào đó (thêm tính từ sau 一樣).',
 x:[['這杯紅茶跟那杯一樣甜。','Ly hồng trà này ngọt giống ly kia.','一樣 + tính từ.'],['我的想法跟你不一樣。','Suy nghĩ của tôi khác bạn.','Phủ định: 不一樣.']],
 m:[['我跟他一樣高很。','我跟他一樣高。','Không thêm 很.'],['我一樣跟他。','我跟他一樣。','跟 B đứng trước 一樣.']],
 c:'Ba mẫu so sánh: 比 (hơn), 沒有…那麼 (không bằng), 跟…一樣 (bằng).'});
TV('冰',{p:'danh từ; tính từ',m:'đá; lạnh (đồ uống có đá)',u:'Gọi đồ uống ở Đài Loan: 冰的 (lạnh), 熱的 (nóng), 去冰 (bỏ đá), 少冰 (ít đá), 半糖 (nửa đường), 無糖 (không đường). Đây là cách nói rất hay gặp trong đề nghe Band A.',c:'冰紅茶|去冰|少冰|冰塊 (sách 6)',x:[['一杯紅茶，半糖去冰。','Một ly hồng trà, nửa đường, bỏ đá.']],d:'冰 (đá, lạnh) vs 冷 (lạnh — thời tiết, cảm giác).',k:'冰 có hai chấm 冫 (băng) → đá.'});
TV('飲料',{p:'danh từ',m:'đồ uống, nước uống',u:'Chỉ đồ uống nói chung (trà sữa, nước ngọt, nước trái cây). 飲料店 = quán đồ uống, cực kỳ phổ biến ở Đài Loan.',c:'飲料店|買飲料|手搖飲料 (sách 6)',x:[['你要喝什麼飲料？','Bạn muốn uống gì?']],d:'Hán Việt "ẩm liệu": 飲 = uống.',k:'飲 có bộ 食 (ăn uống).'});
TV('就',{p:'phó từ',m:'thì, liền, ngay',u:'Rất đa nghĩa. Ở bài này: nối điều kiện – kết quả (如果…就…). Còn nghĩa "ngay, sớm" (他八點就來了) và "chính là" (這就是我家).',c:'如果…就…|一…就… (sau)|就是',x:[['你餓了就先吃吧。','Bạn đói thì ăn trước đi.']],d:'就 (sớm, nhanh) đối lập 才 (muộn, chậm) — sách 3.',k:'就 đứng sau chủ ngữ, trước động từ.'});
TV('馬上',{p:'phó từ',m:'ngay, lập tức',u:'Đứng trước động từ: 馬上來 (đến ngay). Người bán hàng ở Đài Loan hay nói 馬上來／馬上好.',c:'馬上來|馬上就…',x:[['您的飲料馬上好。','Đồ uống của quý khách sẽ có ngay.']],d:'立刻 (sách 6) đồng nghĩa, hơi trang trọng hơn.',k:'Ngồi trên lưng ngựa (馬上) → đi ngay.'});

CD('b2-5','Mua quần áo, màu sắc, trả tiền');
NP('b2-5',{t:'雖然 … 可是／但是 …: tuy … nhưng …',f:'雖然 + ý 1，可是／但是 + ý 2 (trái ngược)',
 e:'Tiếng Hoa thường dùng **cả hai** liên từ, tiếng Việt có thể bỏ một. 雖然 đứng đầu câu hoặc sau chủ ngữ.',
 x:[['這件外套雖然很好看，可是太貴了。','Áo khoác này tuy đẹp nhưng đắt quá.','雖然 sau chủ ngữ.'],['雖然我最近胖了，但是還能穿這條褲子。','Tuy dạo này tôi béo lên, nhưng vẫn mặc được cái quần này.','']],
 m:[['雖然很貴，所以我不買。','雖然很貴，可是我還是想買。／因為很貴，所以我不買。','雖然 đi với 可是/但是, không đi với 所以.']],
 c:'不過 (sách 3) nhẹ hơn 可是/但是.'});
NP('b2-5',{t:'Tiền và giá: 塊, 元, 毛; 一共',f:'… 塊 (錢) (khẩu ngữ)　·　… 元 (viết)　·　一共 + số tiền',
 e:'Khẩu ngữ nói 塊; giá viết trên bảng hiệu/hóa đơn dùng 元. Đơn vị tiền Đài Loan là 新臺幣 (TWD). 毛 = 1/10 đồng, hiếm dùng.\n一共 = tổng cộng, đứng trước số lượng hoặc động từ.',
 x:[['一共多少錢？——一共八百五十塊。','Tổng cộng bao nhiêu? — Tổng 850 đồng.',''],['這條褲子三百元。','Cái quần này 300 đồng.','Giá ghi trên nhãn.'],['可以刷卡嗎？','Có quẹt thẻ được không?','刷卡 = trả bằng thẻ.']],
 m:[['這件衣服是五百塊錢很貴。','這件衣服五百塊，很貴。','Giá làm vị ngữ trực tiếp, không cần 是.']],
 c:'Số tiền: 一百零五 (105) — có 零 khi giữa có số 0.'});
NP('b2-5',{t:'再 và 又: "lại" ở tương lai và ở quá khứ',f:'再 + V (sẽ làm lại, chưa xảy ra)　·　又 + V + 了 (đã lại xảy ra)',
 e:'再 nói hành động **lặp lại sau này** hoặc "rồi mới": 你再試試看, 吃完飯再走. 又 nói hành động **đã lặp lại**: 他又遲到了.',
 x:[['這件太大了，我再試一件小的。','Cái này to quá, tôi thử thêm một cái nhỏ.','Chưa thử → 再.'],['他昨天來了，今天又來了。','Hôm qua anh ấy đến, hôm nay lại đến.','Đã xảy ra → 又.'],['我們先吃飯，再去逛街。','Mình ăn cơm trước rồi mới đi dạo phố.','先…再… (bài 8).']],
 m:[['明天你又來吧。','明天你再來吧。','Chưa xảy ra dùng 再.']],
 c:'又 trong 又…又… (bài 2) là "vừa…vừa…", nghĩa khác.'});
TV('穿',{p:'động từ',m:'mặc (quần áo), mang (giày)',u:'Dùng cho quần áo, giày, tất: 穿衣服, 穿鞋. Đội mũ, đeo kính dùng 戴 (戴帽子, 戴眼鏡).',c:'穿衣服|穿上|好穿 (dễ mặc)|穿得很漂亮',x:[['今天很冷，多穿一點衣服。','Hôm nay lạnh, mặc thêm áo vào.']],d:'穿 (mặc, mang) vs 戴 (đội, đeo).',k:'穿 = xuyên → luồn tay chân qua.'});
TV('條',{p:'lượng từ',m:'cái, con, sợi (vật dài)',u:'Dùng cho vật dài, mảnh: quần, váy (一條褲子／裙子), cá (一條魚), đường (一條路), sông (一條河).',c:'一條褲子|一條魚|一條路',x:[['我想買一條白色的裙子。','Tôi muốn mua một chiếc váy màu trắng.']],d:'件 (áo), 條 (quần, váy), 雙 (giày).',k:'條 = nhánh dài → vật dài.'});
TV('刷卡',{p:'động từ (ly hợp)',m:'quẹt thẻ (trả bằng thẻ)',u:'Trả tiền bằng thẻ tín dụng: 刷卡 đối lập 付現 (trả tiền mặt). Ở Đài Loan còn hay gặp 悠遊卡 (thẻ giao thông, sách 4) để quẹt khi đi tàu.',c:'可以刷卡嗎|刷信用卡',x:[['這裡可以刷卡嗎？——可以。','Ở đây quẹt thẻ được không? — Được.']],d:'付 (trả tiền) là động từ chung: 付錢, 付房租.',k:'刷 = chải, quẹt.'});
TV('最近',{p:'danh từ thời gian',m:'gần đây, dạo này',u:'Đứng đầu câu hoặc sau chủ ngữ: 你最近好嗎？ Nói về khoảng thời gian gần hiện tại, quá khứ gần hoặc đang diễn ra.',c:'最近怎麼樣|最近很忙',x:[['我最近胖了，衣服都穿不下了。','Dạo này tôi béo lên, quần áo đều mặc không vừa.']],d:'最近 cũng là "gần nhất" (khoảng cách): 最近的捷運站.',k:'最 (nhất) + 近 (gần).'});

CD('b2-6','Chuyển nhà, khoảng cách, đi lại');
NP('b2-6',{t:'A 離 B + 遠／近 và 從 A 到 B',f:'A 離 B 很遠／很近　·　從 A 到 B + 要／得 + thời lượng',
 e:'**離** đo khoảng cách giữa hai điểm (cố định): 我家離學校很近.\n**從…到…** nói điểm xuất phát và điểm đến của một hành trình: 從我家到公司要半個鐘頭.',
 x:[['新家離捷運站很近，走路五分鐘就到了。','Nhà mới cách ga tàu điện rất gần, đi bộ 5 phút là tới.','離 + 很近.'],['從臺北到高雄，坐高鐵要一個半鐘頭。','Từ Đài Bắc đến Cao Hùng đi tàu cao tốc mất một tiếng rưỡi.','從…到… + 要 + thời lượng.']],
 m:[['我家從學校很遠。','我家離學校很遠。','Khoảng cách dùng 離.'],['離我家到公司要十分鐘。','從我家到公司要十分鐘。','Hành trình dùng 從…到….']],
 c:'離開 (bài 8) là động từ "rời khỏi", khác 離 (cách).'});
NP('b2-6',{t:'Thời lượng đứng sau động từ',f:'V + thời lượng　·　V + tân ngữ + V + thời lượng　·　V + thời lượng + (的) + tân ngữ',
 e:'"Làm trong bao lâu" đặt **sau** động từ (khác với thời điểm "lúc nào" đặt trước động từ).\nNếu có tân ngữ: lặp động từ (開車開了一個鐘頭) hoặc đặt thời lượng giữa động từ và tân ngữ (開了一個鐘頭的車).',
 x:[['我每天走路走二十分鐘。','Mỗi ngày tôi đi bộ 20 phút.','Lặp động từ.'],['他游了一個鐘頭的泳。','Anh ấy bơi một tiếng.','游泳 ly hợp: chen thời lượng vào giữa.'],['我等了你半天了！','Tôi đợi bạn nãy giờ rồi!','']],
 m:[['我二十分鐘走路。','我走路走二十分鐘。','Thời lượng sau động từ.']],
 c:'Phân biệt: 我八點開車 (lúc 8 giờ) vs 我開車開了一個鐘頭 (lái 1 tiếng).'});
TV('離',{p:'giới từ',m:'cách (khoảng cách)',u:'A 離 B + 遠／近 hoặc + khoảng cách cụ thể: 學校離這裡兩公里. Cũng dùng cho thời gian: 離考試還有三天 (còn ba ngày nữa là thi).',c:'離…很近|離…多遠|離…還有',x:[['你家離這裡遠不遠？','Nhà bạn cách đây có xa không?']],d:'離 (cách) vs 從 (từ): xem ngữ pháp bài này.',k:'Hán Việt "ly": khoảng cách.'});
TV('鐘頭',{p:'danh từ',m:'tiếng đồng hồ',u:'Đài Loan khẩu ngữ hay nói 鐘頭 = 小時. Dùng với 個: 一個鐘頭, 半個鐘頭.',c:'一個鐘頭|半個鐘頭|幾個鐘頭',x:[['開車要兩個鐘頭。','Lái xe mất hai tiếng.']],d:'點 (giờ, thời điểm) vs 鐘頭／小時 (tiếng, thời lượng): 三點 ≠ 三個鐘頭.',k:'鐘 (đồng hồ) + 頭 → một vòng đồng hồ.'});
TV('搬家',{p:'động từ (ly hợp)',m:'chuyển nhà',u:'搬 = chuyển, khiêng; 搬家 = dọn nhà. Ly hợp: 搬了三次家. Chuyển đến đâu: 搬到 + nơi.',c:'搬到…|搬了家|搬東西',x:[['我下個月要搬到新北市。','Tháng sau tôi chuyển đến Tân Bắc.']],d:'搬 (khiêng vật nặng) vs 拿 (cầm, lấy vật nhẹ).',k:'搬 có bộ 扌 (tay) → khiêng.'});
TV('附近',{p:'danh từ',m:'gần đây, lân cận',u:'Đứng sau danh từ nơi chốn hoặc đứng một mình: 學校附近, 這附近. Thường đi với 有: 附近有超市嗎？',c:'這附近|…附近有…|在附近',x:[['我家附近有一個很大的公園。','Gần nhà tôi có một công viên rất lớn.']],d:'旁邊 (bài 7) = ngay bên cạnh; 附近 = khu vực xung quanh.',k:'附 (bám theo) + 近 (gần).'});

CD('b2-7','Nhà mới, phòng ốc, vị trí');
NP('b2-7',{t:'Từ phương vị và câu tồn tại: 有, 在, 是',f:'Nơi chốn + 有 + vật (có gì ở đâu)　·　Vật + 在 + nơi chốn (vật ở đâu)　·　Nơi chốn + 是 + vật (chỗ đó là gì)',
 e:'Từ phương vị (前面, 後面, 旁邊, 對面, 裡面, 外面, 樓上, 樓下, 左邊, 右邊) đứng sau danh từ: 房子後面, 學校對面.\nBa mẫu: ① 有: giới thiệu cái chưa biết; ② 在: tìm vị trí của cái đã biết; ③ 是: xác định cái duy nhất ở vị trí đó.',
 x:[['客廳旁邊有一個小房間。','Bên cạnh phòng khách có một phòng nhỏ.','Giới thiệu cái mới: 有.'],['廚房在客廳後面。','Bếp ở phía sau phòng khách.','Vật đã biết + 在.'],['我家對面是一家咖啡店。','Đối diện nhà tôi là một quán cà phê.','Xác định: 是.']],
 m:[['在客廳旁邊有一個房間。','客廳旁邊有一個房間。','Câu tồn tại với 有 không cần 在 ở đầu.'],['房間是在樓上。','房間在樓上。','Không cần 是.']],
 c:'Tiếng Việt "trên bàn có sách" giống tiếng Hoa 桌子上有書; chú ý từ phương vị đứng sau danh từ (桌子上), ngược với tiếng Việt (trên bàn).'});
NP('b2-7',{t:'Lời khách sáo khi đến nhà mới',f:'恭喜 (chúc mừng)　·　別客氣／不客氣　·　請進　·　介紹一下',
 e:'Văn hóa Đài Loan: đến thăm nhà mới thường nói 恭喜你搬新家, mang 水果 hoặc 點心 làm quà. Chủ nhà nói 請進, 請坐, 別客氣. Khách cảm ơn: 謝謝, 你太客氣了 (bạn khách sáo quá).',
 x:[['恭喜你搬新家！這是一點水果。','Chúc mừng bạn dọn nhà mới! Đây là chút trái cây.',''],['你太客氣了，請進請進。','Bạn khách sáo quá, mời vào mời vào.','']],
 m:[['我恭喜你。','恭喜你！／恭喜恭喜！','Lời chúc mừng ngắn tự nhiên hơn.']],
 c:'祝 + lời chúc (tương lai: 祝你生日快樂) vs 恭喜 (chúc mừng việc đã đạt được).'});
TV('客氣',{p:'tính từ',m:'khách sáo, lịch sự',u:'Đáp lời cảm ơn: 不客氣 (không có gì). Khi chủ nhà mời: 別客氣 (đừng khách sáo). Khen: 他很客氣 (anh ấy rất lịch sự).',c:'不客氣|別客氣|太客氣了',x:[['謝謝你的禮物！——不客氣。','Cảm ơn quà của bạn! — Không có gì.']],d:'不好意思 (sách 4) = ngại quá, xin lỗi nhẹ.',k:'Đối xử như "khách" → khách sáo.'});
TV('介紹',{p:'động từ; danh từ',m:'giới thiệu',u:'介紹 + người/vật: 我介紹一下 (để tôi giới thiệu). Giới thiệu A cho B: 給 B 介紹 A hoặc 把 A 介紹給 B (sách 3).',c:'自我介紹|介紹一下|介紹給…',x:[['我給你介紹一下，這是我的室友。','Để tôi giới thiệu với bạn, đây là bạn cùng phòng của tôi.']],d:'Không nói *介紹你我的朋友; dùng 給你介紹我的朋友.',k:'Hán Việt "giới thiệu".'});
TV('散步',{p:'động từ (ly hợp)',m:'đi dạo, tản bộ',u:'Ly hợp, không mang tân ngữ: *散步公園 → 在公園散步／去公園散步. Có thể nói 散散步, 散一下步.',c:'去散步|散散步|吃完飯散步',x:[['晚飯以後，我常常去公園散步。','Sau bữa tối tôi thường ra công viên đi dạo.']],d:'散步 (thư giãn) vs 逛街 (dạo phố mua sắm) vs 走路 (đi bộ, phương thức).',k:'散 (tản ra) + 步 (bước) → tản bộ.'});

CD('b2-8','Sinh hoạt hằng ngày, thứ tự việc làm');
NP('b2-8',{t:'先 … 然後／再 …: trước … rồi …',f:'先 + V1，然後 (+ 再) + V2',
 e:'Kể các hành động theo thứ tự. 先 đứng trước động từ đầu tiên. 然後 "sau đó" đứng đầu vế sau; 再 đứng trước động từ thứ hai (thường dùng khi việc chưa xảy ra).',
 x:[['我每天先洗澡，然後吃早飯。','Hằng ngày tôi tắm trước, sau đó ăn sáng.','然後 nối thứ tự.'],['你先做作業，再看電視。','Con làm bài tập trước rồi mới xem TV.','再: việc sẽ làm.'],['我們先去超市，然後再回家。','Mình đi siêu thị trước, rồi về nhà.','然後 + 再.']],
 m:[['我洗澡先，然後吃飯。','我先洗澡，然後吃飯。','先 đứng trước động từ.']],
 c:'以後 "sau khi" gắn với một mốc: 下班以後; 然後 nối chuỗi sự việc.'});
NP('b2-8',{t:'帶 + người/vật + V: mang/dẫn theo để làm gì',f:'帶 + N + 去／來 + (nơi) + V',
 e:'帶 = mang theo, dẫn theo. Hay kết hợp thành chuỗi động từ: 帶狗去散步 (dắt chó đi dạo), 帶朋友來我家玩.',
 x:[['我每天早上帶狗去公園散步。','Sáng nào tôi cũng dắt chó ra công viên đi dạo.',''],['出門別忘了帶手機。','Ra ngoài đừng quên mang điện thoại.','帶 + vật.']],
 m:[['我去散步帶狗。','我帶狗去散步。','帶 đứng trước, mục đích sau.']],
 c:'帶 (mang theo người) vs 拿 (cầm, lấy).'});
TV('洗澡',{p:'động từ (ly hợp)',m:'tắm',u:'Ly hợp: 洗個澡, 洗了澡. Ở Đài Loan nhiều người tắm buổi tối.',c:'洗澡|洗個澡|洗熱水澡',x:[['我回家以後先洗澡。','Về nhà tôi tắm trước.']],d:'洗 + bộ phận: 洗頭 (gội đầu), 洗手, 洗臉.',k:'澡 có bộ 氵 (nước).'});
TV('準備',{p:'động từ; danh từ',m:'chuẩn bị; định (làm gì)',u:'準備 + danh từ: 準備早餐. 準備 + động từ = chuẩn bị, sắp: 我準備出門了. Danh từ: 做準備.',c:'準備好了|準備考試|做好準備',x:[['媽媽在廚房準備晚飯。','Mẹ đang chuẩn bị bữa tối trong bếp.']],d:'打算 (bài 9) = định, dự định (kế hoạch); 準備 = chuẩn bị (hành động cụ thể).',k:'Hán Việt "chuẩn bị".'});
TV('離開',{p:'động từ',m:'rời khỏi, rời đi',u:'Mang tân ngữ nơi chốn hoặc người: 離開家, 離開臺灣, 離開他.',c:'離開家|離開以前',x:[['他八點離開公司。','Anh ấy rời công ty lúc 8 giờ.']],d:'離 (cách) là giới từ; 離開 là động từ.',k:'離 (lìa) + 開 (ra) → rời đi.'});

CD('b2-9','Bị cảm, khám bệnh, sức khỏe');
NP('b2-9',{t:'已經 … 了: đã … rồi',f:'Chủ ngữ + 已經 + V／tính từ + 了',
 e:'已經 nhấn mạnh việc đã xảy ra hoặc trạng thái đã đạt tới, thường đi với 了 ở cuối.',
 x:[['我已經吃藥了。','Tôi đã uống thuốc rồi.',''],['他發燒已經三天了。','Anh ấy sốt đã ba ngày rồi.','已經 + thời lượng + 了.'],['你已經好了嗎？','Bạn đã khỏe rồi à?','']],
 m:[['我已經吃藥。','我已經吃藥了。','Thiếu 了 nghe chưa trọn.']],
 c:'還沒 + V (呢) = vẫn chưa: 我還沒吃藥呢.'});
NP('b2-9',{t:'應該 và 需要',f:'應該 + V (nên)　·　需要 + N／V (cần)',
 e:'應該 đưa ra lời khuyên, nghĩa vụ: 你應該多休息. 需要 nói nhu cầu: 你需要看醫生. Phủ định: 不應該 (không nên), 不需要 = 不用 (không cần).',
 x:[['你感冒了，應該多喝水。','Bạn bị cảm, nên uống nhiều nước.',''],['你需要吃三天的藥。','Bạn cần uống thuốc ba ngày.',''],['不需要住院，回家休息就好。','Không cần nằm viện, về nhà nghỉ là được.','']],
 m:[['你不需要去醫院嗎不？','你需不需要去醫院？','Câu hỏi chính phản: 需不需要.']],
 c:'得 (děi, khẩu ngữ) = phải: 我得去看醫生. Phủ định là 不用, không nói *不得.'});
NP('b2-9',{t:'Nói triệu chứng: bộ phận + 痛／不舒服',f:'Người + bộ phận cơ thể + 痛　·　người + 哪裡不舒服？',
 e:'Câu chủ – vị lồng nhau: 我 (chủ ngữ lớn) + 頭很痛 (vị ngữ là cả một câu nhỏ). Các triệu chứng khác: 發燒 (sốt), 咳嗽 (ho), 流鼻水 (chảy nước mũi).',
 x:[['我頭很痛，也有一點發燒。','Tôi đau đầu, còn hơi sốt.',''],['你哪裡不舒服？——我肚子痛。','Bạn khó chịu ở đâu? — Tôi đau bụng.','']],
 m:[['我痛頭。','我頭痛。','Bộ phận đứng trước 痛.']],
 c:'看醫生 = đi khám; 掛號 (sách 6) = lấy số khám.'});
TV('怎麼',{p:'đại từ nghi vấn',m:'thế nào, làm sao; sao (lại)',u:'① Hỏi cách thức: 怎麼走？ (đi thế nào?). ② Hỏi lý do với ý ngạc nhiên: 你怎麼沒來？ ③ 怎麼了？ = có chuyện gì vậy?',c:'怎麼了|怎麼走|怎麼辦 (sách 6)',x:[['你怎麼了？臉色不太好。','Bạn sao vậy? Sắc mặt không tốt lắm.']],d:'怎麼 (cách thức, ngạc nhiên) vs 為什麼 (hỏi lý do khách quan) vs 怎麼樣 (thế nào, đánh giá).',k:'Ngạc nhiên "sao lại…?" → 怎麼.'});
TV('藥',{p:'danh từ',m:'thuốc',u:'"Uống thuốc" tiếng Hoa nói 吃藥 (ăn thuốc), dùng cho cả thuốc viên lẫn thuốc nước. Nhà thuốc ở Đài Loan: 藥局 hoặc 藥房. Bác sĩ kê thuốc: 開藥.',c:'吃藥|開藥|感冒藥|藥局',x:[['這個藥一天吃三次，飯後吃。','Thuốc này ngày uống ba lần, sau bữa ăn.']],d:'Không nói *喝藥 cho thuốc viên.',k:'藥 = 艹 (cỏ) + 樂: thuốc xưa làm từ thảo mộc.'});
TV('打算',{p:'động từ; danh từ',m:'định, dự định; dự tính',u:'打算 + V: 我打算明年去臺灣. Danh từ: 你有什麼打算？',c:'打算去|有什麼打算|不打算',x:[['你放假打算做什麼？','Nghỉ lễ bạn định làm gì?']],d:'打算 (kế hoạch) vs 想 (muốn, ước) vs 準備 (chuẩn bị làm).',k:'打 + 算 (tính toán) → tính trước.'});
TV('注意',{p:'động từ',m:'chú ý, để ý',u:'注意 + N／câu: 注意身體 (giữ gìn sức khỏe), 注意安全. Lời dặn rất hay dùng.',c:'注意身體|注意安全|請注意',x:[['天氣冷了，你要注意身體。','Trời lạnh rồi, bạn phải giữ gìn sức khỏe.']],d:'小心 (sách 3) = cẩn thận (tránh nguy hiểm trước mắt); 注意 = chú ý chung.',k:'Hán Việt "chú ý".'});

CD('b2-10','Kế hoạch cuối tuần, chợ đêm, trải nghiệm');
NP('b2-10',{t:'V + 過: đã từng (trải nghiệm)',f:'Chủ ngữ + V + 過 + (tân ngữ)　·　phủ định: 沒 (有) + V + 過',
 e:'過 sau động từ nói một **trải nghiệm** đã có trong quá khứ (không quan tâm lúc nào). Phủ định dùng 沒(有), giữ 過.\nHỏi: V過…嗎？／V沒V過？／有沒有V過？',
 x:[['你去過夜市嗎？——去過，去過兩次。','Bạn đã đi chợ đêm chưa? — Đi rồi, đi hai lần.','Số lần đặt sau 過.'],['我沒吃過臭豆腐。','Tôi chưa từng ăn đậu phụ thối.','Phủ định 沒 + V + 過.'],['你有沒有看過這部電影？','Bạn đã xem phim này chưa?','']],
 m:[['我不去過臺灣。','我沒去過臺灣。','Phủ định trải nghiệm dùng 沒.'],['我去過臺灣兩次了去年。','我去年去過兩次臺灣。','Thời gian trước động từ.']],
 c:'V了 (hoàn thành một lần cụ thể) vs V過 (từng có trải nghiệm).'});
NP('b2-10',{t:'約 + người + (thời gian) + V: hẹn ai làm gì',f:'約 + người + V　·　跟 + người + 約 + thời gian／nơi',
 e:'約 = hẹn. Cấu trúc liên động: 約朋友去逛夜市. Danh từ: 有約 (có hẹn).',
 x:[['我約了朋友晚上去逛夜市。','Tôi đã hẹn bạn tối đi dạo chợ đêm.',''],['我們約在捷運站見面吧。','Mình hẹn gặp ở ga tàu điện nhé.','約在 + nơi.']],
 m:[['我約會朋友。','我約朋友。','約會 là danh từ/động từ "hẹn hò", không mang tân ngữ người.']],
 c:'約會 (hẹn hò) ≠ 約 (hẹn nói chung).'});
TV('夜市',{p:'danh từ',m:'chợ đêm',u:'Nét văn hóa nổi bật của Đài Loan: 士林夜市, 饒河夜市… Nơi ăn 小吃, chơi trò chơi, mua đồ rẻ. Đi chợ đêm: 逛夜市.',c:'逛夜市|夜市小吃',x:[['來臺灣一定要去逛夜市。','Đến Đài Loan nhất định phải đi chợ đêm.']],d:'市場 (sách 4) = chợ (ban ngày, mua thực phẩm).',k:'夜 (đêm) + 市 (chợ).'});
TV('小吃',{p:'danh từ',m:'món ăn vặt, đồ ăn đường phố',u:'Chỉ các món ăn nhỏ, rẻ: 蚵仔煎, 雞排, 臭豆腐… Đề nghe Band A rất hay nói về 夜市小吃.',c:'臺灣小吃|吃小吃',x:[['這家店的小吃又便宜又好吃。','Đồ ăn vặt quán này vừa rẻ vừa ngon.']],d:'點心 (bài 7) = điểm tâm, bánh ăn kèm trà; 小吃 = món ăn đường phố.',k:'小 + 吃 → ăn chút chút.'});
TV('機會',{p:'danh từ',m:'cơ hội, dịp',u:'有機會 + V (có dịp làm gì): 有機會我一定去. 這是一個好機會.',c:'有機會|好機會|沒機會',x:[['在臺灣學中文，練習的機會很多。','Học tiếng Hoa ở Đài Loan có nhiều cơ hội luyện tập.']],d:'Hán Việt "cơ hội".',k:'Hán Việt "cơ hội".'});
TV('有意思',{p:'tính từ',m:'thú vị, hay',u:'Khen sự việc, sách, phim: 這本書很有意思. Phủ định: 沒有意思／沒意思 (chán).',c:'很有意思|沒意思',x:[['夜市很有意思，什麼都有。','Chợ đêm rất thú vị, cái gì cũng có.']],d:'有趣 (sách 3) đồng nghĩa, hơi văn viết. 意思 một mình = "ý nghĩa": 這是什麼意思？',k:'有 + 意思 (ý vị) → có ý vị, thú vị.'});
