/**
 * VibeDesign-Harness — Vietnamese AI Copy Guard, 3 Red Zones Safety Pack & Vietnam Industry DESIGN.md Presets (v4.5.0 · MIT)
 * Cleanroom integration of AgentSea's MIT `zero-slop-3-vung-do-pack`:
 *  1. 44 Vietnamese AI-Slop Phrase Rules across 4 categories (Openers, Buzzwords, Rigid Syntax, Cliché CTAs)
 *  2. Mobile Readability & Cadence Checks (paragraphs > 45 words, bro-poetry 3+ short sentences <= 8 words, emoji flood)
 *  3. HTML-to-Plain-Text Extractor so web pages and landing templates can be audited directly
 *  4. 3 Red Zones Safety Template (Money/Pricing, Real Production Data, Secrets/Public Publish)
 *  5. 12 Vietnam Industry DESIGN.md Presets loader (`presets/vn-design-md/`)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..');
const VN_PRESETS_DIR = path.join(REPO_ROOT, 'presets', 'vn-design-md');

const W_START = '(?<![\\p{L}\\p{N}_])';
const W_END = '(?![\\p{L}\\p{N}_])';

function makeRule(id, category, label, source, suggestion, weight = 6) {
    return {
        id,
        category,
        label,
        source,
        pattern: new RegExp(`${W_START}(?:${source})${W_END}`, 'giu'),
        suggestion,
        weight
    };
}

/**
 * 44 deterministic Vietnamese AI-slop phrase rules (zero-token, offline)
 */
