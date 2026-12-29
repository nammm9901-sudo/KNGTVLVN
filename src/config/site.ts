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

export const SITE_CONFIG = {
  programName: 'Áp Lực Học Tập',
  programTagline: 'BIỆN PHÁP ĐỐI ĐẦU',
  subtitle:
    'Cùng nhận diện áp lực học tập và thực hành 3 tầng biện pháp đối đầu dành cho sinh viên đại học.',
  coreMessage:
    'Áp lực học tập không có nghĩa là bạn "yếu kém" hay "lười biếng". Nó là tín hiệu cho thấy cán cân giữa yêu cầu và nguồn lực đang bị lệch — và hoàn toàn có thể điều chỉnh được.',
  courseLabel: 'Talkshow Online · Môn Kỹ năng giao tiếp',
  actionPillars:
    'Check-in cảm xúc · Phân tích áp lực · 3 tầng biện pháp · 10 thông điệp yêu thương',
  disclaimerShort:
    'Nội dung thuộc Talkshow Online: Áp lực học tập & Biện pháp đối đầu, không thay thế chẩn đoán hay điều trị y khoa.',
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
      note: 'Cập nhật thông tin thật trong src/config/site.ts trước buổi talkshow.',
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
