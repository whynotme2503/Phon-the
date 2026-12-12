/* ===== Band C (流利級) · ngữ pháp và ghi chú từ vựng =====
   Band C không có giáo trình trong dự án, chỉ có bảng từ TOCFL 流利級 (C1–C9 trong words.js). Vì vậy các điểm
   ngữ pháp dưới đây KHÔNG phải danh sách ngữ pháp chính thức của TOCFL: Claude chọn những hư từ, liên từ và
   khung câu văn viết CÓ TRONG bảng từ 流利級, rồi giải thích cách dùng. Mỗi điểm gắn vào phần bài (C{n}-{phần})
   chứa từ đó, theo cách app chia bảng từ thành phần ~50 từ. Ví dụ do Claude viết, không trích từ đề thi.
   Một số nghĩa tiếng Việt trong bảng từ (words.js) chưa sát (ví dụ 凡是, 未免, 以至, 予以, 均); ghi chú dưới đây
   nêu nghĩa đúng, còn words.js giữ nguyên theo quy định của dự án. */

/* ---------- C1 ---------- */
NP('C1-3',{t:'不禁, 不料, 不惜, 不妨: bốn phó từ bắt đầu bằng 不',f:'不禁 + V (không kìm được)　·　…，不料 + kết quả bất ngờ　·　不惜 + (代價／V) (không tiếc)　·　不妨 + V (cứ thử …)',
 e:'Bốn từ cùng chữ 不 nhưng nghĩa khác hẳn, đều thuộc văn viết.\n**不禁**: phản ứng tự nhiên, không kìm được (cười, khóc, nhớ, lo). Chủ ngữ là người, động từ sau thường là cảm xúc.\n**不料**: "không ngờ", đứng đầu vế sau, nói kết quả trái dự tính (thường là chuyện không hay).\n**不惜**: sẵn sàng trả giá (tiền, thời gian, sức khỏe) để đạt mục đích.\n**不妨**: lời khuyên nhẹ nhàng "cứ … thử xem, không hại gì".',
 x:[['看到孩子們的表演，台下的家長不禁笑了起來。','Xem các cháu biểu diễn, phụ huynh bên dưới không nhịn được cười.','不禁 + 笑了起來: phản ứng tự nhiên.'],['原本以為比賽穩贏，不料最後五分鐘被對手連進兩球。','Cứ tưởng chắc thắng, không ngờ năm phút cuối bị đối thủ ghi liền hai bàn.','不料 mở đầu vế kết quả bất ngờ.'],['為了救孩子，他不惜賣掉房子。','Để cứu con, anh ấy không tiếc bán cả nhà.','不惜 + V: chấp nhận cái giá lớn.'],['如果你對這份工作有興趣，不妨先去面試看看。','Nếu bạn thấy hứng thú với công việc này thì cứ đi phỏng vấn thử xem.','不妨 + V + 看看: gợi ý.']],
 m:[['我不禁去超市買菜。','我忍不住又去超市買了零食。／我順便去超市買菜。','不禁 chỉ dùng cho phản ứng tự phát (cảm xúc), không dùng cho hành động có chủ đích.'],['不料他是我的老師。','沒想到他是我的老師。／我以為他是學生，不料他是我的老師。','不料 cần vế trước nêu dự tính; câu đứng một mình nên dùng 沒想到.']],
 c:'不禁 ≈ 忍不住 (khẩu ngữ) · 不料 ≈ 沒想到 · 不惜 ≈ 捨得 (nhưng mạnh hơn) · 不妨 ≈ 可以試試.'});
NP('C1-4',{t:'不至於: không đến mức …',f:'(還／總)不至於 + V／Adj／小句',
 e:'Người nói đánh giá một tình huống chưa tệ (hoặc chưa nghiêm trọng) đến mức nào đó. Thường đi với 還, 總, 也.\nDạng hỏi lại 至於嗎？ trong khẩu ngữ = "có cần phải đến mức đó không?".\nTừ gần nghĩa 不致(於) trang trọng hơn, thường nói kết quả khách quan.',
 x:[['他只是感冒，還不至於要住院。','Anh ấy chỉ bị cảm, chưa đến mức phải nằm viện.','還不至於 + V.'],['雖然預算少了一點，總不至於辦不成活動。','Tuy ngân sách hơi ít, nhưng cũng không đến mức không tổ chức được.','總不至於 + kết quả xấu.'],['只是遲到五分鐘，至於這麼生氣嗎？','Chỉ trễ năm phút, có cần giận đến thế không?','至於…嗎: câu hỏi tu từ khẩu ngữ.']],
 m:[['他不至於很聰明。','他不見得很聰明。','不至於 dùng để phủ nhận mức độ của điều xấu, không dùng để nghi ngờ điều tốt.']],
 c:'不至於 (chưa đến mức) khác 未必／不見得 (chưa chắc). 至於 làm liên từ (còn về) là cách dùng khác, học ở Band B.'});
NP('C1-6',{t:'處於: đang ở (trong trạng thái, giai đoạn, vị trí)',f:'主語 + 處於 + (…的) 階段／狀態／地位／環境／位置',
 e:'處於 là động từ văn viết, tân ngữ là danh từ trừu tượng chỉ tình trạng, không dùng cho địa điểm cụ thể hằng ngày (dùng 在).\nThường gặp: 處於…階段 (giai đoạn), 處於…狀態 (trạng thái), 處於領先地位 (vị trí dẫn đầu), 處於劣勢 (thế bất lợi).',
 x:[['這項計畫目前還處於研究階段。','Dự án này hiện vẫn đang ở giai đoạn nghiên cứu.','處於 + 階段.'],['病人仍處於昏迷狀態。','Bệnh nhân vẫn đang trong tình trạng hôn mê.','處於 + 狀態.'],['這家公司在市場上一直處於領先地位。','Công ty này luôn ở vị trí dẫn đầu thị trường.','處於 + 地位.']],
 m:[['我現在處於圖書館。','我現在在圖書館。','Địa điểm cụ thể dùng 在; 處於 đi với trạng thái, giai đoạn.']],
 c:'處於 (trạng thái) · 位於 (vị trí địa lý: 位於台北市中心) · 在 (khẩu ngữ, dùng chung).'});

/* ---------- C2 ---------- */
NP('C2-1',{t:'從而: từ đó, nhờ vậy mà (văn viết)',f:'(措施／方法)，從而 + (達到／提高／減少…) 結果',
 e:'從而 nối hai vế cùng chủ ngữ: vế đầu là biện pháp hoặc nguyên nhân, vế sau là kết quả hay mục đích đạt được nhờ biện pháp đó.\nĐứng đầu vế sau, sau dấu phẩy; vế sau thường không lặp lại chủ ngữ. Chủ yếu dùng trong văn bản, báo cáo.',
 x:[['政府提供補助，鼓勵民眾換購節能家電，從而減少用電量。','Chính phủ trợ giá, khuyến khích người dân đổi sang thiết bị tiết kiệm điện, nhờ đó giảm lượng điện tiêu thụ.','Biện pháp → 從而 → kết quả.'],['透過大量閱讀，他擴大了詞彙量，從而提高了寫作能力。','Nhờ đọc nhiều, anh ấy mở rộng vốn từ, từ đó nâng cao khả năng viết.','Chủ ngữ chung 他.']],
 m:[['因為下雨，從而比賽取消了。','因為下雨，所以比賽取消了。','從而 không dùng cho quan hệ nhân quả tự nhiên thông thường; nó nói kết quả có được nhờ một biện pháp, cách làm.']],
 c:'從而 (nhờ biện pháp → kết quả) · 進而 (tiến thêm một bước, C4-3) · 因此 (nhân quả chung).'});
NP('C2-2',{t:'導致 và 到頭來: dẫn đến / rốt cuộc',f:'A 導致 B (B thường là kết quả xấu)　·　…，到頭來 + 結果 (thường đáng tiếc)',
 e:'**導致** là động từ văn viết, chủ ngữ là nguyên nhân, tân ngữ là kết quả, phần lớn là kết quả tiêu cực (問題, 失敗, 事故, 損失).\n**到頭來** là phó từ, gần khẩu ngữ, nghĩa "rốt cuộc, đến cuối cùng", thường dùng khi kết quả trái với công sức bỏ ra.',
 x:[['長期睡眠不足可能導致記憶力下降。','Thiếu ngủ kéo dài có thể dẫn đến suy giảm trí nhớ.','導致 + kết quả xấu.'],['他拚命賺錢，到頭來卻沒時間陪家人。','Anh ấy liều mạng kiếm tiền, rốt cuộc lại không có thời gian ở bên gia đình.','到頭來 + 卻: kết quả đáng tiếc.']],
 m:[['努力讀書導致他考上了大學。','努力讀書使他考上了大學。','Kết quả tốt không dùng 導致; dùng 使／讓／幫助.']],
 c:'導致 (văn viết, kết quả xấu) · 造成 (gây ra, kết quả xấu, tân ngữ thường là 影響／損失) · 引起 (gây ra, khơi lên: 引起注意) · 使 (khiến, trung tính).'});
NP('C2-4',{t:'就／對 … 而言: xét về …, đối với …',f:'就 + phương diện + 而言，…　·　對 + người／đối tượng + 而言，…',
 e:'而言 đứng cuối khung, cả cụm đặt ở đầu câu để giới hạn phạm vi nhận xét.\n**就…而言**: xét về mặt (一般, 整體, 價格, 技術…).\n**對…而言**: đối với (ai đó) = 對…來說 nhưng trang trọng hơn.',
 x:[['就價格而言，這款手機很有競爭力。','Xét về giá, chiếc điện thoại này rất có sức cạnh tranh.','就 + 價格 + 而言.'],['對剛畢業的學生而言，經驗比薪水更重要。','Đối với sinh viên mới ra trường, kinh nghiệm quan trọng hơn lương.','對 + người + 而言.'],['一般而言，冬天的機票比較便宜。','Nói chung, vé máy bay mùa đông rẻ hơn.','一般而言 là cụm cố định, bỏ 就.']],
 m:[['對我而言說，這不重要。','對我而言，這不重要。／對我來說，這不重要。','而言 đã có nghĩa "nói", không thêm 說.']],
 c:'對…而言 (văn viết) = 對…來說 (khẩu ngữ). 就…而言 = 從…來看 (nhìn từ góc độ …).'});
NP('C2-4',{t:'多虧: may nhờ có …',f:'多虧(了) + người／việc，(才／不然)…',
 e:'多虧 bày tỏ biết ơn hoặc may mắn: nhờ có ai/điều gì mà tránh được điều xấu hoặc đạt được điều tốt. Vế sau hay có 才 (mới) hoặc 不然／要不然 (nếu không thì).\nKhẩu ngữ đôi khi dùng mỉa mai: 多虧你提醒，我才更緊張了 (nhờ ơn anh nhắc mà tôi càng run).',
 x:[['多虧鄰居及時報警，火才沒有燒到隔壁。','May nhờ hàng xóm báo cảnh sát kịp thời, lửa mới không cháy sang nhà bên.','多虧 + 才.'],['多虧了你的幫忙，不然我一個人搬不完。','May mà có bạn giúp, không thì một mình tôi dọn không xong.','多虧了 + 不然.']],
 m:[['多虧下大雨，比賽取消了，大家都很失望。','因為下大雨，比賽取消了，大家都很失望。','多虧 dùng cho kết quả may mắn, không dùng cho kết quả đáng tiếc.']],
 c:'多虧 ≈ 幸虧／幸好 (may mà). 多虧 thường có người/điều được cảm ơn ngay sau; 幸好 có thể đứng một mình đầu câu.'});
NP('C2-5',{t:'凡是 … 都 …: hễ là … đều …',f:'凡(是) + danh từ／cụm danh từ，(主語) + 都／一律／皆 + …',
 e:'凡是 nêu toàn bộ một nhóm không trừ ai, vế sau bắt buộc có 都 (hoặc 一律, 皆, 均 trong văn viết). Thường dùng trong quy định, thông báo.\nLưu ý: nghĩa "bình thường, tầm thường" ghi trong bảng từ là nghĩa khác của chữ 凡 (平凡); trong ngữ pháp, 凡是 = "hễ là, tất cả những …".',
 x:[['凡是年滿十八歲的公民，都有投票權。','Hễ là công dân đủ mười tám tuổi đều có quyền bỏ phiếu.','凡是 + cụm danh từ + 都.'],['凡是參加活動的人，一律可以獲得紀念品。','Tất cả người tham gia hoạt động đều được nhận quà lưu niệm.','凡是 + 一律.'],['凡是他答應的事，從來沒有做不到的。','Phàm việc gì anh ấy đã hứa, chưa bao giờ không làm được.','都 được thay bằng phủ định toàn bộ 從來沒有.']],
 m:[['凡是學生可以免費入場。','凡是學生都可以免費入場。','Thiếu 都 ở vế sau.']],
 c:'凡是…都 (văn viết, mang tính quy định) · 只要是…都 (khẩu ngữ) · 所有的…都 (trung tính).'});