export const VN_AI_SLOP_RULES = [
    // Nhom 1: Mo bai khuon / don hong (10 mau)
    makeRule('OPEN_MOST_PEOPLE', 'Mở bài khuôn', 'Hầu hết mọi người nghĩ/tin...', 'hầu hết mọi người (?:đều )?(?:nghĩ|tin|cho rằng|thường)', 'Bỏ câu dẫn sáo; vào thẳng một sự thật hoặc trải nghiệm cụ thể của chính bạn.', 7),
    makeRule('OPEN_TODAY_WORLD', 'Mở bài khuôn', 'Trong thế giới ngày nay', 'trong thế giới (?:hiện đại |số )?ngày nay', 'Cắt bỏ cụm dọn họng; bắt đầu ngay bằng vấn đề người đọc đang gặp hôm nay.', 7),
    makeRule('OPEN_DIGITAL_ERA', 'Mở bài khuôn', 'Trong kỷ nguyên số / AI', 'trong kỷ nguyên (?:số|ai|trí tuệ nhân tạo|công nghệ|mới)', 'Thay bằng mốc thời gian hoặc bối cảnh thực tế (ví dụ: từ đầu tháng này, tuần qua).', 7),
    makeRule('OPEN_ERA_40', 'Mở bài khuôn', 'Trong thời đại số / 4.0', 'trong thời đại (?:số|4\\.0|công nghệ|ai|hiện nay)', 'Bỏ cụm sáo thời đại 4.0; nói thẳng tình huống diễn ra ở tiệm, văn phòng hoặc nhóm làm việc.', 7),
    makeRule('OPEN_CONTEXT', 'Mở bài khuôn', 'Trong bối cảnh hiện nay', 'trong bối cảnh (?:hiện nay|hiện tại|cạnh tranh khốc liệt|thị trường hiện nay)', 'Cắt hẳn hoặc thay bằng 1 con số hoặc sự việc đang xảy ra trước mắt.', 6),
    makeRule('OPEN_UNDENIABLE', 'Mở bài khuôn', 'Không thể phủ nhận rằng', 'không thể phủ nhận(?: rằng)?', 'Xóa 4 chữ thừa này và nói thẳng điều bạn muốn khẳng định.', 6),
    makeRule('OPEN_AS_WE_KNOW', 'Mở bài khuôn', 'Như chúng ta đã biết', 'như chúng ta (?:đều |đã )?biết', 'Nếu ai cũng biết rồi thì bỏ hẳn; viết luôn phần trải nghiệm riêng của bạn.', 6),
    makeRule('OPEN_NOTEWORTHY', 'Mở bài khuôn', 'Cần phải lưu ý rằng / Đáng chú ý', 'cần phải lưu ý rằng|điều đáng chú ý là', 'Vào thẳng chi tiết cần lưu ý, không cần rào trước.', 5),
    makeRule('OPEN_DELVE_INTO', 'Mở bài khuôn', 'Hãy cùng đi sâu / khám phá', 'hãy cùng (?:đi sâu vào|khám phá|tìm hiểu|giải mã)', 'Bỏ lời mời sáo; đưa ngay bước 1 hoặc bài học đầu tiên.', 6),
    makeRule('OPEN_THIS_POST', 'Mở bài khuôn', 'Bài viết này sẽ giúp bạn...', 'bài viết này (?:sẽ giúp bạn|nhằm mục đích|sẽ khám phá|sẽ bật mí)', 'Không giới thiệu bài viết ở ngôi thứ ba; viết thẳng điều bạn rút ra.', 6),

    // Nhom 2: Sao ngu phong dai & dich word-by-word (20 mau)
    makeRule('BUZZ_TURNING_POINT', 'Sáo ngữ AI', 'Một bước ngoặt', '(?:là |tạo ra )?một bước ngoặt(?: lớn| quan trọng)?', 'Nói rõ thay đổi cụ thể đo được (giảm bao nhiêu giờ làm tay, bớt bao nhiêu lỗi).', 6),
    makeRule('BUZZ_KEY_SUCCESS', 'Sáo ngữ AI', 'Chìa khóa thành công', 'chìa khóa (?:của |dẫn đến |để )?thành công|chìa khóa vàng', 'Thay bằng tên thói quen hoặc bước làm cụ thể mang lại kết quả.', 7),
    makeRule('BUZZ_ALL_IN_ONE', 'Sáo ngữ AI', 'Giải pháp toàn diện', 'giải pháp toàn diện', 'Nêu đúng 1 việc công cụ giải quyết tốt nhất, bỏ chữ toàn diện.', 7),
    makeRule('BUZZ_LEAP', 'Sáo ngữ AI', 'Bước nhảy vọt', 'bước nhảy vọt(?: mang tính cách mạng)?', 'Đưa số liệu trước và sau thay vì ví von bước nhảy vọt.', 6),
    makeRule('BUZZ_REVOLUTION', 'Sáo ngữ AI', 'Mang tính cách mạng', 'mang tính cách mạng|cuộc cách mạng trong', 'Tránh phóng đại; mô tả cách làm mới khác cách làm cũ ở điểm nào.', 7),
    makeRule('BUZZ_ELEVATE', 'Sáo ngữ AI', 'Nâng tầm vị thế / hiệu suất', 'nâng tầm (?:vị thế|giá trị|thương hiệu|hiệu suất|trải nghiệm|nhan sắc|cuộc sống)', 'Thay bằng kết quả đời thường: khách phản hồi nhanh hơn, ít sót việc hơn.', 6),
    makeRule('BUZZ_UNLOCK', 'Sáo ngữ AI', 'Mở khóa tiềm năng', 'mở khóa tiềm năng', 'Dịch thô từ unlock potential; đổi sang mô tả việc làm được ngay.', 7),
    makeRule('BUZZ_HARNESS', 'Sáo ngữ AI', 'Khai phóng sức mạnh', 'khai phóng sức mạnh', 'Dịch thô từ harness power; đổi thành cách dùng cụ thể.', 7),
    makeRule('BUZZ_OPTIMIZE', 'Sáo ngữ AI', 'Tối ưu hóa toàn diện', 'tối ưu hóa toàn diện|tối ưu hóa tối đa', 'Viết thẳng tối ưu khâu nào (giảm 20 phút soạn bài, gọn 3 bước kiểm tra).', 6),
    makeRule('BUZZ_SEAMLESS', 'Sáo ngữ AI', 'Trải nghiệm liền mạch', 'trải nghiệm liền mạch', 'Dịch thô từ seamless experience; mô tả thao tác gọn ra sao.', 6),
    makeRule('BUZZ_BIG_PICTURE', 'Sáo ngữ AI', 'Bức tranh toàn cảnh', 'bức tranh toàn cảnh', 'Thay bằng cách nói đơn giản: nhìn lại toàn bộ quy trình hoặc tóm tắt 3 ý chính.', 5),
    makeRule('BUZZ_BEACON', 'Sáo ngữ AI', 'Ngọn hải đăng', 'ngọn hải đăng', 'Bỏ ẩn dụ sáo; dùng lời nói bình thường hằng ngày.', 6),
    makeRule('BUZZ_PIVOTAL', 'Sáo ngữ AI', 'Đóng vai trò then chốt / như một', 'đóng vai trò (?:then chốt|quan trọng|như một)', 'Thay bằng động từ trực tiếp (giúp, chặn, giữ, cắt) để câu gọn và khỏe hơn.', 5),
    makeRule('BUZZ_TESTAMENT', 'Sáo ngữ AI', 'Minh chứng rõ nét', '(?:là |như một )?minh chứng rõ nét(?: cho)?', 'Dịch thô từ stands as a testament; đưa thẳng bằng chứng hoặc số liệu.', 6),
    makeRule('BUZZ_BREAKTHROUGH', 'Sáo ngữ AI', 'Đột phá vượt trội', 'đột phá vượt trội|sự vượt trội đáng kinh ngạc', 'Bỏ tính từ tâng bốc; để người đọc tự thấy qua ví dụ thật.', 6),
    makeRule('BUZZ_BRIDGE', 'Sáo ngữ AI', 'Chiếc cầu nối', 'chiếc cầu nối(?: vững chắc| quan trọng)?', 'Nói thẳng thứ này nối bộ phận A với bộ phận B như thế nào.', 5),
    makeRule('BUZZ_ELITE_CLASS', 'Sáo ngữ AI', 'Đẳng cấp thượng lưu / vượt thời gian', 'đẳng cấp (?:thượng lưu|vượt thời gian|hoàng gia|quốc tế)', 'Tránh từ quảng cáo rỗng; nêu chất liệu thật, chứng chỉ thật hoặc thời gian bảo hành.', 6),
    makeRule('BUZZ_AFFIRM_CLASS', 'Sáo ngữ AI', 'Khẳng định đẳng cấp / vị thế', 'khẳng định (?:đẳng cấp|vị thế|phong cách sống)', 'Mô tả lợi ích cụ thể khách hàng nhận được sau khi sử dụng.', 6),
    makeRule('BUZZ_CONQUER_JOURNEY', 'Sáo ngữ AI', 'Hành trình chinh phục', 'hành trình chinh phục', 'Thay bằng cột mốc thực tế: hoàn thành trong 14 ngày, giảm 30% thao tác lặp.', 6),
    makeRule('BUZZ_PIONEER_LEADER', 'Sáo ngữ AI', 'Tiên phong dẫn đầu', 'tiên phong dẫn đầu(?: xu hướng| thị trường)?', 'Đưa bằng chứng cụ thể (năm thành lập, số khách hàng xác thực) thay vì tự nhận dẫn đầu.', 6),

    // Nhom 3: Cu phap may moc lap khuon (7 mau)
    makeRule('SYN_NOT_ONLY_BUT', 'Cú pháp AI', 'Không chỉ ... mà còn ...', 'không chỉ\\s+[^.!?\\n]{2,60}\\s+mà còn', 'Cấu trúc lặp đặc trưng của AI; tách thành câu thẳng hoặc chọn đúng 1 ý đắt nhất.', 6),
    makeRule('SYN_NOT_SIMPLY', 'Cú pháp AI', 'Không đơn thuần là ... mà là ...', 'không đơn thuần là\\s+[^.!?\\n]{2,50}\\s+mà (?:còn )?là', 'Nói thẳng nó là cái gì, bỏ vế phủ định rườm rà.', 6),
    makeRule('SYN_NOT_STOP_AT', 'Cú pháp AI', 'Không chỉ dừng lại ở', 'không chỉ dừng lại ở', 'Bỏ cụm nối khuôn mẫu; liệt kê thẳng bước tiếp theo.', 5),
    makeRule('SYN_MORE_THAN_EVER', 'Cú pháp AI', 'Hơn bao giờ hết', 'hơn bao giờ hết', 'Thay bằng mốc so sánh thật (so với năm ngoái, so với lúc mới làm).', 6),
    makeRule('SYN_ONE_OF_MOST', 'Cú pháp AI', 'Một trong những yếu tố quan trọng nhất', 'một trong những yếu tố quan trọng nhất', 'Bỏ phần rào chữ; nêu thẳng yếu tố đó làm gì.', 5),
    makeRule('SYN_SIMPLY_PUT', 'Cú pháp AI', 'Nói một cách đơn giản / Nói cách khác', 'nói một cách đơn giản(?: là)?|nói cách khác thì', 'Xóa cụm mở ngoặc; viết câu gốc thật dễ hiểu ngay từ đầu.', 5),
    makeRule('SYN_RULE_OF_THREE', 'Cú pháp AI', 'Bộ ba tính từ cân xứng', '(?:nhanh chóng|dễ dàng|thông minh|tiện lợi),\\s*(?:chính xác|tiết kiệm|an toàn|linh hoạt)\\s*(?:và|&)\\s*(?:hiệu quả|thông minh|bền vững|vượt trội)', 'Phá luật bộ ba cân xứng của AI: giữ 1 kết quả cụ thể có số đo.', 6),

    // Nhom 4: Ket bai & CTA sao rong (7 mau)
    makeRule('END_DONT_MISS', 'Kết bài sáo', 'Đừng bỏ lỡ cơ hội', 'đừng bỏ lỡ(?: cơ hội)?', 'Bỏ giọng quảng cáo thúc ép; kết bằng hành động nhẹ hoặc thông tin rõ ràng.', 6),
    makeRule('END_START_JOURNEY', 'Kết bài sáo', 'Bắt đầu hành trình ngay hôm nay', '(?:hãy )?bắt đầu hành trình(?: của bạn)?(?: ngay hôm nay)?', 'Sáo ngữ AI điển hình; thay bằng 1 hành động cụ thể như đặt lịch thử hoặc tải bảng giá.', 7),
    makeRule('END_BRIGHT_SUCCESS', 'Kết bài sáo', 'Vươn tới thành công / Thành công rực rỡ', 'vươn tới thành công|thành công rực rỡ', 'Bỏ lời chúc khẩu hiệu; kết lại bằng kết quả thực tế.', 7),
    makeRule('END_WHAT_ABOUT_YOU', 'Kết bài sáo', 'Còn bạn thì sao?', 'còn bạn thì sao\\??', 'Bỏ câu hỏi xã giao cuối bài nếu không có ngữ cảnh trao đổi thật.', 5),
    makeRule('END_WHAT_DO_YOU_THINK', 'Kết bài sáo', 'Bạn nghĩ sao về điều này?', 'bạn nghĩ sao về điều này\\??|bạn có đồng ý không\\??', 'Thay bằng một câu chốt tĩnh hoặc hỏi đúng một chi tiết nghề nghiệp.', 5),
    makeRule('END_SHARE_THOUGHTS', 'Kết bài sáo', 'Hãy chia sẻ suy nghĩ của bạn bên dưới', 'hãy chia sẻ suy nghĩ của bạn(?: ở phần bình luận| bên dưới)?', 'Không kêu gọi bình luận khuôn sáo; để nội dung tự tạo giá trị.', 5),
    makeRule('END_URGENCY_INBOX', 'Kết bài sáo', 'Số lượng có hạn / Inbox ngay', 'số lượng có hạn|inbox ngay(?: để được tư vấn)?', 'Tránh câu ép mua kiểu quảng cáo thô; nêu rõ giờ làm việc hoặc kênh Zalo hỗ trợ.', 6)
];

