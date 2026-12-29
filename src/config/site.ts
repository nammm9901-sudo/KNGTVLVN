export interface SupportChannel {
  id: string;
  category: string;
  name: string;
  address: string;
  room?: string;
  phone: string;
  phoneHref: string;
  websiteLabel: string;
  websiteHref: string;
  feeLabel?: string;
  feeTone?: 'free' | 'paid';
  accentTone: 'school' | 'external' | 'medical';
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
   * Các kênh hỗ trợ đã được nhóm cung cấp.
   * Đặt isPlaceholder: false cho từng mục đã xác minh.
   */
  supportChannels: [
    {
      id: 'hutech-practice-center',
      category: 'Tại trường · HUTECH',
      name: 'Trung tâm thực hành tâm lý học Hutech',
      address: '475A Điện Biên Phủ, Phường 25, Quận Bình Thạnh, TP. HCM',
      room: 'Tòa & Phòng: A-06.02',
      phone: '058 570 9160',
      phoneHref: 'tel:0585709160',
      websiteLabel: 'Facebook',
      websiteHref: 'https://www.facebook.com/TamlyhocHUTECH',
      feeLabel: 'Miễn phí SV HUTECH',
      feeTone: 'free',
      accentTone: 'school',
      isPlaceholder: false,
    },
    {
      id: 'hutech-school-counseling',
      category: 'Tại trường · HUTECH',
      name: 'Phòng tư vấn tâm lý học đường Hutech',
      address: '475A Điện Biên Phủ, Phường 25, Quận Bình Thạnh, TP. HCM',
      room: 'Tòa & Phòng: A-05.10',
      phone: '078 974 0684',
      phoneHref: 'tel:0789740684',
      websiteLabel: 'Facebook',
      websiteHref: 'https://www.facebook.com/profile.php?id=61596748427409',
      feeLabel: 'Miễn phí SV HUTECH',
      feeTone: 'free',
      accentTone: 'school',
      isPlaceholder: false,
    },
    {
      id: 'tam-ly-lumos',
      category: 'Trung tâm tâm lý bên ngoài',
      name: 'Tâm lý Lumos',
      address: '27A Nguyễn Văn Nguyễn, Phường Tân Định, TP. HCM',
      phone: '083 900 0202',
      phoneHref: 'tel:0839000202',
      websiteLabel: 'Website',
      websiteHref: 'https://tamlylumos.com/',
      feeLabel: 'Có tính phí',
      feeTone: 'paid',
      accentTone: 'external',
      isPlaceholder: false,
    },
    {
      id: 'bvtt-tphcm',
      category: 'Bệnh viện chuyên khoa',
      name: 'Bệnh viện tâm thần TP. HCM',
      address: '766 Võ Văn Kiệt, Chợ Quán, TP. HCM',
      phone: '028 3923 4675',
      phoneHref: 'tel:02839234675',
      websiteLabel: 'Website',
      websiteHref: 'https://bvtt-tphcm.org.vn/',
      accentTone: 'medical',
      isPlaceholder: false,
    },
  ] as SupportChannel[],
};
