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
      'Điểm số là một tấm ảnh chụp khoảnh khắc, không phải bản án định nghĩa cả cuộc đời bạn. Hôm nay bạn đã rất cố gắng rồi.',
    accent: '#6B9E8E',
  },
  {
    id: 2,
    code: '02',
    title: 'Quyền nghỉ ngơi',
    message:
      'Bạn không cần phải hoàn hảo để xứng đáng được nghỉ ngơi. Ngủ đủ một giấc tối nay cũng là một cách chăm lo cho tương lai đấy.',
    accent: '#E3B055',
  },
  {
    id: 3,
    code: '03',
    title: 'Hành trình riêng',
    message:
      'Người giỏi hơn bạn có xuất phát điểm và hành trình khác bạn. So sánh mình của hôm nay với mình của tháng trước là đủ rồi.',
    accent: '#D97766',
  },
  {
    id: 4,
    code: '04',
    title: 'Lớn lên cần thời gian',
    message:
      'Cây không lớn lên vì bị kéo thân mỗi ngày — nó lớn nhờ có nước, có nắng và có thời gian. Bạn cũng vậy nhé!',
    accent: '#5F8F78',
  },
  {
    id: 5,
    code: '05',
    title: 'Không đơn độc',
    message:
      'Khi mọi thứ quá nặng, bạn không bắt buộc phải gồng hết một mình. Một lời hỏi thăm bạn bè, một cái ôm hay một buổi trò chuyện không hề làm bạn yếu đi.',
    accent: '#5E8D9E',
  },
  {
    id: 6,
    code: '06',
    title: 'Tiến bộ nhỏ',
    message:
      'Làm được 1 bước nhỏ hôm nay vẫn tuyệt vời hơn rất nhiều so với đứng yên chờ mình đủ mạnh mới dám bắt đầu.',
    accent: '#6B9E8E',
  },
  {
    id: 7,
    code: '07',
    title: 'Nhìn lại chặng đường',
    message:
      'Đừng vì một môn học khó mà quên mất rằng bạn đã từng vượt qua rất nhiều kỳ thi tưởng chừng không qua nổi trước đây.',
    accent: '#C98A5B',
  },
  {
    id: 8,
    code: '08',
    title: 'Nỗ lực đủ đầy',
    message:
      'Nếu hôm nay năng lượng của bạn chỉ có 30%, và bạn đã dùng hết 30% đó rồi — tức là hôm nay bạn đã nỗ lực 100% rồi.',
    accent: '#8C7AA9',
  },
  {
    id: 9,
    code: '09',
    title: 'Chậm lại để lấy đà',
    message:
      'Cho phép mình chậm lại một nhịp để thở sâu không phải là tụt lại phía sau — đó là cách bạn lấy đà để đi được xa hơn.',
    accent: '#5E8D9E',
  },
  {
    id: 10,
    code: '10',
    title: 'Lắng nghe chính mình',
    message:
      'Cảm ơn bạn đã ngồi lại đây tối/hôm nay để lắng nghe chính mình. Mong những ngày tới của bạn nhẹ nhàng hơn và luôn có người đồng hành.',
    accent: '#E3B055',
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
  'Khi cảm giác kiệt sức, mất ngủ, lo âu hoặc chán nản kéo dài trên 2 tuần và làm cản trở sinh hoạt/việc học hàng ngày.',
  'Khi bạn xuất hiện suy nghĩ muốn bỏ cuộc hoặc tự làm hại bản thân.',
];

export const SAFETY_PRINCIPLES = [
  'Các câu hỏi và lượt bình chọn đều ẩn danh — vui lòng không ghi họ tên, MSSV hay thông tin định danh cá nhân.',
  'Nội dung chương trình mang tính chia sẻ kiến thức và kỹ năng ứng phó áp lực học tập, không thay thế tư vấn hay điều trị y khoa.',
  'Nếu bạn hoặc bạn bè có ý định tự làm hại bản thân, hãy kết nối ngay với người thân tin cậy, Phòng Tham vấn hoặc cơ sở y tế gần nhất.',
];