NP('C2-5',{t:'反之: ngược lại',f:'A 情況 + 結果 1。反之，(非 A 情況)，結果 2。',
 e:'反之 đứng đầu câu hoặc vế sau, nối hai tình huống trái ngược nhau để so sánh kết quả. Thường dùng trong văn nghị luận, báo cáo.',
 x:[['運動能讓人精神變好；反之，長時間坐著不動則容易疲倦。','Vận động giúp tinh thần tốt hơn; ngược lại, ngồi yên lâu thì dễ mệt.','反之 + 則.'],['價格降低，需求通常會增加，反之亦然。','Giá giảm thì nhu cầu thường tăng, ngược lại cũng vậy.','反之亦然 = điều ngược lại cũng đúng.']],
 m:[['我喜歡咖啡，反之他喜歡茶。','我喜歡咖啡，而他喜歡茶。','Chỉ nêu hai sở thích khác nhau dùng 而; 反之 cần hai điều kiện trái ngược dẫn tới kết quả trái ngược.']],
 c:'反之 (ngược lại, so sánh điều kiện) · 相反地 (khẩu ngữ hơn) · 而 (đối lập đơn giản).'});

/* ---------- C3 ---------- */
NP('C3-2',{t:'固然 … 但(是) …: đúng là … nhưng …',f:'A 固然 + 肯定的評價，但(是)／可是／不過 + B (quan trọng hơn)',
 e:'固然 thừa nhận một điểm là đúng, rồi chuyển sang điểm người nói thấy quan trọng hơn. 固然 đứng sau chủ ngữ.\nDạng thứ hai 固然…，也… thừa nhận cả hai đều được: 坐捷運固然方便，騎車也不錯.',
 x:[['薪水固然重要，但工作環境也不能忽視。','Lương đúng là quan trọng, nhưng môi trường làm việc cũng không thể xem nhẹ.','固然 + 但.'],['這個方法固然有效，可是成本太高。','Cách này hiệu quả thật, nhưng chi phí quá cao.','Thừa nhận ưu điểm, nhấn mạnh nhược điểm.'],['去國外留學固然好，在國內讀書也有很多機會。','Đi du học tất nhiên là tốt, học trong nước cũng có nhiều cơ hội.','固然…也…: cả hai đều được.']],
 m:[['固然他很努力，但是成績不好。','他固然很努力，但是成績不理想。','固然 thường đứng sau chủ ngữ, không đặt đầu câu như 雖然.']],
 c:'固然 (thừa nhận rồi chuyển ý) khác 雖然 (chỉ nhượng bộ): sau 固然 là đánh giá "đúng, tốt" mà người nói thừa nhận.'});
NP('C3-4',{t:'毫不 và 絲毫: không một chút nào',f:'毫不 + động từ／tính từ hai âm tiết　·　絲毫 + 不／沒有 + V　·　沒有絲毫的 + danh từ',
 e:'Hai từ nhấn mạnh phủ định tuyệt đối, văn viết.\n**毫不** đi liền với từ hai âm tiết: 毫不猶豫, 毫不在乎, 毫不客氣, 毫不相關.\n**絲毫** (nghĩa gốc: sợi tơ, chút xíu) đứng trước 不／沒有 hoặc làm định ngữ trong 沒有絲毫的…. (絲毫 nằm ở phần C7-1.)',
 x:[['聽到要出國比賽，她毫不猶豫地答應了。','Nghe nói được ra nước ngoài thi đấu, cô ấy đồng ý không chút do dự.','毫不 + 猶豫 + 地.'],['他對別人的批評毫不在乎。','Anh ấy hoàn toàn không để tâm đến lời phê bình của người khác.','毫不 + 在乎.'],['面對困難，他絲毫沒有放棄的念頭。','Trước khó khăn, anh ấy không hề có ý định bỏ cuộc.','絲毫 + 沒有.']],
 m:[['他毫不怕。','他毫不害怕。／他一點也不怕。','毫不 cần từ hai âm tiết phía sau.']],
 c:'毫不 = 一點也不 (khẩu ngữ). 毫無 + danh từ (毫無問題, 毫無意義) là dạng đi với danh từ.'});
NP('C3-6',{t:'即: tức là; lập tức (văn viết)',f:'A，即 B (giải thích)　·　一 + V1 + 即 + V2　·　即日起／即將',
 e:'Hai nghĩa chính:\n(1) **即 = 就是**, giải thích hoặc nói lại cho rõ: 下週一，即五月二日….\n(2) **即 = 立刻／就**, chỉ thời gian ngay sau: 一點即通 (chỉ một chút là hiểu), 即日起 (kể từ hôm nay), 即將 (sắp sửa).',
 x:[['會議訂在下週一，即五月二日舉行。','Cuộc họp định vào thứ Hai tuần sau, tức ngày 2 tháng 5.','即 = 就是.'],['本店即日起延長營業時間。','Kể từ hôm nay cửa hàng kéo dài giờ mở cửa.','即日起.'],['這孩子很聰明，一學即會。','Đứa trẻ này rất thông minh, học là biết ngay.','一…即… = 一…就….']],
 m:[['我即是學生。','我是學生。','Câu khẳng định đơn giản dùng 是; 即 chỉ dùng để giải thích, nói lại.']],
 c:'即 (văn viết) ≈ 就是／就. Phân biệt 即使 (dù cho) là từ khác, không phải 即 + 使.'});

/* ---------- C4 ---------- */
NP('C4-1',{t:'假使, 假若, 倘若: nếu (văn viết)',f:'假使／假若／倘若 + 條件 (的話)，(主語) + 就／則／便 + 結果',
 e:'Ba liên từ giả định trang trọng, tương đương 如果. Vế sau thường dùng 就, hoặc 則／便 trong văn viết.\n倘若 trang trọng nhất, hay gặp trong văn bản, thông báo; 假使, 假若 gặp trong văn nghị luận. (倘若 nằm ở phần C7-2.)',
 x:[['假使明天下雨，比賽就延期舉行。','Giả sử mai mưa thì trận đấu sẽ hoãn.','假使 + 就.'],['倘若有任何問題，請隨時與我們聯絡。','Nếu có bất kỳ vấn đề gì, xin liên hệ chúng tôi bất cứ lúc nào.','倘若 trong thông báo.'],['假若當初多聽父母的話，他今天也許不會後悔。','Nếu ngày đó chịu nghe lời bố mẹ hơn, hôm nay có lẽ anh ấy không phải hối hận.','Giả định trái với quá khứ.']],
 m:[['倘若你有空嗎？','你有空嗎？倘若有空，一起去吧。','倘若 mở một vế điều kiện, không dùng trong câu hỏi đơn.']],
 c:'如果／要是 (khẩu ngữ) · 假如 (trung tính) · 假使／假若／倘若 (văn viết) · 萬一 (lỡ như, điều không mong muốn).'});
NP('C4-2',{t:'屆時: đến lúc đó',f:'(thời điểm tương lai đã định) …，屆時 + 將／會 + …',
 e:'屆時 chỉ một thời điểm trong tương lai đã được nhắc trước đó (ngày khai mạc, buổi lễ…). Dùng nhiều trong thông báo, tin tức. Không dùng cho quá khứ.',
 x:[['新館預計明年三月開幕，屆時將免費開放參觀。','Bảo tàng mới dự kiến khai trương tháng 3 năm sau, đến lúc đó sẽ mở cửa miễn phí.','屆時 = 到那時.'],['典禮下午兩點開始，屆時請準時入座。','Buổi lễ bắt đầu lúc 2 giờ chiều, đến lúc đó xin vào chỗ đúng giờ.','Dùng trong thông báo.']],
 m:[['去年我去台灣，屆時天氣很熱。','去年我去台灣，當時天氣很熱。','Quá khứ dùng 當時; 屆時 chỉ tương lai.']],
 c:'屆時 (đến lúc đó, tương lai) · 當時 (lúc đó, quá khứ) · 到時候 (khẩu ngữ của 屆時).'});
NP('C4-3',{t:'進而: rồi tiến thêm một bước',f:'A (bước 1)，進而 + B (bước tiếp theo, cao hơn)',
 e:'進而 nối hai hành động theo trình tự, bước sau đi xa hơn bước trước (từ hiểu → yêu thích, từ địa phương → toàn quốc). Văn viết.',
 x:[['他先從翻譯小說開始，進而自己創作。','Anh ấy bắt đầu từ dịch tiểu thuyết, rồi tiến tới tự sáng tác.','Bước 1 → bước cao hơn.'],['我們希望讓學生認識在地文化，進而愛護自己的家鄉。','Chúng tôi mong học sinh hiểu văn hóa địa phương, từ đó yêu quý quê hương mình.','進而 nói bước phát triển tiếp theo.']],
 m:[['他生病了，進而沒來上班。','他生病了，因此沒來上班。','進而 không nói nhân quả; nó nói bước tiếp theo theo chiều tăng tiến.']],
 c:'進而 (tiến thêm bước nữa) · 從而 (nhờ đó đạt kết quả, C2-1) · 甚至 (thậm chí, nhấn mạnh mức cao).'});
NP('C4-4',{t:'皆, 均: đều (văn viết của 都)',f:'主語 + 皆／均 + V／Adj',
 e:'皆 và 均 đều là phó từ "đều, tất cả", dùng trong văn bản, thông báo, thành ngữ. 皆 nằm ở phần C4-2, 均 ở phần C4-4.\n皆 hay gặp trong thành ngữ: 人人皆知 (ai cũng biết), 比比皆是 (đâu đâu cũng có), 皆大歡喜 (ai nấy đều vui).\n均 ngoài nghĩa "đều" còn có nghĩa "đều nhau, bình quân" (平均, 均勻, 均衡).',
 x:[['本館展品均為私人收藏。','Hiện vật của bảo tàng đều thuộc sưu tập tư nhân.','均 + 為 (= 都是).'],['參加者皆須事先報名。','Người tham gia đều phải đăng ký trước.','皆 + 須.'],['這件事早已人人皆知。','Chuyện này từ lâu ai cũng biết.','Thành ngữ 人人皆知.']],
 m:[['我們均去看電影吧。','我們都去看電影吧。','皆／均 là văn viết, không dùng trong lời rủ rê khẩu ngữ.']],
 c:'都 (khẩu ngữ) · 皆／均 (văn viết) · 一律 (đồng loạt, nhấn mạnh không phân biệt, C8-4).'});
NP('C4-5',{t:'可見: có thể thấy (rút ra kết luận)',f:'事實／證據，可見 + 結論',
 e:'可見 đứng đầu vế sau, rút ra kết luận từ sự thật nêu trước. Dạng mạnh hơn: 由此可見 (từ đó có thể thấy).',
 x:[['這家店每天都大排長龍，可見東西一定很好吃。','Quán này ngày nào cũng xếp hàng dài, có thể thấy đồ ăn chắc chắn rất ngon.','Sự thật → 可見 → kết luận.'],['他連週末都在加班，可見工作壓力有多大。','Cuối tuần anh ấy cũng tăng ca, đủ thấy áp lực công việc lớn thế nào.','可見 + 有多 + Adj.']],
 m:[['我可見他在公園跑步。','我看見他在公園跑步。','可見 là "có thể thấy (suy ra)", không phải "nhìn thấy" bằng mắt.']],
 c:'可見 (suy ra kết luận) · 看見 (nhìn thấy) · 顯然 (rõ ràng là).'});

/* ---------- C5 ---------- */
NP('C5-4',{t:'難免 và 不免: khó tránh khỏi',f:'難免 + (會／要) + V　·　…是難免的　·　不免 + (有些／有點) + 心理反應',
 e:'**難免** vừa là phó từ vừa là tính từ: 第一次上台難免會緊張 / 犯錯是難免的. Nói điều xảy ra là bình thường, có thể thông cảm.\n**不免** chỉ là phó từ, thường nói phản ứng tâm lý tự nhiên trước một hoàn cảnh: 不免有些擔心. Không làm vị ngữ (không nói 是不免的). (不免 nằm ở phần C1-3.)',
 x:[['新手開車，難免會緊張。','Người mới lái xe khó tránh khỏi căng thẳng.','難免 + 會 + V.'],['人非聖賢，犯錯是難免的。','Con người đâu phải thánh hiền, mắc lỗi là khó tránh.','難免 làm vị ngữ.'],['孩子第一次出國，媽媽不免有些擔心。','Con lần đầu ra nước ngoài, mẹ không khỏi có chút lo lắng.','不免 + 有些 + cảm xúc.']],
 m:[['這種錯誤是不免的。','這種錯誤是難免的。','不免 không làm vị ngữ trong 是…的.']],
 c:'Xem thêm mục phân biệt 未必／未免／不免／難免 ở phần C7-5.'});
NP('C5-4',{t:'乃(是): là (văn viết, nhấn mạnh)',f:'A + 乃(是) + B',
 e:'乃 và 乃是 là dạng văn viết trang trọng của 是, dùng để khẳng định, nhấn mạnh tính chất: 失敗乃成功之母 (thất bại là mẹ thành công). Gặp trong văn nghị luận, diễn văn, châm ngôn.\nNghĩa "vì vậy, bèn" (乃 trong văn ngôn) ít gặp trong tiếng hiện đại.',
 x:[['健康乃是人生最大的財富。','Sức khỏe là tài sản lớn nhất của đời người.','乃是 = 是, nhấn mạnh.'],['失敗乃成功之母。','Thất bại là mẹ của thành công.','Châm ngôn quen thuộc.']],
 m:[['我乃學生。','我是學生。','Câu giới thiệu thông thường không dùng 乃; nghe rất cổ và kịch.']],
 c:'是 (thông thường) · 乃(是) (văn viết, nhấn mạnh) · 為 (văn viết, 均為／即為).'});