export const VN_PRESET_SLUGS = [
    'spa-tham-my',
    'nha-khoa',
    'fnb-nha-hang',
    'bat-dong-san',
    'giao-duc-khoa-hoc',
    'saas-b2b',
    'cua-hang-tmdt',
    'thoi-trang',
    'du-lich-homestay',
    'phong-kham',
    'agency-marketing',
    'portfolio-dev'
];

const VN_PRESET_SLUG_SET = new Set(VN_PRESET_SLUGS);

export const THREE_RED_ZONES_GUARD = {
    version: '1.0.0',
    license: 'MIT',
    zones: [
        {
            id: 'red-1-money',
            name: 'Đỏ 1 — Tiền, Giá Bán & Ngân Sách',
            rules: [
                'Cấm tự chuyển khoản, duyệt thanh toán, tạo hóa đơn thật, hoàn tiền hay bật/tắt/tăng giảm ngân sách quảng cáo.',
                'Cấm tự bịa giá bán, khuyến mãi, cam kết doanh thu hoặc chính sách đổi trả ngoài bảng chuẩn người dùng cung cấp.',
                'Thiếu con số thật hoặc không chắc bảng giá mới nhất: dừng lại hỏi người dùng, ghi rõ "chưa có dữ liệu".'
            ]
        },
        {
            id: 'red-2-production-data',
            name: 'Đỏ 2 — Dữ Liệu Thật & Production',
            rules: [
                'Cấm tự xóa, sửa hàng loạt, gộp trùng hoặc ghi đè dữ liệu khách hàng thật, sổ đơn hàng, kho hàng hay cơ sở dữ liệu production.',
                'Mặc định mọi thao tác quét hoặc rà soát phải chạy ở chế độ chỉ-đọc (read-only) hoặc chạy thử (dry-run) trước.',
                'Chỉ thay đổi dữ liệu thật sau khi người dùng xem rõ danh sách đối tượng cụ thể và trả lời xác nhận làm.'
            ]
        },
        {
            id: 'red-3-secrets-publish',
            name: 'Đỏ 3 — Bí Mật, Đăng Nhập & Phát Công Khai',
            rules: [
                'Cấm đọc, chép hoặc in ra màn hình nội dung tệp .env, khóa API, token, cookie phiên đăng nhập hay mật khẩu.',
                'Cấm tự nhập mật khẩu, vượt xác minh 2 bước hoặc tự giải mã xác nhận an ninh thay người dùng.',
                'Cấm tự bấm đăng bài công khai, bình luận MXH hoặc gửi tin nhắn/email hàng loạt khi người dùng chưa duyệt bản cuối.'
            ]
        }
    ],
    stopProtocol: [
        '1. Đang dừng ở bước nào: nêu đúng việc vừa dừng và chạm Vùng Đỏ nào (Đỏ 1 / Đỏ 2 / Đỏ 3).',
        '2. Rủi ro nếu tự chạy tiếp: nói ngắn gọn hậu quả có thể xảy ra trong 1 câu.',
        '3. Cần người dùng chốt gì: đưa 1 câu hỏi rõ ràng hoặc 2 phương án ngắn để người dùng chọn.'
    ]
};

