export interface SupportChannel {
  id: string;
  category: string;
  name: string;
  detail: string;
  contactLabel: string;
  contactHref?: string;
  note?: string;
  isPlaceholder: boolean;
}

export type Dass21Mode = 'builtin' | 'external' | 'both';

export const SITE_CONFIG = {
  programName: 'STUDY & MIND',
  programTagline: 'BEHIND THE SMILE',
  subtitle: 'Thấu hiểu áp lực, lắng nghe chính mình — Đằng sau chiếc story "ổn", bạn đang thế nào?',
  coreMessage:
    'Không phải mọi nụ cười đều có nghĩa là ổn — và bạn không cần đợi đến lúc kiệt sức mới cho phép mình nghỉ ngơi hay mở lời tìm giúp đỡ.',
  courseLabel: 'Workshop Môn Kỹ năng giao tiếp',
  actionPillars: 'Nhận diện stress · Hiểu lo âu · Quan tâm trầm cảm · Chủ động chăm sóc & mở lời',
  disclaimerShort:
    'Nội dung chỉ mang tính sàng lọc & lan tỏa thông điệp tích cực, không thay thế chẩn đoán hay điều trị y khoa.',
  /**
   * Chuyển sang 'external' nếu BTC muốn dùng Google Form riêng,
   * hoặc 'both' để giữ cả bản tự chấm client-side lẫn link dự phòng.
   */
  dass21Mode: 'builtin' as Dass21Mode,
  externalDass21Url: '',
  /**
   * Cập nhật thông tin liên hệ thật trước khi chia sẻ mã QR công khai.
   * Đặt isPlaceholder: false cho từng mục đã xác minh.
   */
  supportChannels: [
    {
      id: 'university-counseling',
      category: 'Phòng Tham vấn / Hỗ trợ Tâm lý Sinh viên',
      name: '[Tên đơn vị tham vấn của trường]',
      detail: '[Phòng / Tòa nhà / Giờ tiếp sinh viên]',
      contactLabel: '[Email hoặc số đặt lịch của trường]',
      note: 'Cập nhật thông tin thật trong src/config/site.ts trước buổi workshop.',
      isPlaceholder: true,
    },
    {
      id: 'medical-center',
      category: 'Cơ sở y tế hoặc chuyên gia tâm lý uy tín',
      name: '[Tên bệnh viện / Trung tâm tâm lý địa phương]',
      detail: '[Địa chỉ / Cách đặt lịch khám]',
      contactLabel: '[Số điện thoại / Website chính thức]',
      note: 'Ưu tiên cơ sở có chuyên khoa tâm lý lâm sàng hoặc tâm thần.',
      isPlaceholder: true,
    },
    {
      id: 'hotline',
      category: 'Đường dây nóng / Kênh lắng nghe khẩn cấp',
      name: '[Số hotline / Fanpage hỗ trợ chính thống]',
      detail: '[Khung giờ trực hỗ trợ]',
      contactLabel: '[Số hotline]',
      note: 'Trong tình huống khẩn cấp, hãy liên hệ người thân tin cậy hoặc đến cơ sở y tế gần nhất.',
      isPlaceholder: true,
    },
  ] as SupportChannel[],
};

export function hasPlaceholderSupportChannels(): boolean {
  return SITE_CONFIG.supportChannels.some((channel) => channel.isPlaceholder);
}