/* ---------- C6 ---------- */
NP('C6-1',{t:'且: và, hơn nữa (văn viết); 既 … 且 …',f:'Adj1 + 且 + Adj2　·　既 + A + 且 + B　·　…，且 + vế bổ sung',
 e:'且 là liên từ văn viết, nghĩa giống 而且: nối hai tính chất cùng chiều hoặc bổ sung thêm ý.\nKhung 既…且… (vừa … lại …) trang trọng hơn 又…又….\n且 cũng có trong 而且, 並且, 況且 (huống chi).',
 x:[['這款手機輕巧且耐用。','Chiếc điện thoại này nhỏ gọn và bền.','Adj + 且 + Adj.'],['這份工作既穩定且待遇好。','Công việc này vừa ổn định lại vừa đãi ngộ tốt.','既…且….'],['申請人須年滿二十歲，且具備相關經驗。','Người nộp đơn phải đủ 20 tuổi, đồng thời có kinh nghiệm liên quan.','且 bổ sung điều kiện trong văn bản.']],
 m:[['我且他都是學生。','我和他都是學生。','且 nối tính chất hoặc vế câu, không nối hai danh từ.']],
 c:'和／跟 (nối danh từ) · 又…又… (khẩu ngữ) · 既…且… / 既…又… (văn viết) · 而且 (hơn nữa).'});
NP('C6-1',{t:'恰恰 và 恰好: đúng là; vừa khéo',f:'恰恰 + (是／相反／說明…)　·　恰好 + V／số lượng',
 e:'**恰恰**: nhấn mạnh "chính là, đúng là", thường dùng khi sự thật trái với suy nghĩ thông thường: 恰恰相反 (hoàn toàn ngược lại).\n**恰好**: "vừa khéo, vừa đúng" (thời điểm, số lượng trùng hợp): 恰好遇到, 恰好一百元.',
 x:[['很多人以為他很冷淡，事實恰恰相反。','Nhiều người tưởng anh ấy lạnh lùng, sự thật hoàn toàn ngược lại.','恰恰相反: cụm cố định.'],['他最擔心的，恰恰是自己最不擅長的部分。','Điều anh ấy lo nhất lại chính là phần anh ấy kém nhất.','恰恰是: nhấn mạnh.'],['我到車站時，公車恰好來了。','Tôi vừa đến bến thì xe buýt cũng vừa tới.','恰好: trùng hợp.']],
 m:[['你的鞋子恰恰合適。','你的鞋子恰好合適。／你的鞋子剛好合適。','"Vừa vặn" dùng 恰好／剛好; 恰恰 dùng để nhấn mạnh, không chỉ mức độ vừa vặn.']],
 c:'恰好 ≈ 剛好／正好 (khẩu ngữ) · 恰恰 ≈ 正是 (nhấn mạnh).'});
NP('C6-6',{t:'勢必: tất yếu sẽ',f:'(根據情況) + 勢必 + (會／將) + V',
 e:'勢必 là phó từ văn viết: dựa vào xu thế hiện tại mà suy đoán kết quả gần như chắc chắn xảy ra. Hay dùng trong phân tích, báo chí.',
 x:[['人口持續老化，勢必會增加醫療支出。','Dân số tiếp tục già hóa, tất yếu sẽ làm tăng chi tiêu y tế.','Xu thế → 勢必 → kết quả.'],['油價上漲，勢必影響運輸成本。','Giá dầu tăng ắt sẽ ảnh hưởng chi phí vận tải.','勢必 + V.']],
 m:[['我勢必明天去你家。','我明天一定去你家。','Lời hứa, quyết tâm cá nhân dùng 一定; 勢必 là suy đoán khách quan theo xu thế.']],
 c:'一定 (khẩu ngữ, cả quyết tâm lẫn suy đoán) · 必然 (tất nhiên, khách quan, C1-3) · 勢必 (theo xu thế ắt sẽ).'});
NP('C6-6',{t:'視 … 為 …: coi … là …',f:'把／將 + A + 視為 + B　·　A + 被 + 視為 + B',
 e:'視為 là dạng văn viết của 看作／當作. Thường dùng với 把／將, hoặc ở bị động 被視為 (được xem là).',
 x:[['許多人把這部電影視為經典。','Nhiều người coi bộ phim này là kinh điển.','把 A 視為 B.'],['逾期未繳費者，將視為自動放棄。','Người quá hạn không nộp phí sẽ được xem là tự động từ bỏ.','Văn bản quy định, chủ ngữ ẩn.'],['他被視為最有希望奪冠的選手。','Anh ấy được xem là tuyển thủ có hy vọng vô địch nhất.','被視為.']],
 m:[['我視他朋友。','我把他視為朋友。','視為 cần có 為 và thường có 把／將 đưa tân ngữ lên trước.']],
 c:'當作／看作 (khẩu ngữ) · 視為 (văn viết) · 稱為 (gọi là).'});

/* ---------- C7 ---------- */
NP('C7-2',{t:'雖說 … 但(是) …: tuy nói là …',f:'雖說 + A，但(是)／可是／還是 + B',
 e:'雖說 = 雖然說, mức trang trọng trung bình, dùng cả khi nói. Thường thừa nhận một ý kiến phổ biến hoặc sự thật, rồi đưa ra hạn chế.',
 x:[['雖說已經入春了，早晚還是很冷。','Tuy nói là đã vào xuân, sáng tối vẫn rất lạnh.','雖說 + 還是.'],['雖說他是新人，但做事很有經驗。','Tuy là người mới, nhưng anh ấy làm việc rất có kinh nghiệm.','雖說 + 但.']],
 m:[['雖說下雨，所以我沒去。','雖說下雨，我還是去了。','Vế sau 雖說 phải là chuyển ý (但／還是), không dùng 所以.']],
 c:'雖然 (chuẩn) · 雖說 (thêm sắc thái "người ta nói vậy") · 儘管 (dù cho, văn viết).'});
NP('C7-2',{t:'隨即 và 隨後: ngay sau đó / sau đó',f:'A 發生，隨即 + B (ngay lập tức)　·　隨後 + B (tiếp theo, có thể cách một khoảng)',
 e:'**隨即** nhấn mạnh hành động sau xảy ra ngay lập tức, gần như không có khoảng cách; chủ yếu dùng khi kể chuyện quá khứ, tin tức.\n**隨後** chỉ "sau đó, tiếp theo", không nhất thiết ngay lập tức; dùng được cho tương lai: 我隨後就到 (tôi đến ngay sau).',
 x:[['地震發生後，消防隊隨即趕到現場。','Sau khi động đất xảy ra, đội cứu hỏa lập tức có mặt.','隨即: ngay lập tức.'],['會議先由主席致詞，隨後進行討論。','Cuộc họp mở đầu bằng phát biểu của chủ tọa, sau đó tiến hành thảo luận.','隨後: trình tự.'],['你們先走，我隨後就到。','Các bạn đi trước, tôi theo sau ngay.','隨後 dùng cho tương lai.']],
 m:[['你們先走，我隨即就到。','你們先走，我隨後就到。','隨即 dùng khi tường thuật sự việc đã xảy ra, không dùng cho lời hứa tương lai.']],
 c:'立刻／馬上 (khẩu ngữ) ≈ 隨即 (văn viết) · 然後／接著 ≈ 隨後.'});
NP('C7-5',{t:'未必: chưa chắc',f:'主語 + 未必 + V／Adj',
 e:'未必 = 不一定／不見得, phủ định một cách dè dặt: điều người khác cho là đúng chưa chắc đã đúng. Thường đứng sau chủ ngữ, trước động từ hoặc tính từ.',
 x:[['貴的東西未必好用。','Đồ đắt chưa chắc dễ dùng.','未必 + Adj.'],['他說會來，但未必真的會來。','Anh ấy nói sẽ đến, nhưng chưa chắc thật sự đến.','未必 + 會 + V.']],
 m:[['這個消息未必是真的嗎？','這個消息未必是真的。／這個消息是真的嗎？','未必 đã là lời hoài nghi, không ghép thêm câu hỏi 嗎.']],
 c:'未必 ≈ 不一定 ≈ 不見得. Đừng nhầm với 未免 (có phần quá) ở cùng phần bài.'});
NP('C7-5',{t:'未免: có phần (quá) … (phê bình nhẹ)',f:'未免 + (太／有點／過於) + Adj／V',
 e:'未免 biểu thị người nói cho rằng việc gì đó hơi quá, không thỏa đáng, giọng phê bình nhẹ nhàng, khéo léo. Thường đi với 太, 有點, 過於.\nLưu ý: bảng từ ghi nghĩa "không tránh khỏi", nghĩa này chưa sát với cách dùng hiện đại; "không tránh khỏi" là nghĩa của 難免／不免.',
 x:[['只因為一次失敗就放棄，未免太可惜了。','Chỉ vì một lần thất bại mà bỏ cuộc thì có phần quá đáng tiếc.','未免太 + Adj.'],['你這樣說未免有點不公平。','Bạn nói vậy thì có hơi không công bằng.','Phê bình nhẹ.'],['把所有責任都推給他，未免過於嚴苛。','Đổ hết trách nhiệm cho anh ấy thì có phần quá khắt khe.','未免過於 (văn viết).']],
 m:[['第一次上台，未免會緊張。','第一次上台，難免會緊張。','"Khó tránh khỏi" dùng 難免; 未免 là "có phần quá".']],
 c:'未免 (hơi quá, phê bình) · 難免／不免 (khó tránh khỏi) · 未必 (chưa chắc).'});
NP('C7-5',{t:'到 … 為止: đến … thì dừng',f:'到 + thời điểm／mốc + 為止',
 e:'為止 đứng cuối khung, đánh dấu điểm kết thúc của thời gian, số lượng hoặc phạm vi. 到目前為止 = tính đến nay.',
 x:[['報名到本月底為止。','Đăng ký đến hết cuối tháng này.','Mốc thời gian.'],['到目前為止，已有三百人報名。','Tính đến nay đã có 300 người đăng ký.','到目前為止 (cụm cố định).'],['今天就講到這裡為止。','Hôm nay giảng đến đây thôi.','Phạm vi.']],
 m:[['報名為止到本月底。','報名到本月底為止。','為止 đứng cuối khung 到 + mốc + 為止, không đứng trước mốc.']],
 c:'到…為止 (văn viết) ≈ 到…(就停) · 截至 (tính đến, dùng cho số liệu, văn viết).'});

/* ---------- C8 ---------- */
NP('C8-4',{t:'以至(於) và 以致: đến mức; dẫn đến',f:'A，以至(於) + kết quả (mức độ)　·　A，以致 + kết quả (thường xấu)　·　從 A 以至 B (từ A cho đến B)',
 e:'**以至(於)** có hai cách dùng: (1) nối kết quả do mức độ cao của vế trước gây ra, kết quả có thể trung tính; (2) nối phạm vi từ nhỏ đến lớn: 從城市以至鄉村.\n**以致** chỉ nối kết quả, và kết quả thường xấu, không mong muốn (người nói phê phán nguyên nhân).\nBảng từ gộp 以至／以致 thành một mục với nghĩa "xuống đến; lên đến" (nghĩa phạm vi); trong đề đọc, nghĩa kết quả gặp nhiều hơn.',
 x:[['他太專心看書，以至於連有人進來都沒發現。','Anh ấy đọc sách chăm chú đến mức có người vào cũng không phát hiện.','以至於: mức độ → kết quả.'],['司機開車時看手機，以致撞上路邊的電線桿。','Tài xế xem điện thoại khi lái xe, dẫn đến đâm vào cột điện bên đường.','以致: kết quả xấu.'],['這種風氣從城市以至鄉村，到處都看得到。','Lối sống này từ thành thị cho đến nông thôn, đâu cũng thấy.','以至: phạm vi.']],
 m:[['他每天練習，以致得了冠軍。','他每天練習，所以得了冠軍。／…，終於得了冠軍。','以致 dẫn kết quả xấu; kết quả tốt dùng 所以, 因此, 終於.']],
 c:'以至(於) (mức độ hoặc phạm vi, trung tính) · 以致 (kết quả xấu) · 導致 (động từ: dẫn đến, C2-2).'});
NP('C8-4',{t:'亦: cũng (văn viết)',f:'主語 + 亦 + V　·　反之亦然　·　亦即 (tức là)',
 e:'亦 = 也 trong văn viết, thường gặp trong văn bản, báo chí, thành ngữ: 反之亦然 (ngược lại cũng vậy), 亦步亦趨 (bắt chước theo từng bước).',
 x:[['本活動歡迎外籍人士參加，亦歡迎家長陪同。','Hoạt động hoan nghênh người nước ngoài tham gia, cũng hoan nghênh phụ huynh đi cùng.','亦 = 也.'],['學生可以向老師提問，反之亦然。','Học sinh có thể đặt câu hỏi cho thầy cô, ngược lại cũng vậy.','反之亦然.']],
 m:[['我亦想吃冰淇淋！','我也想吃冰淇淋！','Khẩu ngữ hằng ngày không dùng 亦.']],
 c:'也 (khẩu ngữ) · 亦 (văn viết) · 皆／均 (đều, văn viết).'});
