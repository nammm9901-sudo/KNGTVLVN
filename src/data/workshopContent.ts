export type WeatherId = 'sunny' | 'cloudy' | 'rainy' | 'storm';

export interface WeatherOption {
  id: WeatherId;
  emoji: string;
  label: string;
  battery: string;
  description: string;
  warmReply: string;
  bgClass: string;
  borderClass: string;
}

export const WEATHER_OPTIONS: WeatherOption[] = [
  {
    id: 'sunny',
    emoji: '☀️',
    label: 'Nắng nhẹ',
    battery: '80–100%',
    description: 'Khá ổn, deadline vẫn trong tầm kiểm soát.',
    warmReply:
      'Thật vui khi hôm nay năng lượng của bạn đang sáng. Hãy tranh thủ giữ nhịp nghỉ ngơi đều đặn để chiếc "pin" này bền hơn nhé.',
    bgClass: 'bg-[#fdf4df]',
    borderClass: 'border-[#f4c97a]',
  },
  {
    id: 'cloudy',
    emoji: '☁️',
    label: 'Nhiều mây',
    battery: '50–70%',
    description: 'Hơi oải, não đang "xoay vòng tròn", có chút áp lực.',
    warmReply:
      'Nhiều mây nghĩa là bạn đang cần một khoảng dừng ngắn. Hít thở sâu vài nhịp, uống ngụm nước và chọn đúng một việc nhỏ nhất thôi.',
    bgClass: 'bg-[#eef2f0]',
    borderClass: 'border-[#b9cbc3]',
  },
  {
    id: 'rainy',
    emoji: '🌧️',
    label: 'Mưa rào',
    battery: '20–40%',
    description: 'Tâm trạng hơi trĩu, chỉ muốn tắt hết thông báo.',
    warmReply:
      'Hôm nay bạn đã gồng nhiều rồi. Cho phép mình chậm lại một chút, không cần trả lời mọi tin nhắn ngay lập tức đâu.',
    bgClass: 'bg-[#e6f0ec]',
    borderClass: 'border-[#6b9e8e]',
  },
  {
    id: 'storm',
    emoji: '⛈️',
    label: 'Giông bão',
    battery: 'Dưới 10%',
    description: 'Quá tải thật sự, đang gồng hết sức để chạy tiếp.',
    warmReply:
      'Cảm ơn bạn vì đã thật thà với chính mình lúc này. Bạn không cần đi qua cơn giông một mình — hãy cân nhắc mở lời với người bạn tin cậy hoặc xem các kênh hỗ trợ ở cuối trang.',
    bgClass: 'bg-[#fbeae7]',
    borderClass: 'border-[#d97766]',
  },
];

export interface MaskCard {
  id: 'stress' | 'anxiety' | 'depression';
  label: string;
  badgeColor: string;
  povQuote: string;
  signs: string;
  studyExample: string;
}

export const MASK_CARDS: MaskCard[] = [
  {
    id: 'stress',
    label: 'Stress',
    badgeColor: 'bg-[#fdf4df] text-[#8d6418]',
    povQuote: '"Còn 3 cái deadline trong 2 ngày, thở thôi cũng thấy gấp!"',
    signs: 'Căng thẳng, mệt mỏi, dễ cáu gắt, đau vai gáy, khó thư giãn dù đã xong việc.',
    studyExample: 'Dồn bài tập cuối kỳ, ôn thi xuyên đêm, kiêm nhiệm CLB và làm thêm.',
  },
  {
    id: 'anxiety',
    label: 'Lo âu',
    badgeColor: 'bg-[#e6f0ec] text-[#3c685b]',
    povQuote: '"Lỡ mai thuyết trình nói vấp thì sao? Lỡ rớt môn rồi tụt lại so với bạn bè thì sao?"',
    signs: 'Lo lắng quá mức, bồn chồn, tim đập nhanh, khó tập trung, sợ thất bại.',
    studyExample: 'Sợ bị gọi tên trên lớp, thấp thỏm khi chờ điểm, né tránh bài thuyết trình.',
  },
  {
    id: 'depression',
    label: 'Trầm cảm',
    badgeColor: 'bg-[#f1ecf7] text-[#5e4d7a]',
    povQuote:
      '"Biết phải làm bài nhưng người như rút cạn pin, chẳng còn hứng thú với thứ mình từng thích..."',
    signs:
      'Buồn bã hoặc trống rỗng kéo dài, mất hứng thú, giảm năng lượng, rối loạn giấc ngủ/ăn uống.',
    studyExample: 'Bỏ dở môn học hay hoạt động yêu thích, tự cô lập, thấy bản thân vô giá trị.',
  },
];