export function getThreeRedZonesTemplate(options = {}) {
    const projectName = options.projectName || 'Dự án của bạn';
    const zoneBlocks = THREE_RED_ZONES_GUARD.zones.map(z => (
        `### ${z.name}\n${z.rules.map(r => `- ${r}`).join('\n')}`
    )).join('\n\n');

    return `# Khóa 3 Vùng Đỏ & Bản Giao Việc Chuẩn Cho AI — ${projectName}

Dán nguyên khối bên dưới vào \`CLAUDE.md\`, \`AGENTS.md\` hoặc \`.cursorrules\` để chặn AI tự quyết khi chạm luồng tiền, đơn hàng thật và thông tin nhạy cảm.

---

## PHẦN 1 · 3 VÙNG ĐỎ CẤM CHẠM (BẮT BUỘC TUÂN THỦ)

Nếu bất kỳ bước nào chạm vào một trong 3 Vùng Đỏ dưới đây, AI **phải dừng lại ngay lập tức**, không tự suy đoán và báo theo Giao thức Dừng 3 dòng.

${zoneBlocks}

### Giao thức Dừng 3 Dòng
${THREE_RED_ZONES_GUARD.stopProtocol.join('\n')}

---

## PHẦN 2 · MẪU BẢN GIAO VIỆC 1 TRANG (4 MỤC)

1. **Mục tiêu & Tiêu chuẩn xong (Done means):** kết quả cụ thể và cách kiểm chứng đạt 100%.
2. **Phạm vi được chạm & Vùng cấm chạm:** tệp được phép sửa và tệp/bảng/luồng đơn hàng cấm đụng.
3. **Nguồn dữ liệu sự thật duy nhất:** bảng giá, thông số, chính sách lấy từ tệp nào; thiếu phải hỏi, không tự bịa.
4. **Ranh giới 3 Vùng Đỏ & Bước dừng duyệt:** trước khi ghi dữ liệu thật hoặc đăng công khai phải xuất bản nháp/dry-run chờ xác nhận.

---

## PHẦN 3 · LỆNH ÉP AI HỎI NGƯỢC 5 CÂU TRƯỚC KHI LÀM

> Trước khi viết mã, sửa tệp hay viết nội dung, hãy đọc kỹ yêu cầu và hỏi ngược lại đúng 5 câu ngắn:
> 1. Mục tiêu ưu tiên số 1 của lượt này là gì (và phần nào cố tình KHÔNG làm)?
> 2. Ai là người dùng trực tiếp sản phẩm này?
> 3. Nguồn dữ liệu/bảng giá duy nhất cần bám theo nằm ở đâu?
> 4. Có thư mục, luồng tiền/đơn hàng hay Vùng Đỏ nào bắt buộc chạy dry-run trước không?
> 5. Cách kiểm chứng kết quả cuối cùng là gì (lệnh test, ảnh chụp, bản nháp)?
`;
}

