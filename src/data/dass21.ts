export type Dass21Subscale = 'S' | 'A' | 'D';
export type Dass21Value = 0 | 1 | 2 | 3;

export interface Dass21Item {
  id: number;
  subscale: Dass21Subscale;
  text: string;
}

export const DASS21_SCALE_OPTIONS: { value: Dass21Value; label: string; short: string }[] = [
  { value: 0, label: 'Không đúng với tôi chút nào cả', short: 'Không đúng' },
  { value: 1, label: 'Đúng với tôi phần nào, hoặc thỉnh thoảng mới đúng', short: 'Đôi khi' },
  { value: 2, label: 'Đúng với tôi phần nhiều, hoặc phần lớn thời gian', short: 'Khá thường xuyên' },
  { value: 3, label: 'Hoàn toàn đúng với tôi, hoặc hầu hết thời gian', short: 'Hầu như luôn luôn' },
];

/**
 * Cấu hình phân nhóm chuẩn theo Lovibond & Lovibond (1995):
 * - Stress (S):     1, 6, 8, 11, 12, 14, 18
 * - Anxiety (A):    2, 4, 7, 9, 15, 19, 20
 * - Depression (D): 3, 5, 10, 13, 16, 17, 21
 *
 * LƯU Ý QUAN TRỌNG: Nội dung câu hỏi dưới đây đang là bản nháp minh họa
 * bám sát từng nhóm biểu hiện của DASS-21 để kiểm thử luồng web.
 * Trước khi mở workshop công khai, hãy đối chiếu & thay bằng nguyên văn
 * bản dịch tiếng Việt DASS-21 có nguồn gốc rõ ràng (vd: bản dịch đã kiểm định
 * của Tran, Tran & Fisher, 2013 hoặc nguồn chính thức của khoa/trường),
 * sau đó đổi verified -> true.
 */
export const DASS21_METADATA = {
  verified: false,
  sourceNote:
    'Bản nháp minh họa cấu trúc 21 câu (phân nhóm chuẩn Lovibond & Lovibond, 1995). Vui lòng đối chiếu bản tiếng Việt chuẩn trước khi vận hành chính thức.',
};

export const DASS21_ITEMS: Dass21Item[] = [
  { id: 1, subscale: 'S', text: 'Tôi cảm thấy khó thả lỏng hoặc nghỉ ngơi hoàn toàn trong 7 ngày qua.' },
  { id: 2, subscale: 'A', text: 'Tôi nhận thấy miệng mình bị khô khi căng thẳng hoặc hồi hộp.' },
  { id: 3, subscale: 'D', text: 'Tôi hầu như không cảm nhận được chút cảm xúc tích cực nào.' },
  { id: 4, subscale: 'A', text: 'Tôi gặp cảm giác khó thở hoặc hụt hơi dù không vận động nặng.' },
  { id: 5, subscale: 'D', text: 'Tôi thấy khó tự bắt đầu làm những việc mình cần làm.' },
  { id: 6, subscale: 'S', text: 'Tôi có xu hướng phản ứng thái quá trước các tình huống thường ngày.' },
  { id: 7, subscale: 'A', text: 'Tôi có cảm giác tay chân hoặc cơ thể bị run rẩy.' },
  { id: 8, subscale: 'S', text: 'Tôi cảm thấy mình tiêu hao nhiều năng lượng vì lo nghĩ và căng thẳng.' },
  { id: 9, subscale: 'A', text: 'Tôi lo lắng về những tình huống khiến mình dễ hoảng hốt hoặc bối rối.' },
  { id: 10, subscale: 'D', text: 'Tôi cảm thấy không còn điều gì để trông đợi ở phía trước.' },
  { id: 11, subscale: 'S', text: 'Tôi dễ trở nên bồn chồn hoặc kích động hơn bình thường.' },
  { id: 12, subscale: 'S', text: 'Tôi thấy khó thư giãn đầu óc ngay cả khi đã tạm xong việc.' },
  { id: 13, subscale: 'D', text: 'Tôi cảm thấy chán nản, u uất hoặc buồn bã kéo dài.' },
  { id: 14, subscale: 'S', text: 'Tôi thiếu kiên nhẫn với những điều làm gián đoạn việc mình đang làm.' },
  { id: 15, subscale: 'A', text: 'Tôi đôi lúc cảm thấy như sắp rơi vào trạng thái hoảng loạn.' },
  { id: 16, subscale: 'D', text: 'Tôi không thể lấy lại hứng thú với những điều xung quanh.' },
  { id: 17, subscale: 'D', text: 'Tôi cảm thấy bản thân mình không có nhiều giá trị.' },
  { id: 18, subscale: 'S', text: 'Tôi thấy mình khá nhạy cảm hoặc dễ tự ái, bực bội.' },
  { id: 19, subscale: 'A', text: 'Tôi cảm nhận nhịp tim đập nhanh hoặc lỡ nhịp dù không vận động mạnh.' },
  { id: 20, subscale: 'A', text: 'Tôi cảm thấy sợ hãi mà không rõ lý do cụ thể.' },
  { id: 21, subscale: 'D', text: 'Tôi đôi lúc cảm thấy cuộc sống trở nên vô nghĩa.' },
];
