/* ===== Nội dung giảng giải theo bài: chủ đề, ngữ pháp, ghi chú từ vựng, phân biệt từ dễ nhầm =====
   Do Claude soạn cho người học Việt, dựa trên danh sách từ của từng bài (words.js) và nội dung các bài nghe,
   bài đọc trong web. KHÔNG chép lại bài khoá hay phần ngữ pháp in trong sách 來學華語.
   Khoá bài: 'b<số sách>-<số bài>', ví dụ 'b1-3' là sách 1 bài 3.

   CD(bài, chủ đề)                 — chủ đề ngắn của bài, hiện trong danh sách bài.
   NP(bài, {t,f,e,x,m,c})           — một điểm ngữ pháp:
        t tiêu đề · f công thức · e giải thích (xuống dòng = đoạn mới)
        x ví dụ [[câu, dịch, phân tích]] · m lỗi sai [[câu sai, câu đúng, vì sao]] · c phân biệt với cấu trúc gần giống
   TV(từ, {p,m,u,c,x,d,k})          — ghi chú kỹ cho một từ (khoá là dạng chữ Phồn đầu tiên trong words.js):
        p từ loại · m nghĩa · u cách dùng, ngữ cảnh · c cụm thường đi kèm, ngăn bằng | · x ví dụ [[câu, dịch]]
        d phân biệt với từ dễ nhầm · k mẹo ghi nhớ
   PB(bài, {t,e,x})                 — một mục phân biệt từ dễ nhầm gắn với bài.
   Trong chữ giải thích, **chữ** là in đậm; chữ Hán tự được gắn phông chữ Phồn. */
const LESSON_INFO={},GRAM={},VNOTE={},CONF=[];
function CD(k,t){LESSON_INFO[k]=t}
function NP(k,g){(GRAM[k]||(GRAM[k]=[])).push(g)}
function TV(w,n){VNOTE[w]=n}
function PB(k,c){c.ls=k;CONF.push(c)}
/* TVS(`…`) — ghi chú gọn cho mọi từ còn lại của sách 1–6 (noidung-tv*.js). Mỗi dòng một từ, các trường ngăn bằng ‖:
     từ ‖ từ loại ‖ nghĩa ‖ cách dùng ‖ cụm từ (ngăn bằng ；) ‖ ví dụ (câu = dịch, nhiều ví dụ ngăn bằng //) ‖ phân biệt ‖ mẹo nhớ
   Trường để trống thì bỏ qua (nghĩa trống thì dùng nghĩa từ điển). Từ đã có ghi chú kỹ bằng TV() giữ nguyên.
   Ghi chú gọn mang cờ s:1 để trang bài không xếp chúng vào mục "Từ trọng tâm". */
function TVS(s){s.split('\n').forEach(l=>{l=l.trim();if(!l||l[0]==='#')return;const [w,p,m,u,c,x,d,k]=l.split('‖').map(t=>(t||'').trim());
  if(!w||VNOTE[w])return;VNOTE[w]={p,m,u,c:c?c.split('；').map(t=>t.trim()).filter(Boolean).join('|'):'',
    x:x?x.split('//').map(e=>{const i=e.indexOf('=');return[e.slice(0,i).trim(),e.slice(i+1).trim()]}).filter(e=>e[0]&&e[1]):[],d,k,s:1}})}