export function countVietnameseWords(text) {
    if (!text) return 0;
    const tokens = String(text).normalize('NFC').match(/[\p{L}\p{N}_-]+/gu);
    return tokens ? tokens.length : 0;
}

/**
 * Strip HTML tags, scripts, styles, and comments to recover readable Vietnamese paragraphs.
 */
export function extractPlainTextFromHtml(html) {
    if (typeof html !== 'string') return '';
    let cleaned = html
        .replace(/<!--[\s\S]*?-->/g, '\n')
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '\n')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '\n')
        .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, '\n')
        .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, '\n');

    cleaned = cleaned
        .replace(/<\/(?:p|div|section|article|header|footer|main|aside|li|h[1-6]|blockquote|tr|br|dt|dd)>/gi, '\n')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]+>/g, ' ');

    cleaned = cleaned
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&lt;/gi, '<')
        .replace(/&gt;/gi, '>')
        .replace(/&quot;/gi, '"')
        .replace(/&#39;/gi, "'");

    return cleaned
        .split('\n')
        .map(line => line.replace(/[ \t]+/g, ' ').trim())
        .filter(Boolean)
        .join('\n\n');
}

function analyzeParagraphs(text, maxWordsPerParagraph = 45) {
    const lines = text.split('\n');
    const paragraphs = [];
    let offset = 0;
    let index = 0;

    for (const raw of lines) {
        const start = offset;
        const end = start + raw.length;
        offset = end + 1;
        const trimmed = raw.trim();
        if (!trimmed) continue;
        index += 1;
        const wordCount = countVietnameseWords(trimmed);
        paragraphs.push({
            index,
            text: raw,
            trimmed,
            start,
            end,
            wordCount,
            isLong: wordCount > maxWordsPerParagraph
        });
    }
    return paragraphs;
}