export const MINI_QUIZ = {
  prompt:
    'Một sinh viên liên tục trì hoãn việc học, mất ngủ vì lo điểm số và tự thấy bản thân vô dụng sau một bài kiểm tra điểm thấp. Theo bạn, bạn ấy có thể đang đối mặt với dấu hiệu nào? (Được chọn nhiều đáp án)',
  options: [
    { id: 'A', label: 'Stress' },
    { id: 'B', label: 'Lo âu' },
    { id: 'C', label: 'Trầm cảm' },
    { id: 'D', label: 'Cả ba có thể chồng lấp' },
  ],
  takeaway:
    'Các biểu hiện rất dễ chồng lấp nhau; không phải áp lực nào cũng là bệnh lý, và một vài dấu hiệu đơn lẻ không đủ để kết luận ai đó mắc rối loạn tâm lý. Điều cần quan tâm là mức độ, thời gian kéo dài và mức ảnh hưởng đến sinh hoạt hằng ngày.',
};

export const QUICK_REACTIONS = [
  'Thức khuya chỉ vì sợ "bắt đầu làm bài thì sẽ làm dở".',
  'Mở trang cá nhân của bạn bè rồi tự thấy mình "chưa đủ giỏi".',
  'Tự nhiên mất hứng thú với chính ngành học mình từng rất thích.',
];

export const THREE_NO_COMMITMENTS = [
  {
    title: 'KHÔNG có đúng hay sai',
    detail: 'Chọn theo cảm nhận thật trong 7 ngày gần đây, đừng chọn đáp án "đẹp".',
  },
  {
    title: 'KHÔNG lưu hay công khai điểm',
    detail: 'Tính 100% trên điện thoại, không gửi về server hay thu thập tên.',
  },
  {
    title: 'KHÔNG phải chẩn đoán bệnh',
    detail: 'Chỉ là công cụ sàng lọc — bạn có quyền bỏ qua hoặc dừng bất cứ lúc nào.',
  },
];

export interface PressureStone {
  id: string;
  emoji: string;
  label: string;
}

export const PRESSURE_STONES: PressureStone[] = [
  { id: 'grades', emoji: '📚', label: 'Áp lực điểm số, thi cử' },
  { id: 'deadline', emoji: '⏰', label: 'Deadline và quản lý thời gian' },
  { id: 'family', emoji: '🏠', label: 'Kỳ vọng từ gia đình' },
  { id: 'finance', emoji: '💰', label: 'Tài chính, làm thêm' },
  { id: 'peer', emoji: '👀', label: 'So sánh bản thân với bạn bè (peer pressure)' },
  { id: 'relationship', emoji: '💔', label: 'Chuyện tình cảm & các mối quan hệ' },
  { id: 'future', emoji: '🔮', label: 'Mông lung về tương lai, nghề nghiệp' },
];

export const HELP_SEEKING_LINES = [
  '"Dạo này mình hơi ngộp thật sự. Cậu không cần khuyên gì đâu, ngồi nghe mình xả tầm 5 phút thôi được không?"',
  '"Tuần này mình đuối quá nên xin phép trả lời tin nhắn chậm một chút nhé."',
];

export const EMPATHY_COMPARISONS = [
  {
    avoid: '"Có gì đâu mà buồn, nghĩ tích cực lên!"',
    say: '"Nghe có vẻ dạo này cậu đang gồng nhiều lắm. Cậu ổn không?"',
  },
  {
    avoid: '"Người ta còn khổ hơn cậu kìa."',
    say: '"Áp lực đó với cậu là có thật, không hề nhỏ đâu."',
  },
  {
    avoid: '"Cố gắng thêm chút nữa là xong thôi."',
    say: '"Cậu muốn mình góp ý giải pháp, hay chỉ cần mình nghe thôi?"',
  },
];

export interface BlindBoxCard {
  id: number;
  code: string;
  title: string;
  message: string;
  accent: string;
}