NP('C8-4',{t:'一律 và 一概: đồng loạt / tuyệt nhiên (không trừ ai)',f:'一律 + V (áp dụng như nhau)　·　一概 + 不／否認／拒絕… · 一概而論',
 e:'Hai từ đều nghĩa "tất cả như nhau, không có ngoại lệ".\n**一律** dùng cho người và vật, thường trong quy định: 一律免費, 一律禁止.\n**一概** chủ yếu nói sự việc, ý kiến, thường đi với phủ định hoặc từ chối: 一概不知, 一概拒絕; cụm 不能一概而論 (không thể vơ đũa cả nắm).',
 x:[['館內一律禁止吸菸。','Trong tòa nhà tuyệt đối cấm hút thuốc.','一律 + 禁止 (quy định).'],['對於外界的傳言，他一概不回應。','Với các tin đồn bên ngoài, anh ấy nhất loạt không đáp lại.','一概 + 不.'],['每個人的情況不同，不能一概而論。','Hoàn cảnh mỗi người khác nhau, không thể đánh đồng.','一概而論 (cụm cố định).']],
 m:[['參加的學生一概可以拿到證書。','參加的學生一律可以拿到證書。','Nói về người, quy định khẳng định → dùng 一律.']],
 c:'都 (khẩu ngữ) · 一律 (quy định, người và vật) · 一概 (sự việc, hay với phủ định).'});
NP('C8-4',{t:'一度 và 一味: từng có lúc / khăng khăng một mực',f:'一度 + V (đã xảy ra một thời gian)　·　一味 + (地) + V (làm mãi một cách, ý chê)',
 e:'**一度**: "đã từng, có một thời", nói trạng thái tạm thời trong quá khứ, sau đó đã thay đổi: 一度想放棄.\n**一味**: "cứ một mực, mù quáng", luôn mang ý phê phán: 一味追求, 一味模仿.',
 x:[['他一度考慮出國工作，後來還是留在台灣。','Anh ấy từng có lúc cân nhắc ra nước ngoài làm việc, sau vẫn ở lại Đài Loan.','一度: từng (rồi thay đổi).'],['一味地模仿別人，很難找到自己的風格。','Cứ một mực bắt chước người khác thì khó tìm ra phong cách riêng.','一味: phê phán.']],
 m:[['他一味努力，所以成功了。','他一直努力，所以成功了。','一味 mang ý chê, không dùng để khen sự kiên trì.']],
 c:'一度 (đã từng, tạm thời) ≈ 曾經 · 一味 (một mực, chê) ≠ 一直 (liên tục, trung tính).'});
NP('C8-6',{t:'予以 + động từ hai âm tiết: dành cho, tiến hành (văn bản hành chính)',f:'(對／將 + đối tượng) + 予以 + V (表揚／處罰／協助／考慮／支持…)',
 e:'予以 là từ văn bản hành chính, đứng trước một động từ hai âm tiết mang tính hành động chính thức. Đối tượng thường được đặt trước (chủ đề) hoặc đi với 對.\nKhông theo sau bằng danh từ cụ thể hay động từ một âm tiết. Bảng từ ghi nghĩa "đưa ra; áp đặt", trong thực tế nên hiểu là "tiến hành (một hành động đối với ai/việc gì)".',
 x:[['對表現優秀的員工，公司將予以獎勵。','Với nhân viên có thành tích xuất sắc, công ty sẽ khen thưởng.','對 + đối tượng + 予以 + 獎勵.'],['違規停車者，一律予以拖吊。','Xe đỗ sai quy định sẽ bị cẩu đi, không có ngoại lệ.','Văn bản quy định.'],['您的建議，我們會認真予以考慮。','Đề xuất của quý vị, chúng tôi sẽ nghiêm túc xem xét.','Tân ngữ đặt lên đầu câu.']],
 m:[['政府予以他錢。','政府給予他補助。／政府給他錢。','予以 không mang tân ngữ người + vật; "cho ai cái gì" dùng 給予／給.']],
 c:'予以 + V (hành động) · 給予 + danh từ／V (給予幫助, 給予肯定) · 加以 + V (加以說明, 加以改善; không có trong bảng từ C).'});
NP('C8-6',{t:'有所 + động từ hai âm tiết: có phần, ít nhiều',f:'主語 + 有所 + V (提高／改善／增加／不同／了解…)',
 e:'有所 biểu thị một sự thay đổi hay hành động có xảy ra nhưng ở mức độ không xác định, thường không lớn. Theo sau là động từ hai âm tiết, không thêm tân ngữ.\nDạng phủ định: 有所不同 (có phần khác), 有所保留 (còn dè dặt).',
 x:[['經過治療，他的病情已有所改善。','Sau điều trị, bệnh tình của anh ấy đã có phần cải thiện.','有所 + 改善.'],['今年的參觀人數比去年有所增加。','Số người tham quan năm nay có tăng so với năm ngoái.','有所 + 增加.'],['兩種說法有所不同。','Hai cách nói có phần khác nhau.','有所不同 (cụm thường gặp).']],
 m:[['他的中文有所提高了很多。','他的中文提高了很多。／他的中文有所提高。','有所 đã hàm ý "ít nhiều", không đi với bổ ngữ mức độ 很多.']],
 c:'有所 (văn viết, mức độ không rõ) · 有一點 (khẩu ngữ) · 大有 + danh từ (大有進步 = tiến bộ nhiều).'});
NP('C8-6',{t:'於: ở, tại, vào, so với (giới từ văn viết)',f:'V + 於 + nơi chốn／thời gian　·　Adj + 於 + B (so sánh)　·　有助於／取決於／致力於…',
 e:'於 là giới từ văn viết, thay cho 在, 從, 對, 比 tùy chỗ:\n(1) nơi chốn, thời gian: 生於台北, 成立於一九九〇年.\n(2) so sánh: 大於, 高於, 少於 (= 比 … 大).\n(3) trong nhiều động từ cố định: 位於, 處於, 有助於, 取決於, 致力於, 在於, 等於.',
 x:[['這所大學成立於一九二八年。','Trường đại học này được thành lập năm 1928.','V + 於 + thời gian.'],['今年的雨量明顯少於往年。','Lượng mưa năm nay rõ ràng ít hơn các năm trước.','Adj + 於: so sánh.'],['多喝水有助於消化。','Uống nhiều nước có ích cho tiêu hóa.','有助於 + danh từ／V.']],
 m:[['今年比去年少於。','今年少於去年。／今年比去年少。','於 đã mang nghĩa so sánh, không dùng cùng 比.']],
 c:'在 / 比 (khẩu ngữ) ↔ 於 (văn viết). Khi đọc, gặp "Adj + 於" thì hiểu là so sánh hơn.'});

/* ---------- C9 ---------- */
NP('C9-3',{t:'之所以 … 是因為 …: sở dĩ … là vì …',f:'主語 + 之所以 + 結果，是因為／是由於 + 原因',
 e:'Khung này đảo thứ tự nhân quả: nêu kết quả trước (đã biết), rồi nhấn mạnh nguyên nhân ở vế sau. Vế sau bắt buộc có 是因為 hoặc 是由於.\n之所以 thường đứng sau chủ ngữ.',
 x:[['他之所以選擇這份工作，是因為可以常常出國。','Sở dĩ anh ấy chọn công việc này là vì có thể thường xuyên ra nước ngoài.','Kết quả → 是因為 + nguyên nhân.'],['台灣小吃之所以受歡迎，是由於價格便宜又方便。','Sở dĩ đồ ăn vặt Đài Loan được ưa chuộng là do giá rẻ lại tiện.','是由於 (văn viết).']],
 m:[['我之所以遲到，因為塞車。','我之所以遲到，是因為塞車。','Vế sau phải có 是.'],['之所以下雨，所以比賽取消。','因為下雨，所以比賽取消。／比賽之所以取消，是因為下雨。','之所以 đi với kết quả ở vế đầu và 是因為 ở vế sau, không đi với 所以.']],
 c:'因為…所以… (nguyên nhân trước) · 之所以…是因為… (kết quả trước, nhấn mạnh nguyên nhân).'});
NP('C9-4',{t:'終究: rốt cuộc, suy cho cùng',f:'主語 + 終究 + (還是／是／會) + …',
 e:'終究 có hai sắc thái:\n(1) "cuối cùng thì vẫn" (kết quả khó thay đổi): 他終究還是走了.\n(2) "suy cho cùng, xét cho cùng" (nhấn mạnh bản chất): 孩子終究是孩子.',
 x:[['謊言終究會被揭穿。','Lời nói dối rốt cuộc cũng sẽ bị vạch trần.','Kết quả tất yếu.'],['不管怎麼說，他終究是你的父親。','Dù nói thế nào, suy cho cùng ông ấy vẫn là bố của bạn.','Nhấn mạnh bản chất.']],
 m:[['我終究吃了午飯。','我終於吃了午飯。','"Cuối cùng cũng (sau khi chờ đợi)" dùng 終於; 終究 nói kết quả tất yếu hoặc bản chất.']],
 c:'終於 (cuối cùng cũng, sau chờ đợi) · 終究 (rốt cuộc, tất yếu) · 畢竟 (dù sao thì, nêu lý do).'});
NP('C9-6',{t:'縱使 … 也 …: dù cho … cũng …',f:'縱使 + giả định (thường cực đoan)，(主語) + 也／仍然 + …',
 e:'縱使 là liên từ nhượng bộ giả định, văn viết, giống 即使／就算. Vế đầu nêu một giả định (có khi rất khó xảy ra), vế sau khẳng định kết quả không đổi.',
 x:[['縱使失敗了，我也不後悔。','Dù cho thất bại, tôi cũng không hối hận.','縱使 + 也.'],['縱使全世界都反對，他仍然堅持自己的理想。','Dù cả thế giới phản đối, anh ấy vẫn kiên trì lý tưởng của mình.','Giả định cực đoan + 仍然.']],
 m:[['縱使下雨，所以我不去。','縱使下雨，我也要去。','Vế sau là "vẫn/cũng", không phải "cho nên".']],
 c:'就算 (khẩu ngữ) · 即使 (trung tính) · 縱使／縱然 (văn viết). 雖然 nói sự thật, 縱使 nói giả định.'});

/* ---------- Phân biệt ---------- */
PB('C7-5',{t:'未必, 未免, 不免, 難免',e:'Bốn từ dễ nhầm vì đều có 未／不 và chữ 免／必:\n**未必** = chưa chắc (đánh giá khả năng).\n**未免** = có phần (quá) …, phê bình nhẹ: 未免太…了.\n**不免** = không khỏi (phản ứng tâm lý tự nhiên), chỉ làm phó từ.\n**難免** = khó tránh khỏi, làm được cả phó từ lẫn vị ngữ (是難免的).',x:[['貴的未必好。','Đắt chưa chắc tốt.'],['這樣要求未免太嚴格了。','Yêu cầu như vậy thì có phần quá khắt khe.'],['聽到這個消息，他不免有些失望。','Nghe tin này, anh ấy không khỏi có chút thất vọng.'],['剛開始工作，犯錯是難免的。','Mới bắt đầu làm việc, mắc lỗi là khó tránh.']]});
PB('C9-6',{t:'Cặp khẩu ngữ và văn viết hay gặp ở Band C',e:'Đọc văn bản trình độ 流利級 sẽ gặp nhiều hư từ văn viết. Đối chiếu nhanh:\n都 → 皆／均 · 也 → 亦 · 是 → 乃(是)／為 · 在 → 於／處於 · 比 A 大 → 大於 A · 就是 → 即 · 如果 → 假使／倘若 · 就算 → 縱使 · 看作 → 視為 · 到那時 → 屆時 · 給 → 給予／予以 · 不一定 → 未必 · 一點也不 → 毫不 · 所以 → 從而 (nhờ biện pháp)／以致 (kết quả xấu).',x:[['本館展品均為私人收藏，倘若損壞，須照價賠償。','Hiện vật của bảo tàng đều thuộc sưu tập tư nhân; nếu làm hỏng phải bồi thường theo giá.']]});