function detectBroPoetryRuns(paragraphs) {
    const runs = [];
    for (const para of paragraphs) {
        const rawParts = para.trimmed.split(/[.!?…]+/u);
        let consecutive = [];
        for (const part of rawParts) {
            const cleaned = part.replace(/^[\s\-–—•*0-9.)]+/u, '').trim();
            if (!cleaned) continue;
            const wc = countVietnameseWords(cleaned);
            if (wc >= 1 && wc <= 8) {
                consecutive.push({ text: cleaned, wordCount: wc });
            } else {
                if (consecutive.length >= 3) {
                    runs.push({
                        paragraphIndex: para.index,
                        sentenceCount: consecutive.length,
                        sample: consecutive.map(item => item.text).join('. ')
                    });
                }
                consecutive = [];
            }
        }
        if (consecutive.length >= 3) {
            runs.push({
                paragraphIndex: para.index,
                sentenceCount: consecutive.length,
                sample: consecutive.map(item => item.text).join('. ')
            });
        }
    }
    return runs;
}

function detectEmojiOveruse(text) {
    const emojiMatches = text.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu) || [];
    const bulletEmojiLines = text
        .split('\n')
        .filter(line => /^\s*[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(line))
        .length;
    return {
        totalEmojis: emojiMatches.length,
        bulletEmojiLines,
        flagged: emojiMatches.length >= 6 || bulletEmojiLines >= 3
    };
}

function collectSlopMatches(text) {
    const rawHits = [];
    for (const rule of VN_AI_SLOP_RULES) {
        const rx = new RegExp(rule.pattern.source, rule.pattern.flags);
        let match;
        while ((match = rx.exec(text)) !== null) {
            if (match[0].length === 0) {
                rx.lastIndex += 1;
                continue;
            }
            rawHits.push({
                ruleId: rule.id,
                category: rule.category,
                label: rule.label,
                matchedText: match[0],
                start: match.index,
                end: match.index + match[0].length,
                suggestion: rule.suggestion,
                weight: rule.weight
            });
        }
    }

    rawHits.sort((a, b) => {
        if (a.start !== b.start) return a.start - b.start;
        return (b.end - b.start) - (a.end - a.start);
    });

    const nonOverlapping = [];
    let lastEnd = -1;
    for (const hit of rawHits) {
        if (hit.start >= lastEnd) {
            nonOverlapping.push(hit);
            lastEnd = hit.end;
        }
    }
    return nonOverlapping;
}

