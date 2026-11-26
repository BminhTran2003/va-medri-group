/**
 * Tên các icon được phép dùng trong nội dung (hướng nghiên cứu, lộ trình tham gia, trang Giới thiệu).
 * Thêm icon mới: thêm tên ở đây, import SVG tương ứng trong src/lib/icons.ts,
 * và thêm vào danh sách lựa chọn trong public/admin/config.yml.
 */
export const CONTENT_ICONS = [
  'stethoscope',
  'pill',
  'dna',
  'virus',
  'brain',
  'droplet',
  'plant',
  'leaf',
  'heartbeat',
  'microscope',
  'cpu',
  'atom',
  'bolt',
  'building',
  'flask',
  'seedling',
  'school',
  'users-group',
  // Trang Giới thiệu: giá trị cốt lõi, định hướng hoạt động
  'shield-check',
  'bulb',
  'puzzle',
  'world',
  'affiliate',
  'heart-handshake',
  'rocket',
  'speakerphone',
] as const;

export type ContentIcon = (typeof CONTENT_ICONS)[number];