/* ---------- Ghi chú từ vựng Band C (định dạng gọn, xem TVS trong noidung.js) ---------- */
TVS(`
# hư từ, liên từ có điểm ngữ pháp ở trên
之所以 ‖ liên từ ‖ sở dĩ, lý do mà ‖ Đi với 是因為／是由於 ở vế sau; nêu kết quả trước, nguyên nhân sau. ‖ 之所以…是因為…；之所以…是由於… ‖ 我之所以學中文，是因為想去台灣工作。= Sở dĩ tôi học tiếng Trung là vì muốn sang Đài Loan làm việc. ‖ 因為 nêu nguyên nhân trước; 之所以 nhấn mạnh nguyên nhân. ‖
固然 ‖ phó từ／liên từ ‖ đúng là, tất nhiên là ‖ Thừa nhận một điểm rồi chuyển ý bằng 但是／可是, hoặc thêm ý bằng 也. ‖ 固然…但是…；固然…也… ‖ 錢固然重要，但健康更重要。= Tiền đúng là quan trọng, nhưng sức khỏe quan trọng hơn. ‖ 雖然 chỉ nhượng bộ; 固然 thừa nhận điều đó đúng. ‖
未免 ‖ phó từ ‖ có phần (quá) …, hơi … (phê bình nhẹ) ‖ Thường đi với 太／有點／過於. Nghĩa trong bảng từ ("không tránh khỏi") chưa sát. ‖ 未免太…了；未免有點…；未免過於… ‖ 這個價錢未免太貴了。= Giá này có phần đắt quá. ‖ 難免 = khó tránh; 未必 = chưa chắc. ‖
未必 ‖ phó từ ‖ chưa chắc, không nhất thiết ‖ = 不一定／不見得, văn viết hơn. ‖ 未必如此；未必正確 ‖ 第一印象未必準確。= Ấn tượng đầu tiên chưa chắc chính xác. ‖ 未免 = có phần quá. ‖
不免 ‖ phó từ ‖ không khỏi ‖ Chỉ làm phó từ, thường trước 有些／有點 + cảm xúc. ‖ 不免有些擔心；不免感到失望 ‖ 一個人在國外過年，不免有點寂寞。= Một mình đón Tết ở nước ngoài, không khỏi có chút cô đơn. ‖ 難免 làm được vị ngữ (是難免的), 不免 thì không. ‖
難免 ‖ phó từ／tính từ ‖ khó tránh khỏi ‖ Nói điều xảy ra là bình thường, đáng thông cảm. ‖ 難免會…；是難免的 ‖ 夫妻相處，難免會吵架。= Vợ chồng sống với nhau khó tránh cãi nhau. ‖ Xem 不免, 未免. ‖
不禁 ‖ phó từ ‖ không kìm được, bất giác ‖ Phản ứng cảm xúc tự nhiên; sau là 笑, 哭, 流淚, 想起…. ‖ 不禁笑了起來；不禁流下眼淚；不禁想起 ‖ 看到老照片，她不禁想起了小時候。= Nhìn ảnh cũ, cô ấy bất giác nhớ lại thời thơ ấu. ‖ 忍不住 là khẩu ngữ. ‖
不料 ‖ liên từ ‖ không ngờ ‖ Đứng đầu vế sau, nói kết quả trái dự tính. ‖ 不料…；誰料 ‖ 本想早點出門，不料遇上大塞車。= Định đi sớm, không ngờ gặp kẹt xe lớn. ‖ 沒想到 là khẩu ngữ. ‖
不惜 ‖ động từ ‖ không tiếc, sẵn sàng hy sinh ‖ Sau là cái giá phải trả hoặc hành động tốn kém. ‖ 不惜代價；不惜一切；不惜花大錢 ‖ 他不惜一切代價也要完成夢想。= Anh ấy bằng mọi giá cũng phải thực hiện ước mơ. ‖ 捨得 nhẹ hơn, khẩu ngữ. ‖
不妨 ‖ phó từ ‖ cứ … thử, không ngại ‖ Dùng để khuyên nhẹ nhàng; sau thường là V + 看看／試試. ‖ 不妨試試；不妨考慮 ‖ 有問題不妨直接問老師。= Có thắc mắc cứ hỏi thẳng thầy cô. ‖ 可以 là khẩu ngữ, ít sắc thái khuyên. ‖
不至於 ‖ phó từ ‖ không đến mức ‖ Đánh giá tình huống chưa tệ đến mức nào đó; hay đi với 還／總. ‖ 還不至於；總不至於 ‖ 只是小感冒，還不至於請假。= Chỉ cảm nhẹ, chưa đến mức phải xin nghỉ. ‖ 不見得 = chưa chắc. ‖
不致 ‖ phó từ ‖ không đến nỗi, không gây ra ‖ Văn viết, gần với 不至於, thường nói kết quả khách quan. ‖ 不致造成；不致影響 ‖ 這點小雨不致影響比賽。= Chút mưa này không đến nỗi ảnh hưởng trận đấu. ‖ 不至於 dùng được trong khẩu ngữ. ‖
處於 ‖ động từ ‖ ở vào (trạng thái, giai đoạn) ‖ Tân ngữ là danh từ trừu tượng: 階段, 狀態, 地位, 環境. ‖ 處於…階段；處於…狀態；處於領先地位 ‖ 這個產業正處於轉型期。= Ngành này đang trong giai đoạn chuyển đổi. ‖ 位於 dùng cho vị trí địa lý. ‖
從而 ‖ liên từ ‖ từ đó, nhờ vậy ‖ Vế trước là biện pháp, vế sau là kết quả đạt được. ‖ 從而提高；從而減少；從而達到 ‖ 公司改善流程，從而降低了成本。= Công ty cải tiến quy trình, nhờ đó giảm chi phí. ‖ 進而 = tiến thêm bước. ‖
進而 ‖ liên từ ‖ rồi tiến thêm, từ đó tiến tới ‖ Nối hai bước theo chiều tăng tiến. ‖ 進而發展；進而影響 ‖ 先了解對方的文化，進而建立信任。= Trước hiểu văn hóa đối phương, rồi từ đó xây dựng lòng tin. ‖ 從而 = nhờ đó (kết quả). ‖
導致 ‖ động từ ‖ dẫn đến, gây ra ‖ Chủ ngữ là nguyên nhân; kết quả thường xấu. ‖ 導致失敗；導致事故；導致…的結果 ‖ 操作錯誤導致機器故障。= Thao tác sai dẫn đến máy hỏng. ‖ 造成 cũng thường đi với kết quả xấu; 使 trung tính. ‖
到頭來 ‖ phó từ ‖ rốt cuộc, cuối cùng ‖ Kết quả thường trái mong đợi, đáng tiếc. ‖ 到頭來還是…；到頭來卻… ‖ 計畫了半天，到頭來還是沒去成。= Lên kế hoạch mãi, rốt cuộc vẫn không đi được. ‖ 終於 dùng cho kết quả mong đợi. ‖
而言 ‖ trợ từ (trong khung) ‖ nói về, xét về ‖ Dùng trong khung 就…而言／對…而言／一般而言. ‖ 對我而言；就整體而言；一般而言 ‖ 就整體而言，這次活動很成功。= Xét tổng thể, hoạt động lần này rất thành công. ‖ 對…來說 là khẩu ngữ. ‖
多虧 ‖ động từ ‖ may nhờ, nhờ có ‖ Bày tỏ biết ơn; vế sau hay có 才 hoặc 不然. ‖ 多虧了你；多虧…才… ‖ 多虧醫生及時搶救，他才脫離危險。= May nhờ bác sĩ cấp cứu kịp, anh ấy mới qua cơn nguy hiểm. ‖ 幸好 có thể đứng một mình. ‖
凡 ‖ phó từ／tính từ ‖ (1) hễ là, phàm là (= 凡是); (2) bình thường (平凡) ‖ Nghĩa (1) dùng trong khung 凡(是)…都…. ‖ 凡是…都…；非凡；平凡 ‖ 凡是會員，都可以享受折扣。= Hễ là hội viên đều được giảm giá. ‖ Bảng từ chỉ ghi nghĩa (2). ‖
反之 ‖ liên từ ‖ ngược lại ‖ Đầu câu hoặc vế sau, nối hai tình huống trái ngược. ‖ 反之亦然；反之則… ‖ 努力就有收穫；反之，什麼也得不到。= Cố gắng thì có thu hoạch; ngược lại sẽ chẳng được gì. ‖ 相反地 khẩu ngữ hơn. ‖
毫不 ‖ phó từ ‖ không một chút nào ‖ Sau là từ hai âm tiết. ‖ 毫不猶豫；毫不在乎；毫不客氣；毫不相干 ‖ 他毫不客氣地指出了問題。= Anh ấy thẳng thắn chỉ ra vấn đề, không chút khách sáo. ‖ 毫無 + danh từ. ‖
絲毫 ‖ danh từ／phó từ ‖ mảy may, một chút ‖ Gần như luôn đi với phủ định: 絲毫不／沒有絲毫. ‖ 絲毫不差；沒有絲毫的… ‖ 他對結果絲毫不感到意外。= Anh ấy không hề thấy bất ngờ về kết quả. ‖ 一點 là khẩu ngữ. ‖
即 ‖ phó từ／động từ ‖ (1) tức là; (2) ngay, lập tức ‖ Văn viết; 即日起, 即將, 一…即…. ‖ 即日起；即將；一觸即發 ‖ 演唱會即將開始，請盡快入場。= Buổi hòa nhạc sắp bắt đầu, xin vào chỗ nhanh. ‖ 即使 (dù cho) là từ khác. ‖
假使 ‖ liên từ ‖ nếu, giả sử ‖ Văn viết của 如果; vế sau dùng 就／則. ‖ 假使…就…；假使…的話 ‖ 假使你不同意，可以提出來討論。= Nếu bạn không đồng ý, có thể đưa ra thảo luận. ‖ Xem 倘若, 假若. ‖
假若 ‖ liên từ ‖ nếu, giả như ‖ Văn viết, hay dùng cho giả định trái thực tế. ‖ 假若…就… ‖ 假若時間能倒流，我會選擇不同的路。= Giả như thời gian quay ngược, tôi sẽ chọn con đường khác. ‖ 如果 là khẩu ngữ. ‖
倘若 ‖ liên từ ‖ nếu, trong trường hợp ‖ Trang trọng nhất trong nhóm "nếu"; gặp trong thông báo, quy định. ‖ 倘若…請…；倘若…則… ‖ 倘若發現任何異狀，請立即通知管理員。= Nếu phát hiện bất thường, xin báo ngay cho người quản lý. ‖ Xem 假使. ‖
屆時 ‖ phó từ ‖ đến lúc đó (tương lai) ‖ Chỉ thời điểm tương lai đã nêu trước; dùng trong thông báo. ‖ 屆時將…；屆時請… ‖ 頒獎典禮下週舉行，屆時將有直播。= Lễ trao giải tổ chức tuần sau, đến lúc đó sẽ có phát trực tiếp. ‖ 當時 là quá khứ. ‖
皆 ‖ phó từ ‖ đều, tất cả ‖ Văn viết của 都; nhiều thành ngữ. ‖ 人人皆知；比比皆是；皆大歡喜 ‖ 這種錯誤在初學者中比比皆是。= Lỗi này ở người mới học đâu đâu cũng có. ‖ 都 là khẩu ngữ. ‖
均 ‖ phó từ／tính từ ‖ (1) đều (= 都); (2) đều nhau, bình quân ‖ Bảng từ chỉ ghi nghĩa (2); trong văn bản nghĩa (1) rất thường gặp. ‖ 均為；均可；平均；均勻 ‖ 以上商品均可退換。= Các sản phẩm trên đều có thể đổi trả. ‖ 皆 cũng = 都. ‖
可見 ‖ liên từ ‖ có thể thấy, đủ thấy ‖ Rút ra kết luận từ sự việc nêu trước. ‖ 由此可見；可見… ‖ 門票一下就賣完了，可見這個樂團多受歡迎。= Vé bán hết ngay, đủ thấy ban nhạc này được yêu thích thế nào. ‖ 看見 = nhìn thấy. ‖
乃 ‖ động từ ‖ là (văn viết, nhấn mạnh) ‖ = 是, dùng trong châm ngôn, văn nghị luận. ‖ 乃是；實乃 ‖ 誠信乃做人的根本。= Thành tín là gốc rễ của làm người. ‖ 是 là khẩu ngữ. ‖
恰恰 ‖ phó từ ‖ đúng là, chính là ‖ Nhấn mạnh, thường khi trái với điều người ta nghĩ. ‖ 恰恰相反；恰恰是；恰恰說明 ‖ 他的沉默恰恰說明了他的不滿。= Sự im lặng của anh ấy chính là thể hiện sự bất mãn. ‖ 恰好 = vừa khéo. ‖
恰好 ‖ phó từ ‖ vừa khéo, vừa đúng ‖ Thời điểm, số lượng trùng hợp. ‖ 恰好遇到；恰好相反 ‖ 我打電話給他時，他恰好在附近。= Lúc tôi gọi, anh ấy vừa khéo ở gần đó. ‖ 剛好／正好 là khẩu ngữ. ‖
勢必 ‖ phó từ ‖ ắt sẽ, tất yếu sẽ ‖ Suy đoán theo xu thế khách quan. ‖ 勢必會；勢必將；勢必影響 ‖ 物價上漲勢必加重家庭負擔。= Vật giá tăng ắt sẽ làm nặng gánh gia đình. ‖ 一定 dùng cả cho quyết tâm. ‖
視為 ‖ động từ ‖ coi là, xem như ‖ Thường trong 把／將 A 視為 B hoặc 被視為. ‖ 視為榜樣；被視為 ‖ 他把老師視為人生的榜樣。= Anh ấy coi thầy là tấm gương cuộc đời. ‖ 看作／當作 là khẩu ngữ. ‖
雖說 ‖ liên từ ‖ tuy nói là ‖ = 雖然說; vế sau 但是／還是. ‖ 雖說…但… ‖ 雖說是小事，也不能馬虎。= Tuy là việc nhỏ cũng không được qua loa. ‖ 雖然 trung tính hơn. ‖
隨即 ‖ phó từ ‖ ngay sau đó, lập tức ‖ Kể sự việc quá khứ, tin tức. ‖ 隨即展開；隨即離開 ‖ 警方接獲報案後，隨即展開調查。= Cảnh sát nhận tin báo xong liền mở cuộc điều tra. ‖ 隨後 = sau đó (có thể cách một lúc). ‖
隨後 ‖ phó từ ‖ sau đó, tiếp theo ‖ Dùng được cho cả quá khứ và tương lai. ‖ 隨後就到；隨後進行 ‖ 表演結束，隨後舉行頒獎。= Biểu diễn xong, sau đó tổ chức trao giải. ‖ 隨即 = ngay lập tức. ‖
為止 ‖ động từ ‖ đến … thì dừng ‖ Trong khung 到…為止. ‖ 到目前為止；到此為止 ‖ 到目前為止，一切順利。= Tính đến nay mọi việc đều suôn sẻ. ‖ 截至 dùng với số liệu. ‖
以至 ‖ liên từ ‖ đến mức; cho đến ‖ 以至(於): kết quả do mức độ cao, hoặc phạm vi 從A以至B; 以致: kết quả xấu. ‖ 以至於；以致 ‖ 他忙得以至於忘了吃飯。= Anh ấy bận đến mức quên cả ăn. ‖ 導致 là động từ. ‖
亦 ‖ phó từ ‖ cũng (văn viết) ‖ = 也 trong văn bản, thành ngữ. ‖ 反之亦然；亦即；亦可 ‖ 本券亦可用於網路購物。= Phiếu này cũng có thể dùng mua hàng trực tuyến. ‖ 也 là khẩu ngữ. ‖
一律 ‖ phó từ ‖ nhất loạt, như nhau ‖ Thường trong quy định, dùng cho người và vật. ‖ 一律禁止；一律免費；一律平等 ‖ 法律之前，人人一律平等。= Trước pháp luật, mọi người đều bình đẳng. ‖ 一概 hay đi với phủ định. ‖
一概 ‖ phó từ ‖ tuyệt nhiên, hết thảy ‖ Thường nói sự việc, đi với phủ định hoặc từ chối. ‖ 一概不知；一概拒絕；一概而論 ‖ 他對這件事一概不知。= Anh ấy hoàn toàn không biết gì về việc này. ‖ 一律 dùng cho quy định chung. ‖
一度 ‖ phó từ ‖ đã từng, có một thời ‖ Trạng thái tạm thời trong quá khứ, sau đó thay đổi. ‖ 一度想放棄；一度中斷 ‖ 比賽因大雨一度中斷。= Trận đấu từng bị gián đoạn vì mưa lớn. ‖ 曾經 gần nghĩa, khẩu ngữ hơn. ‖
一味 ‖ phó từ ‖ một mực, mù quáng ‖ Luôn mang ý chê. ‖ 一味追求；一味模仿；一味地… ‖ 不要一味追求速度而忽略品質。= Đừng chỉ một mực chạy theo tốc độ mà xem nhẹ chất lượng. ‖ 一直 là trung tính. ‖
予以 ‖ động từ ‖ dành cho, tiến hành (văn bản) ‖ Trước động từ hai âm tiết: 表揚, 處罰, 協助, 考慮. ‖ 予以表揚；予以處罰；予以協助 ‖ 對見義勇為的市民，市政府將予以表揚。= Với người dân dũng cảm làm việc nghĩa, chính quyền thành phố sẽ khen thưởng. ‖ 給予 + danh từ (給予幫助). ‖
有所 ‖ động từ ‖ có phần, ít nhiều ‖ Trước động từ hai âm tiết, không thêm bổ ngữ mức độ. ‖ 有所改善；有所增加；有所不同 ‖ 他的態度最近有所改變。= Thái độ của anh ấy gần đây có phần thay đổi. ‖ 有一點 là khẩu ngữ. ‖
於 ‖ giới từ ‖ ở, tại, vào; so với ‖ Văn viết của 在／比; trong 位於, 有助於, 大於…. ‖ 生於；位於；大於；有助於 ‖ 這座寺廟建於清朝。= Ngôi chùa này được xây vào đời Thanh. ‖ 在 là khẩu ngữ. ‖
終究 ‖ phó từ ‖ rốt cuộc, suy cho cùng ‖ Kết quả tất yếu hoặc bản chất không đổi. ‖ 終究會…；終究是… ‖ 真相終究會大白。= Sự thật rốt cuộc sẽ sáng tỏ. ‖ 終於 = cuối cùng cũng (sau chờ đợi). ‖
縱使 ‖ liên từ ‖ dù cho ‖ Nhượng bộ giả định, văn viết; vế sau 也／仍然. ‖ 縱使…也… ‖ 縱使困難重重，我們也不會放棄。= Dù khó khăn chồng chất, chúng tôi cũng không bỏ cuộc. ‖ 就算 là khẩu ngữ. ‖
必然 ‖ tính từ／phó từ ‖ tất nhiên, tất yếu ‖ Kết quả khách quan, quy luật. ‖ 必然結果；必然趨勢；必然會 ‖ 科技進步是時代發展的必然趨勢。= Tiến bộ khoa học là xu thế tất yếu của thời đại. ‖ 勢必 nghiêng về suy đoán theo tình thế. ‖
必定 ‖ phó từ ‖ nhất định, chắc chắn ‖ Văn viết của 一定. ‖ 必定成功；必定會 ‖ 只要堅持下去，必定會有收穫。= Chỉ cần kiên trì, nhất định sẽ có thu hoạch. ‖ 一定 là khẩu ngữ. ‖
得以 ‖ động từ ‖ nhờ đó mà có thể ‖ Văn viết; điều kiện đã có nên việc mới thực hiện được. ‖ 得以實現；得以保存；得以解決 ‖ 在大家的幫助下，問題得以順利解決。= Nhờ mọi người giúp, vấn đề được giải quyết suôn sẻ. ‖ 能夠 không có ý "nhờ đó". ‖
頓時 ‖ phó từ ‖ lập tức, bỗng chốc ‖ Kể sự thay đổi xảy ra ngay (quá khứ). ‖ 頓時安靜下來；頓時明白 ‖ 聽到這個消息，教室裡頓時安靜下來。= Nghe tin này, lớp học bỗng chốc im lặng. ‖ 立刻 dùng được cho mệnh lệnh, 頓時 thì không. ‖
格外 ‖ phó từ ‖ đặc biệt, hơn hẳn ‖ So với bình thường thì hơn hẳn. ‖ 格外小心；格外美麗 ‖ 雨後的山景格外清新。= Cảnh núi sau mưa đặc biệt trong lành. ‖ 特別 là khẩu ngữ. ‖
極為 ‖ phó từ ‖ cực kỳ ‖ Văn viết, trước tính từ／động từ hai âm tiết. ‖ 極為重要；極為罕見 ‖ 這種鳥類在台灣極為罕見。= Loài chim này cực kỳ hiếm ở Đài Loan. ‖ 非常 là khẩu ngữ. ‖
極力 ‖ phó từ ‖ hết sức, ra sức ‖ Trước động từ hành động có chủ đích. ‖ 極力反對；極力推薦 ‖ 朋友極力推薦這家餐廳。= Bạn bè hết lời giới thiệu nhà hàng này. ‖ 盡力 = cố hết sức (nói về khả năng). ‖
及早 ‖ phó từ ‖ sớm, kịp thời ‖ Làm sớm để tránh hậu quả. ‖ 及早發現；及早治療 ‖ 疾病及早發現，治療效果較好。= Bệnh phát hiện sớm thì điều trị hiệu quả hơn. ‖ 趕早 là khẩu ngữ. ‖
即時 ‖ phó từ／tính từ ‖ tức thời, ngay lúc đó ‖ Thường dùng cho thông tin, dịch vụ. ‖ 即時新聞；即時翻譯；即時更新 ‖ 這個應用程式提供即時路況。= Ứng dụng này cung cấp tình hình giao thông tức thời. ‖ 及時 = kịp lúc. ‖
立即 ‖ phó từ ‖ lập tức ‖ Văn viết của 馬上. ‖ 立即處理；立即生效 ‖ 新規定自公布日起立即生效。= Quy định mới có hiệu lực ngay từ ngày công bố. ‖ 馬上 là khẩu ngữ. ‖
歷來 ‖ phó từ ‖ từ trước đến nay ‖ Văn viết của 一向. ‖ 歷來重視；歷來如此 ‖ 這所學校歷來重視體育教育。= Trường này từ trước đến nay luôn coi trọng giáo dục thể chất. ‖ 一向 khẩu ngữ hơn. ‖
至今 ‖ phó từ ‖ đến nay ‖ Từ một mốc quá khứ đến hiện tại. ‖ 至今仍；至今未 ‖ 這件事至今仍是個謎。= Việc này đến nay vẫn là bí ẩn. ‖ 到現在 là khẩu ngữ. ‖
一貫 ‖ tính từ ‖ nhất quán, xưa nay vẫn vậy ‖ Thường làm định ngữ hoặc trạng ngữ. ‖ 一貫作風；一貫立場 ‖ 準時是他一貫的作風。= Đúng giờ là tác phong xưa nay của anh ấy. ‖ 一向 là phó từ. ‖
接連 ‖ phó từ ‖ liên tiếp ‖ Nhiều sự việc xảy ra nối nhau. ‖ 接連發生；接連幾天 ‖ 這個月接連發生了三起車禍。= Tháng này liên tiếp xảy ra ba vụ tai nạn. ‖ 連續 nhấn mạnh không gián đoạn. ‖
不得 ‖ động từ ‖ không được (cấm) ‖ Văn bản quy định. ‖ 不得進入；不得吸菸 ‖ 非工作人員不得進入。= Người không phận sự không được vào. ‖ 不能 là khẩu ngữ. ‖
不容 ‖ động từ ‖ không cho phép, không thể ‖ Văn viết, mang tính khẳng định mạnh. ‖ 不容忽視；不容錯過；刻不容緩 ‖ 環境問題不容忽視。= Vấn đề môi trường không thể xem nhẹ. ‖ 不能 nhẹ hơn. ‖
不堪 ‖ động từ／hậu tố ‖ không chịu nổi; hết sức (sau tính từ xấu) ‖ 不堪 + V, hoặc Adj + 不堪. ‖ 不堪一擊；痛苦不堪；疲憊不堪 ‖ 連續加班一週，他已經疲憊不堪。= Tăng ca liền một tuần, anh ấy đã mệt rã rời. ‖ 受不了 là khẩu ngữ. ‖
不懈 ‖ tính từ ‖ không ngừng, không lơi lỏng ‖ Thường trong 努力不懈／堅持不懈. ‖ 努力不懈；堅持不懈 ‖ 經過多年不懈的努力，他終於成功了。= Sau nhiều năm nỗ lực không ngừng, cuối cùng anh ấy đã thành công. ‖ ‖ 
# động từ, danh từ văn viết hay gặp
採納 ‖ động từ ‖ tiếp thu, chấp nhận (ý kiến) ‖ Tân ngữ là ý kiến, đề xuất. ‖ 採納建議；採納意見 ‖ 公司採納了員工的建議。= Công ty đã tiếp thu đề xuất của nhân viên. ‖ 採取 + 措施／行動. ‖
採取 ‖ động từ ‖ áp dụng, thực hiện (biện pháp) ‖ Tân ngữ là 措施, 行動, 方式, 態度. ‖ 採取措施；採取行動 ‖ 政府採取了多項措施改善空氣品質。= Chính phủ đã áp dụng nhiều biện pháp cải thiện chất lượng không khí. ‖ 採納 + ý kiến. ‖
倡導 ‖ động từ ‖ khởi xướng, cổ vũ ‖ Tân ngữ là lối sống, quan niệm. ‖ 倡導環保；倡導健康生活 ‖ 這個團體長期倡導節能減碳。= Tổ chức này lâu nay cổ vũ tiết kiệm năng lượng, giảm phát thải. ‖ 提倡 gần nghĩa. ‖
波及 ‖ động từ ‖ lan đến, ảnh hưởng tới ‖ Thường nói ảnh hưởng xấu lan rộng. ‖ 波及全球；受到波及 ‖ 這場金融危機波及了許多國家。= Cuộc khủng hoảng tài chính này lan tới nhiều quốc gia. ‖ 影響 trung tính hơn. ‖
涉及 ‖ động từ ‖ liên quan đến, đụng chạm đến ‖ Tân ngữ là lĩnh vực, vấn đề, người. ‖ 涉及隱私；涉及範圍 ‖ 這個問題涉及個人隱私。= Vấn đề này liên quan đến quyền riêng tư cá nhân. ‖ 關於 là giới từ. ‖
承擔 ‖ động từ ‖ gánh vác, chịu (trách nhiệm) ‖ Tân ngữ: 責任, 費用, 風險, 後果. ‖ 承擔責任；承擔風險 ‖ 每個人都要為自己的選擇承擔後果。= Mỗi người phải gánh hậu quả cho lựa chọn của mình. ‖ 負責 = chịu trách nhiệm (động từ không tân ngữ). ‖
承諾 ‖ động từ／danh từ ‖ hứa, cam kết; lời cam kết ‖ Trang trọng hơn 答應. ‖ 信守承諾；做出承諾 ‖ 他從不輕易做出承諾。= Anh ấy không bao giờ dễ dàng hứa hẹn. ‖ 答應 là khẩu ngữ. ‖
促使 ‖ động từ ‖ thúc đẩy, khiến cho ‖ 促使 + người + V. ‖ 促使…改變；促使…思考 ‖ 這次經驗促使他重新思考人生方向。= Trải nghiệm này khiến anh ấy suy nghĩ lại hướng đi cuộc đời. ‖ 促進 + danh từ (促進經濟). ‖
促成 ‖ động từ ‖ góp phần tạo nên ‖ Tân ngữ là kết quả tốt: 合作, 交易, 和解. ‖ 促成合作；促成交易 ‖ 這次會議促成了兩國的合作。= Hội nghị này góp phần thúc đẩy hợp tác hai nước. ‖ 促使 + người + V. ‖
奠定 ‖ động từ ‖ đặt nền, xây nền móng ‖ Tân ngữ: 基礎. ‖ 奠定基礎 ‖ 大學四年為他的事業奠定了基礎。= Bốn năm đại học đặt nền móng cho sự nghiệp của anh ấy. ‖ ‖ 
賦予 ‖ động từ ‖ trao cho, giao cho (quyền, ý nghĩa) ‖ Văn viết; tân ngữ trừu tượng. ‖ 賦予權利；賦予意義；賦予新生命 ‖ 設計師賦予老建築新的生命。= Nhà thiết kế thổi sức sống mới vào tòa nhà cũ. ‖ 給予 = cho (giúp đỡ, khen ngợi). ‖
給予 ‖ động từ ‖ cho, dành cho ‖ Văn viết; tân ngữ: 幫助, 支持, 肯定, 鼓勵. ‖ 給予支持；給予肯定 ‖ 老師給予他很高的評價。= Thầy cô đánh giá anh ấy rất cao. ‖ 予以 + động từ. ‖
履行 ‖ động từ ‖ thực hiện (nghĩa vụ, hợp đồng) ‖ Tân ngữ: 義務, 責任, 承諾, 合約. ‖ 履行義務；履行合約 ‖ 雙方都應該履行合約內容。= Hai bên đều phải thực hiện nội dung hợp đồng. ‖ ‖ 
貫徹 ‖ động từ ‖ quán triệt, thực hiện triệt để ‖ Tân ngữ: 政策, 理念, 方針. ‖ 貫徹政策；貫徹到底 ‖ 公司要求每位員工貫徹服務理念。= Công ty yêu cầu mỗi nhân viên quán triệt triết lý phục vụ. ‖ ‖ 
鞏固 ‖ động từ／tính từ ‖ củng cố; vững chắc ‖ Tân ngữ: 地位, 關係, 基礎, 所學. ‖ 鞏固地位；鞏固基礎 ‖ 多做練習可以鞏固學過的內容。= Làm nhiều bài tập giúp củng cố nội dung đã học. ‖ 加強 = tăng cường. ‖
呼籲 ‖ động từ ‖ kêu gọi ‖ Thường của tổ chức, chính quyền với công chúng. ‖ 呼籲民眾；發出呼籲 ‖ 衛生單位呼籲民眾勤洗手。= Cơ quan y tế kêu gọi người dân rửa tay thường xuyên. ‖ 號召 mang tính động viên hành động tập thể. ‖
督促 ‖ động từ ‖ đôn đốc, thúc giục ‖ 督促 + người + V. ‖ 督促孩子寫作業 ‖ 父母要督促孩子養成好習慣。= Cha mẹ cần đôn đốc con hình thành thói quen tốt. ‖ 催 = giục (khẩu ngữ). ‖
抵制 ‖ động từ ‖ tẩy chay, chống lại ‖ Tân ngữ: 商品, 行為, 不良風氣. ‖ 抵制假貨；抵制不良風氣 ‖ 消費者團體呼籲抵制這家公司的產品。= Hội người tiêu dùng kêu gọi tẩy chay sản phẩm của công ty này. ‖ 反對 = phản đối (ý kiến). ‖
干涉 ‖ động từ ‖ can thiệp ‖ Thường mang ý không nên. ‖ 干涉內政；干涉別人的私事 ‖ 父母不應該過度干涉孩子的選擇。= Cha mẹ không nên can thiệp quá mức vào lựa chọn của con. ‖ 干擾 = quấy nhiễu. ‖
干擾 ‖ động từ／danh từ ‖ làm nhiễu, quấy rầy ‖ Tác động khiến việc khác bị ảnh hưởng. ‖ 受到干擾；干擾訊號 ‖ 施工噪音干擾了附近居民的生活。= Tiếng ồn thi công làm phiền cuộc sống cư dân gần đó. ‖ 干涉 = can thiệp vào việc người khác. ‖
妨礙 ‖ động từ ‖ cản trở ‖ Tân ngữ: 交通, 工作, 別人. ‖ 妨礙交通；妨礙別人 ‖ 車子停在這裡會妨礙交通。= Đỗ xe ở đây sẽ cản trở giao thông. ‖ 阻止 = ngăn chặn chủ động. ‖
混淆 ‖ động từ ‖ lẫn lộn, nhầm lẫn ‖ 混淆 + A 和 B／混淆視聽. ‖ 混淆概念；混淆視聽 ‖ 這兩個字發音很像，很容易混淆。= Hai chữ này phát âm rất giống, rất dễ nhầm. ‖ 弄錯 là khẩu ngữ. ‖
衡量 ‖ động từ ‖ cân nhắc, đánh giá ‖ Đánh giá giá trị, lợi hại. ‖ 衡量利弊；衡量標準 ‖ 做決定前要先衡量利弊。= Trước khi quyết định cần cân nhắc lợi hại. ‖ 考慮 = suy nghĩ, tính đến. ‖
考量 ‖ động từ／danh từ ‖ cân nhắc; sự cân nhắc ‖ Văn viết, hay dùng 基於…考量. ‖ 基於安全考量；多方考量 ‖ 基於安全考量，活動改在室內舉行。= Vì lý do an toàn, hoạt động chuyển vào trong nhà. ‖ 考慮 khẩu ngữ hơn. ‖
歸納 ‖ động từ ‖ quy nạp, tổng hợp lại ‖ Tóm các ý thành điểm chung. ‖ 歸納重點；歸納出 ‖ 請把文章的重點歸納成三點。= Hãy tóm ý chính của bài thành ba điểm. ‖ 總結 = tổng kết. ‖
概括 ‖ động từ／tính từ ‖ khái quát, tóm lược ‖ Nói ngắn gọn ý chính. ‖ 概括地說；概括內容 ‖ 概括地說，這次調查有三個發現。= Nói khái quát, cuộc điều tra có ba phát hiện. ‖ ‖ 
檢討 ‖ động từ ‖ xem xét lại, rút kinh nghiệm ‖ Ở Đài Loan dùng rộng, cả cho chính sách, cá nhân. ‖ 檢討原因；自我檢討 ‖ 失敗後要好好檢討原因。= Sau thất bại cần xem lại nguyên nhân cho kỹ. ‖ 反省 = tự xét mình. ‖
反省 ‖ động từ ‖ tự kiểm điểm, tự xét mình ‖ Chủ thể là chính mình. ‖ 自我反省；深刻反省 ‖ 他對自己的行為深刻反省。= Anh ấy tự kiểm điểm sâu sắc về hành vi của mình. ‖ 檢討 rộng hơn (cả việc chung). ‖
汲取 ‖ động từ ‖ hấp thu, rút ra ‖ Tân ngữ: 經驗, 教訓, 知識, 營養. ‖ 汲取經驗；汲取教訓 ‖ 我們應從這次事件中汲取教訓。= Chúng ta nên rút ra bài học từ sự việc này. ‖ 吸收 = hấp thụ. ‖
繼承 ‖ động từ ‖ kế thừa, thừa kế ‖ Tân ngữ: 財產, 傳統, 事業. ‖ 繼承家業；繼承傳統 ‖ 他繼承了父親的事業。= Anh ấy kế thừa sự nghiệp của cha. ‖ ‖ 
跨越 ‖ động từ ‖ vượt qua ‖ Ranh giới, khoảng cách, thời gian. ‖ 跨越國界；跨越障礙 ‖ 音樂可以跨越語言的界線。= Âm nhạc có thể vượt qua ranh giới ngôn ngữ. ‖ 超越 = vượt hơn (về trình độ). ‖
擴散 ‖ động từ ‖ khuếch tán, lan rộng ‖ Dịch bệnh, thông tin, chất. ‖ 病毒擴散；防止擴散 ‖ 消息很快就在網路上擴散開來。= Tin tức nhanh chóng lan rộng trên mạng. ‖ 傳播 = truyền bá (chủ động). ‖
蔓延 ‖ động từ ‖ lan tràn ‖ Lửa, dịch, cảm xúc tiêu cực. ‖ 火勢蔓延；疫情蔓延 ‖ 火勢迅速蔓延到整棟大樓。= Đám cháy nhanh chóng lan khắp tòa nhà. ‖ 擴散 trung tính hơn. ‖
籠罩 ‖ động từ ‖ bao phủ, bao trùm ‖ Sương, mây, không khí (nghĩa bóng). ‖ 被濃霧籠罩；籠罩在…之中 ‖ 整座城市籠罩在一片濃霧中。= Cả thành phố chìm trong màn sương dày. ‖ ‖ 
壟斷 ‖ động từ ‖ độc quyền, lũng đoạn ‖ Thị trường, nguồn lực. ‖ 壟斷市場 ‖ 少數企業壟斷了這個市場。= Một số ít doanh nghiệp độc quyền thị trường này. ‖ 獨占 gần nghĩa. ‖
摧毀 ‖ động từ ‖ phá hủy ‖ Phá hủy hoàn toàn bằng sức mạnh lớn. ‖ 被摧毀；摧毀信心 ‖ 颱風摧毀了沿海的許多房屋。= Bão phá hủy nhiều nhà ven biển. ‖ 破壞 nhẹ hơn. ‖
崩潰 ‖ động từ ‖ sụp đổ, suy sụp ‖ Hệ thống, tinh thần. ‖ 精神崩潰；系統崩潰 ‖ 長期的壓力讓他幾乎崩潰。= Áp lực kéo dài khiến anh ấy gần như suy sụp. ‖ ‖ 
惡化 ‖ động từ ‖ xấu đi, trở nên tồi tệ ‖ Bệnh tình, quan hệ, môi trường. ‖ 病情惡化；關係惡化 ‖ 兩國的關係持續惡化。= Quan hệ hai nước tiếp tục xấu đi. ‖ 好轉 (trái nghĩa) = chuyển biến tốt. ‖
補救 ‖ động từ ‖ cứu vãn, khắc phục ‖ Sau khi có sai sót. ‖ 補救措施；及時補救 ‖ 發現錯誤要及時補救。= Phát hiện sai sót phải khắc phục kịp thời. ‖ ‖ 
防範 ‖ động từ ‖ đề phòng ‖ Tân ngữ: 詐騙, 災害, 風險. ‖ 防範詐騙；加強防範 ‖ 民眾應提高警覺，防範詐騙。= Người dân nên nâng cao cảnh giác, đề phòng lừa đảo. ‖ 預防 dùng nhiều cho bệnh. ‖
警惕 ‖ động từ／danh từ ‖ cảnh giác ‖ 對…保持警惕／提高警惕. ‖ 保持警惕；提高警惕 ‖ 對陌生人的來電要保持警惕。= Cần cảnh giác với cuộc gọi lạ. ‖ 警覺 gần nghĩa. ‖
放寬 ‖ động từ ‖ nới lỏng ‖ Tân ngữ: 限制, 條件, 標準. ‖ 放寬限制；放寬標準 ‖ 政府決定放寬入境限制。= Chính phủ quyết định nới lỏng hạn chế nhập cảnh. ‖ 加強 (trái nghĩa) = siết chặt. ‖
廢除 ‖ động từ ‖ bãi bỏ ‖ Luật, chế độ, quy định. ‖ 廢除法律；廢除制度 ‖ 這項不合理的規定已經被廢除。= Quy định bất hợp lý này đã bị bãi bỏ. ‖ 取消 dùng rộng hơn (hủy hoạt động). ‖
否決 ‖ động từ ‖ bác bỏ (qua biểu quyết) ‖ Đề án, kiến nghị. ‖ 否決提案；被否決 ‖ 這個提案在會議上被否決了。= Đề án này đã bị bác trong cuộc họp. ‖ 拒絕 = từ chối (cá nhân). ‖
敷衍 ‖ động từ ‖ làm qua loa, chiếu lệ ‖ Mang ý chê. ‖ 敷衍了事；敷衍別人 ‖ 他只是敷衍地回答了幾句。= Anh ấy chỉ trả lời qua loa vài câu. ‖ 馬虎 = cẩu thả. ‖
辜負 ‖ động từ ‖ phụ (lòng) ‖ Tân ngữ: 期望, 好意, 信任. ‖ 辜負期望；辜負好意 ‖ 我不會辜負大家的信任。= Tôi sẽ không phụ lòng tin của mọi người. ‖ ‖ 
顧全 ‖ động từ ‖ lo cho trọn, đặt lên trên ‖ 顧全大局 là cụm thường gặp. ‖ 顧全大局；顧全面子 ‖ 為了顧全大局，他決定讓步。= Vì đại cục, anh ấy quyết định nhượng bộ. ‖ ‖ 
克制 ‖ động từ ‖ kiềm chế ‖ Cảm xúc, ham muốn. ‖ 克制情緒；克制自己 ‖ 生氣的時候要學會克制自己。= Khi tức giận phải học cách kiềm chế bản thân. ‖ 控制 rộng hơn (điều khiển). ‖
刻意 ‖ phó từ ‖ cố ý, cố tình ‖ Có chủ đích, đôi khi không tự nhiên. ‖ 刻意安排；刻意避開 ‖ 他刻意避開了這個話題。= Anh ấy cố tình né chủ đề này. ‖ 故意 hay mang ý xấu hơn. ‖
竭力 ‖ phó từ ‖ dốc sức, hết sức ‖ Văn viết. ‖ 竭力協助；竭力避免 ‖ 我們會竭力協助您解決問題。= Chúng tôi sẽ dốc sức hỗ trợ quý vị giải quyết vấn đề. ‖ 盡力 khẩu ngữ hơn. ‖
抉擇 ‖ danh từ／động từ ‖ sự lựa chọn (quan trọng) ‖ Lựa chọn khó, mang tính bước ngoặt. ‖ 做出抉擇；艱難的抉擇 ‖ 留在家鄉還是出國，是他人生的重要抉擇。= Ở lại quê hay ra nước ngoài là lựa chọn quan trọng trong đời anh ấy. ‖ 選擇 dùng chung. ‖
見解 ‖ danh từ ‖ kiến giải, quan điểm ‖ Thường kèm đánh giá: 獨到, 深刻. ‖ 獨到的見解；發表見解 ‖ 她對教育問題有獨到的見解。= Cô ấy có quan điểm độc đáo về vấn đề giáo dục. ‖ 看法 là khẩu ngữ. ‖
獨到 ‖ tính từ ‖ độc đáo, riêng có ‖ Đi với 見解, 眼光, 之處. ‖ 獨到的見解；獨到之處 ‖ 這位導演的拍攝手法有獨到之處。= Thủ pháp quay của đạo diễn này có nét độc đáo riêng. ‖ 獨特 dùng rộng hơn. ‖
動機 ‖ danh từ ‖ động cơ ‖ Lý do bên trong của hành động. ‖ 學習動機；犯罪動機 ‖ 了解學生的學習動機很重要。= Hiểu động cơ học tập của học sinh rất quan trọng. ‖ 目的 = mục đích. ‖
根源 ‖ danh từ ‖ nguồn gốc, căn nguyên ‖ Của vấn đề, mâu thuẫn. ‖ 問題的根源；找出根源 ‖ 要解決問題，必須先找出根源。= Muốn giải quyết vấn đề phải tìm ra căn nguyên trước. ‖ 原因 = nguyên nhân (chung). ‖
本質 ‖ danh từ ‖ bản chất ‖ Thường trong 從本質上說. ‖ 問題的本質；本質上 ‖ 這兩件事在本質上是一樣的。= Hai việc này về bản chất là như nhau. ‖ 本性 = bản tính (con người). ‖
局面 ‖ danh từ ‖ cục diện, tình hình ‖ Thường đi với 打開, 控制, 扭轉. ‖ 控制局面；打開新局面 ‖ 新產品為公司打開了新局面。= Sản phẩm mới mở ra cục diện mới cho công ty. ‖ 情況 dùng chung. ‖
困境 ‖ danh từ ‖ hoàn cảnh khó khăn ‖ 陷入／擺脫 困境. ‖ 陷入困境；擺脫困境 ‖ 這家工廠正面臨經營困境。= Nhà máy này đang gặp khó khăn kinh doanh. ‖ ‖ 
處境 ‖ danh từ ‖ tình cảnh, hoàn cảnh (thường khó) ‖ Hoàn cảnh của một người, nhóm. ‖ 處境艱難；理解他的處境 ‖ 我們應該體諒他的處境。= Chúng ta nên thông cảm cho hoàn cảnh của anh ấy. ‖ 困境 nhấn mạnh khó khăn. ‖
地步 ‖ danh từ ‖ mức, nông nỗi ‖ Thường trong 到了…的地步 (thường xấu). ‖ 到了…的地步 ‖ 他忙到了連飯都沒時間吃的地步。= Anh ấy bận đến nỗi không có thời gian ăn. ‖ 程度 trung tính. ‖
利弊 ‖ danh từ ‖ lợi và hại ‖ Đi với 權衡, 衡量, 分析. ‖ 權衡利弊；分析利弊 ‖ 每種方案都有利弊。= Phương án nào cũng có lợi có hại. ‖ 優缺點 = ưu nhược điểm. ‖
成效 ‖ danh từ ‖ hiệu quả, kết quả đạt được ‖ 有成效／成效顯著. ‖ 成效顯著；初見成效 ‖ 這項政策已初見成效。= Chính sách này đã bước đầu có hiệu quả. ‖ 效果 dùng chung. ‖
方針 ‖ danh từ ‖ phương châm, đường lối ‖ Của tổ chức, chính phủ. ‖ 政策方針；經營方針 ‖ 公司調整了今年的經營方針。= Công ty điều chỉnh đường lối kinh doanh năm nay. ‖ ‖ 
規範 ‖ danh từ／động từ ‖ quy phạm, chuẩn mực; quy chuẩn hóa ‖ 符合規範／規範…行為. ‖ 行為規範；規範市場 ‖ 政府訂定法規來規範網路交易。= Chính phủ ban hành quy định để chuẩn hóa giao dịch trực tuyến. ‖ 規定 = quy định cụ thể. ‖
共鳴 ‖ danh từ ‖ sự đồng cảm, cộng hưởng ‖ 引起共鳴 là cụm thường gặp. ‖ 引起共鳴；產生共鳴 ‖ 這首歌引起了許多年輕人的共鳴。= Bài hát này khiến nhiều người trẻ đồng cảm. ‖ ‖ 
感觸 ‖ danh từ ‖ cảm xúc, suy ngẫm ‖ 很有感觸／感觸良多. ‖ 感觸良多；深有感觸 ‖ 回到母校，他感觸良多。= Trở lại trường cũ, anh ấy có nhiều suy ngẫm. ‖ 感想 = cảm tưởng (nêu ra). ‖
抱負 ‖ danh từ ‖ hoài bão ‖ Mục tiêu lớn của đời người. ‖ 遠大的抱負；實現抱負 ‖ 他從小就有遠大的抱負。= Từ nhỏ anh ấy đã có hoài bão lớn. ‖ 夢想 = ước mơ. ‖
憧憬 ‖ động từ／danh từ ‖ mong đợi, khát khao (tương lai tốt đẹp) ‖ 對…充滿憧憬. ‖ 憧憬未來；充滿憧憬 ‖ 畢業生對未來充滿憧憬。= Sinh viên tốt nghiệp tràn đầy mong đợi về tương lai. ‖ ‖ 
誠摯 ‖ tính từ ‖ chân thành (trang trọng) ‖ Thư từ, diễn văn. ‖ 誠摯感謝；誠摯邀請 ‖ 誠摯邀請您蒞臨本次活動。= Trân trọng kính mời quý vị đến dự hoạt động lần này. ‖ 真誠 dùng chung. ‖
謹慎 ‖ tính từ ‖ thận trọng ‖ Cẩn thận trong lời nói, quyết định. ‖ 謹慎行事；小心謹慎 ‖ 投資要謹慎，不要盲目跟風。= Đầu tư phải thận trọng, đừng chạy theo đám đông. ‖ 小心 là khẩu ngữ. ‖
草率 ‖ tính từ ‖ qua loa, hấp tấp ‖ Làm không suy xét kỹ. ‖ 草率決定；草率了事 ‖ 這麼重要的事不能草率決定。= Chuyện quan trọng thế không thể quyết định qua loa. ‖ 謹慎 (trái nghĩa). ‖
果斷 ‖ tính từ ‖ quả quyết, dứt khoát ‖ Ra quyết định nhanh, đúng lúc. ‖ 果斷決定；做事果斷 ‖ 面對危機，他果斷地做出決定。= Đối mặt khủng hoảng, anh ấy dứt khoát ra quyết định. ‖ ‖ 
固執 ‖ tính từ ‖ cố chấp, bảo thủ ‖ Mang ý chê. ‖ 個性固執；固執己見 ‖ 他太固執了，聽不進別人的意見。= Anh ấy quá cố chấp, không nghe ý kiến người khác. ‖ 堅持 trung tính hoặc khen. ‖
脆弱 ‖ tính từ ‖ mong manh, yếu ớt ‖ Tình cảm, hệ sinh thái, sức khỏe. ‖ 心理脆弱；脆弱的生態 ‖ 這裡的生態環境非常脆弱。= Môi trường sinh thái ở đây rất mong manh. ‖ ‖ 
殘酷 ‖ tính từ ‖ tàn khốc, khắc nghiệt ‖ Hiện thực, chiến tranh, cạnh tranh. ‖ 殘酷的現實；競爭殘酷 ‖ 市場競爭非常殘酷。= Cạnh tranh thị trường rất khắc nghiệt. ‖ ‖ 
慘重 ‖ tính từ ‖ nặng nề (thiệt hại) ‖ Đi với 損失, 傷亡. ‖ 損失慘重；傷亡慘重 ‖ 這次水災造成的損失慘重。= Trận lũ này gây thiệt hại nặng nề. ‖ 嚴重 dùng rộng hơn. ‖
艱鉅 ‖ tính từ ‖ gian khổ, nặng nề (nhiệm vụ) ‖ Đi với 任務, 工作. ‖ 艱鉅的任務 ‖ 重建工作是一項艱鉅的任務。= Tái thiết là một nhiệm vụ gian nan. ‖ 艱難 = khó khăn (hoàn cảnh). ‖
可觀 ‖ tính từ ‖ đáng kể, khá lớn ‖ Số tiền, thu nhập, quy mô. ‖ 收入可觀；數目可觀 ‖ 這份兼職的收入相當可觀。= Thu nhập từ việc làm thêm này khá đáng kể. ‖ ‖ 
可行 ‖ tính từ ‖ khả thi ‖ Kế hoạch, phương án. ‖ 可行性；切實可行 ‖ 這個計畫在技術上是可行的。= Kế hoạch này khả thi về mặt kỹ thuật. ‖ ‖ 
短暫 ‖ tính từ ‖ ngắn ngủi ‖ Thời gian ngắn. ‖ 短暫停留；短暫的一生 ‖ 我們在東京短暫停留了一天。= Chúng tôi dừng chân ngắn ở Tokyo một ngày. ‖ 短 là khẩu ngữ. ‖
均衡 ‖ tính từ ‖ cân bằng, cân đối ‖ 飲食, 發展. ‖ 營養均衡；均衡發展 ‖ 飲食要均衡，不要挑食。= Ăn uống phải cân đối, đừng kén ăn. ‖ 平衡 dùng rộng hơn. ‖
公認 ‖ động từ ‖ được công nhận rộng rãi ‖ 公認的…／被公認為…. ‖ 公認的事實；被公認為 ‖ 他被公認為這個領域的專家。= Ông ấy được công nhận là chuyên gia trong lĩnh vực này. ‖ ‖ 
非凡 ‖ tính từ ‖ phi thường ‖ Khen thành tựu, tài năng. ‖ 成就非凡；意義非凡 ‖ 這場比賽對他來說意義非凡。= Trận đấu này có ý nghĩa đặc biệt với anh ấy. ‖ ‖ 
從容 ‖ tính từ ‖ ung dung, bình tĩnh ‖ Không vội vàng, không hoảng. ‖ 從容不迫；從容應對 ‖ 面對記者的問題，她從容應對。= Trước câu hỏi của phóng viên, cô ấy ung dung đối đáp. ‖ ‖ 
湊巧 ‖ tính từ ‖ trùng hợp, may sao ‖ Thường trong 真湊巧／不湊巧. ‖ 真湊巧；不湊巧 ‖ 真不湊巧，他剛出門。= Thật không may, anh ấy vừa ra ngoài. ‖ 恰好 = vừa khéo. ‖
連帶 ‖ tính từ／động từ ‖ liên đới, kéo theo ‖ 連帶責任／連帶影響. ‖ 連帶責任；連帶影響 ‖ 油價上漲，連帶使物價上升。= Giá dầu tăng kéo theo vật giá tăng. ‖ ‖ 
落得 ‖ động từ ‖ chuốc lấy, rơi vào (kết cục xấu) ‖ 落得 + kết cục xấu. ‖ 落得…的下場 ‖ 他貪心不足，最後落得一無所有。= Anh ấy tham lam không đáy, cuối cùng trắng tay. ‖ ‖ 
`);