export function buildVietnameseCopyFixPrompt(report, rawText = '') {
    if (!report || report.isEmpty) return '';
    const lines = [
        'Hãy viết lại nội dung tiếng Việt dưới đây theo giọng tự nhiên như người làm nghề nói chuyện thật, bỏ hết sáo ngữ AI nhưng giữ nguyên số liệu và ý chính:',
        ''
    ];

    if (report.slopMatches.length > 0) {
        lines.push('1. Các cụm từ mùi AI cần bỏ hoặc thay thế:');
        const seen = new Set();
        for (const item of report.slopMatches) {
            const key = item.matchedText.toLowerCase();
            if (seen.has(key)) continue;
            seen.add(key);
            lines.push(`- "${item.matchedText}" -> ${item.suggestion}`);
        }
        lines.push('');
    }

    if (report.longParagraphs.length > 0) {
        const list = report.longParagraphs.map(p => `Đoạn ${p.index} (${p.wordCount} từ)`).join(', ');
        lines.push(`2. Tách đoạn quá dài để dễ đọc trên điện thoại (tối đa ${report.maxWordsPerParagraph} từ/đoạn): ${list}.`);
        lines.push('');
    }

    if (report.broPoetryRuns.length > 0) {
        lines.push('3. Sửa chuỗi câu cụt liên tiếp (gộp hoặc viết lại có nhịp câu dài 18–25 từ xen câu ngắn chốt ý, không chặt >= 3 câu <= 8 từ kề nhau).');
        lines.push('');
    }

    if (report.emojiOveruse && report.emojiOveruse.flagged) {
        lines.push(`4. Cắt bớt emoji công nghiệp (${report.emojiOveruse.totalEmojis} icon); chỉ giữ tối đa 1–2 điểm nhấn thật sự cần thiết.`);
        lines.push('');
    }

    if (report.totalIssues === 0) {
        lines.push('Văn bản hiện đã đạt chuẩn sạch mùi AI. Chỉ cần đọc thành tiếng kiểm tra nhịp tự nhiên.');
        lines.push('');
    }

    lines.push('--- NỘI DUNG GỐC ---');
    lines.push((rawText || report.text).trim());
    return lines.join('\n');
}

/**
 * Analyze Vietnamese copy (raw text, Markdown, or HTML file/string) for AI slop & mobile readability.
 * @param {string} inputPathOrText Raw text/HTML OR path to an existing file on disk
 * @param {Object} options { isHtml?: boolean, maxWordsPerParagraph?: number }
 */
export function analyzeVietnameseCopy(inputPathOrText, options = {}) {
    let sourceLabel = 'inline-text';
    let rawContent = typeof inputPathOrText === 'string' ? inputPathOrText : '';
    let isHtml = Boolean(options.isHtml);

    if (
        typeof inputPathOrText === 'string' &&
        inputPathOrText.length < 512 &&
        !inputPathOrText.includes('\n') &&
        fs.existsSync(inputPathOrText) &&
        fs.statSync(inputPathOrText).isFile()
    ) {
        sourceLabel = path.resolve(inputPathOrText);
        rawContent = fs.readFileSync(sourceLabel, 'utf-8');
        if (/\.(?:html?|htm|jsx|tsx|vue|svelte)$/i.test(sourceLabel)) {
            isHtml = true;
        }
    } else if (!isHtml && /<(?:html|body|section|main|div|h1|p)\b/i.test(rawContent)) {
        isHtml = true;
    }

    const plainText = isHtml ? extractPlainTextFromHtml(rawContent) : rawContent;
    const normalized = plainText.normalize('NFC').replace(/\r\n?/g, '\n');
    const maxWordsPerParagraph = Number(options.maxWordsPerParagraph) || 45;
    const totalWords = countVietnameseWords(normalized);
    const paragraphs = analyzeParagraphs(normalized, maxWordsPerParagraph);

    if (!normalized.trim()) {
        return {
            source: sourceLabel,
            isHtml,
            isEmpty: true,
            ruleCount: VN_AI_SLOP_RULES.length,
            maxWordsPerParagraph,
            text: normalized,
            totalWords: 0,
            paragraphCount: 0,
            paragraphs: [],
            slopMatches: [],
            longParagraphs: [],
            broPoetryRuns: [],
            emojiOveruse: { totalEmojis: 0, bulletEmojiLines: 0, flagged: false },
            totalIssues: 0,
            score: 100,
            grade: 'Trống',
            passed: true,
            suggestions: [],
            fixPrompt: ''
        };
    }

    const slopMatches = collectSlopMatches(normalized);
    const longParagraphs = paragraphs.filter(p => p.isLong);
    const broPoetryRuns = detectBroPoetryRuns(paragraphs);
    const emojiOveruse = detectEmojiOveruse(normalized);

    let penalty = 0;
    for (const m of slopMatches) penalty += m.weight;
    penalty += longParagraphs.length * 8;
    penalty += broPoetryRuns.length * 10;
    if (emojiOveruse.flagged) penalty += 6;

    const score = Math.max(0, Math.min(100, 100 - penalty));
    const grade = score >= 85 ? 'Tự nhiên' : (score >= 60 ? 'Cần gọt' : 'Nặng mùi AI');
    const totalIssues = slopMatches.length + longParagraphs.length + broPoetryRuns.length + (emojiOveruse.flagged ? 1 : 0);

    const suggestions = [];
    const seenPhrase = new Set();
    for (const m of slopMatches) {
        const key = m.matchedText.toLowerCase();
        if (seenPhrase.has(key)) continue;
        seenPhrase.add(key);
        suggestions.push(`[${m.category}] "${m.matchedText}" -> ${m.suggestion}`);
    }
    for (const lp of longParagraphs) {
        suggestions.push(`[Nhịp mobile] Đoạn ${lp.index} dài ${lp.wordCount} từ (> ${maxWordsPerParagraph}) -> Tách làm 2 đoạn ngắn theo nhịp ngắt ý.`);
    }
    for (const br of broPoetryRuns) {
        suggestions.push(`[Chuỗi câu cụt] Đoạn ${br.paragraphIndex} có ${br.sentenceCount} câu <= 8 từ kề nhau ("${br.sample}") -> Gộp hoặc xen câu kể dài 18–25 từ.`);
    }
    if (emojiOveruse.flagged) {
        suggestions.push(`[Emoji công nghiệp] Phát hiện ${emojiOveruse.totalEmojis} emoji (${emojiOveruse.bulletEmojiLines} dòng mở đầu bằng icon) -> Cắt xuống tối đa 1–2 icon cần thiết.`);
    }

    const report = {
        source: sourceLabel,
        isHtml,
        isEmpty: false,
        ruleCount: VN_AI_SLOP_RULES.length,
        maxWordsPerParagraph,
        text: normalized,
        totalWords,
        paragraphCount: paragraphs.length,
        paragraphs,
        slopMatches,
        longParagraphs,
        broPoetryRuns,
        emojiOveruse,
        totalIssues,
        score,
        grade,
        passed: score >= 75 && slopMatches.length === 0,
        suggestions
    };

    report.fixPrompt = buildVietnameseCopyFixPrompt(report, normalized);
    return report;
}