export const BLIND_BOX_CARDS: BlindBoxCard[] = [
  {
    id: 1,
    code: '01',
    title: 'Giá trị bản thân',
    message:
      'Bạn không cần phải giỏi mọi thứ để trở nên có giá trị. Bảng điểm không bao giờ đo hết được con người bạn.',
    accent: '#6B9E8E',
  },
  {
    id: 2,
    code: '02',
    title: 'Quyền nghỉ ngơi',
    message:
      'Nghỉ ngơi không phải là tụt lại phía sau. Điện thoại còn cần cắm sạc, huống hồ là bạn.',
    accent: '#E3B055',
  },
  {
    id: 3,
    code: '03',
    title: 'Không đơn độc',
    message:
      'Bạn không bắt buộc phải tự mình gánh tất cả. Mở lời nhờ giúp đỡ cũng là một dạng dũng khí.',
    accent: '#5E8D9E',
  },
  {
    id: 4,
    code: '04',
    title: 'Cho phép mình không ổn',
    message:
      'Không phải ngày nào bạn cũng cần tích cực và mạnh mẽ. Hôm nay chỉ cần hoàn thành những việc tối thiểu thôi đã đủ giỏi rồi.',
    accent: '#8C7AA9',
  },
  {
    id: 5,
    code: '05',
    title: 'Bớt so sánh',
    message:
      "Đừng lấy 'hậu trường' còn lộn xộn của mình đi so với 'sân khấu đã chỉnh màu' của người khác.",
    accent: '#D97766',
  },
  {
    id: 6,
    code: '06',
    title: 'Tiến bộ nhỏ',
    message:
      'Một trang giấy viết xong dù chưa hoàn hảo vẫn tốt hơn một bản kế hoạch tuyệt vời chỉ nằm trong đầu.',
    accent: '#6B9E8E',
  },
  {
    id: 7,
    code: '07',
    title: 'Đối thoại tử tế',
    message:
      'Hãy thử nói chuyện với chính mình nhẹ nhàng bằng một nửa cách bạn vẫn an ủi đứa bạn thân.',
    accent: '#C98A5B',
  },
  {
    id: 8,
    code: '08',
    title: 'Một câu nhắc nhở',
    message:
      'Nếu hôm nay bạn chưa kịp làm gì lớn lao, thì việc bạn vẫn đang cố gắng đi tiếp cũng đã xứng đáng được vỗ về rồi.',
    accent: '#5F8F78',
  },
];

export const PROMISE_SUGGESTIONS = [
  'ngủ sớm hơn 30 phút',
  'nằm nghỉ 15 phút không cầm điện thoại',
  'tạm ngừng so sánh điểm số',
  'nhắn tin tâm sự với một người tin cậy',
  'chia nhỏ 1 deadline khó nhằn',
  'đặt lịch ghé phòng tham vấn khi cần',
];

export const CLOSING_MESSAGE =
  'Trước khi là một sinh viên giỏi, bạn là một con người xứng đáng được lắng nghe, nghỉ ngơi và chăm sóc — ngay cả khi chưa đạt được bất kỳ thành tích nào. Cảm ơn bạn đã cho chính mình một khoảng lắng lại hôm nay!';

export const WHEN_TO_SEEK_HELP = [
  'Khi cảm giác mệt mỏi, lo âu hoặc mất hứng thú kéo dài trên 2 tuần và làm gián đoạn việc học, giấc ngủ hay sinh hoạt.',
  'Khi kết quả sàng lọc ở mức Nặng / Rất nặng, hoặc bạn xuất hiện suy nghĩ muốn bỏ cuộc / tự làm hại bản thân.',
];

export const SAFETY_PRINCIPLES = [
  'DASS-21 là công cụ sàng lọc biểu hiện stress, lo âu và trầm cảm — không phải test chẩn đoán bệnh.',
  'Điểm số không định nghĩa bạn là ai. Hãy xem đó như đèn báo trên bảng điều khiển xe máy nhắc bạn kiểm tra lại năng lượng.',
  'Việc tham gia tự sàng lọc hoàn toàn tự nguyện; bạn có quyền dừng lại bất kỳ lúc nào.',
  'Web không thu thập họ tên, MSSV hay điểm số cá nhân.',
  'Nếu bạn hoặc bạn bè có ý định tự làm hại bản thân, hãy kết nối ngay với người thân tin cậy, Phòng Tham vấn hoặc cơ sở y tế gần nhất.',
];