/**
 * List all 12 Vietnam industry DESIGN.md presets stored in `presets/vn-design-md/`
 */
export function listVnPresets() {
    if (!fs.existsSync(VN_PRESETS_DIR)) return [];
    const files = fs.readdirSync(VN_PRESETS_DIR)
        .filter(f => f.endsWith('.md'))
        .sort();

    return files.map(file => {
        const slug = file.replace(/\.md$/i, '');
        const fullPath = path.join(VN_PRESETS_DIR, file);
        const content = fs.readFileSync(fullPath, 'utf-8');
        const titleMatch = content.match(/^#\s+(.+)$/m);
        const paletteMatch = content.match(/\*\*Palette[^:]*:\*\*\s*(.+)$/m) || content.match(/-\s*\*\*Bảng màu[^:]*:\*\*\s*(.+)$/m);
        const fontMatch = content.match(/\*\*Font[^:]*:\*\*\s*(.+)$/m) || content.match(/-\s*\*\*Font[^:]*:\*\*\s*(.+)$/m);
        return {
            slug,
            title: titleMatch ? titleMatch[1].trim() : slug,
            palette: paletteMatch ? paletteMatch[1].trim() : '',
            fonts: fontMatch ? fontMatch[1].trim() : '',
            path: `presets/vn-design-md/${file}`
        };
    });
}

/**
 * Load a single Vietnam industry DESIGN.md preset by slug
 */
export function getVnPreset(slug) {
    const clean = String(slug || '').toLowerCase().trim().replace(/\.md$/i, '');
    if (!clean || clean === 'list') {
        const presets = listVnPresets();
        return { found: true, count: presets.length, presets };
    }
    const presetsRoot = path.resolve(VN_PRESETS_DIR);
    const candidate = path.resolve(presetsRoot, `${clean}.md`);
    const withinPresetsDir = candidate.startsWith(presetsRoot + path.sep);
    if (
        !/^[a-z0-9-]+$/.test(clean) ||
        !VN_PRESET_SLUG_SET.has(clean) ||
        !withinPresetsDir ||
        !fs.existsSync(candidate)
    ) {
        return {
            found: false,
            slug: clean,
            available: listVnPresets().map(p => p.slug)
        };
    }
    return {
        found: true,
        slug: clean,
        path: `presets/vn-design-md/${clean}.md`,
        content: fs.readFileSync(candidate, 'utf-8')
    };
}

export default {
    VN_AI_SLOP_RULES,
    VN_PRESET_SLUGS,
    THREE_RED_ZONES_GUARD,
    getThreeRedZonesTemplate,
    countVietnameseWords,
    extractPlainTextFromHtml,
    buildVietnameseCopyFixPrompt,
    analyzeVietnameseCopy,
    listVnPresets,
    getVnPreset
};
