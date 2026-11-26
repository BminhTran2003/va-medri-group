import type { Lang } from './routes';

const vi = {
  'meta.description':
    'VA-MedRI Lab: lab nghiên cứu khoa học và đổi mới sáng tạo liên ngành về y học giữa Hội Sinh viên Việt Nam tại Australia và Hội Sinh viên Việt Nam Trường Đại học Y Hà Nội.',
  'skip': 'Bỏ qua, tới nội dung chính',
  'sample.banner': 'Bản dựng thử: nội dung trên trang là nội dung mẫu.',

  'nav.main': 'Điều hướng chính',
  'nav.menu': 'Menu',
  'nav.home': 'Trang chủ',
  'nav.research': 'Nghiên cứu',
  'nav.projects': 'Dự án',
  'nav.outputs': 'Kết quả',
  'nav.people': 'Thành viên',
  'nav.notes': 'Ghi chép',
  'nav.programs': 'Chương trình',
  'nav.join': 'Tham gia',
  'nav.about': 'Giới thiệu',
  'nav.partners': 'Đối tác',
  'nav.language': 'Ngôn ngữ',
  'nav.switchTo': 'Xem bản tiếng Anh',

  'home.ctaProjects': 'Xem dự án',
  'home.ctaJoin': 'Tham gia lab',
  'home.stats': 'Số liệu của lab',
  'home.areas': 'Hướng nghiên cứu',
  'home.allAreas': 'Tất cả hướng nghiên cứu',
  'home.featured': 'Dự án nổi bật',
  'home.allProjects': 'Tất cả dự án',
  'home.outputs': 'Kết quả gần đây',
  'home.allOutputs': 'Tất cả kết quả',
  'home.notes': 'Ghi chép mới',
  'home.allNotes': 'Tất cả ghi chép',
  'home.join': 'Tham gia lab',
  'home.programOpen': '{program} đang mở nhận đề tài',
  'home.deadline': 'Hạn nộp {date}',
  'home.programCta': 'Xem chương trình',

  'stats.projects': 'dự án',
  'stats.people': 'thành viên',
  'stats.universities': 'trường đại học',
  'stats.aurora': 'đề tài AURORA',

  'status.recruiting': 'Đang tuyển',
  'status.active': 'Đang chạy',
  'status.completed': 'Đã xong',

  'area.projectCount': '{n} dự án',
  'area.recruiting': 'Đang nhận người',

  'project.lead': 'Trưởng nhóm',
  'project.leadShort': 'Trưởng nhóm: {name}',
  'project.team': 'Nhóm thực hiện',
  'project.members': 'Thành viên',
  'project.mentors': 'Cố vấn',
  'project.member': 'Thành viên',
  'project.mentor': 'Cố vấn',
  'project.links': 'Liên kết',
  'project.apply': 'Ứng tuyển vào dự án',
  'project.period': 'Thời gian',
  'project.now': 'nay',
  'project.coverAlt': 'Ảnh minh hoạ dự án {title}',

  'output.paper': 'Bài báo',
  'output.poster': 'Poster',
  'output.award': 'Giải thưởng',
  'output.dataset': 'Dataset',
  'output.code': 'Mã nguồn',
  'output.talk': 'Báo cáo',

  'link.paper': 'Bài báo',
  'link.code': 'Mã nguồn',
  'link.data': 'Dữ liệu',
  'link.poster': 'Poster',

  'note.by': 'Tác giả',
  'note.references': 'Tài liệu tham khảo',

  'people.lede': 'Những người làm nên lab trong nhiệm kỳ {term}: ban điều hành, trưởng nhóm nghiên cứu, cố vấn và thành viên.',
  'people.group.committee': 'Ban điều hành',
  'people.group.lead': 'Trưởng nhóm nghiên cứu',
  'people.group.mentor': 'Cố vấn',
  'people.group.member': 'Thành viên',
  'people.alumni': 'Cựu thành viên',
  'people.term': 'Nhiệm kỳ {term}',
  'people.links': 'Liên kết của {name}',
  'link.website': 'Trang cá nhân',
  'link.linkedin': 'LinkedIn',
  'link.github': 'GitHub',
  'link.scholar': 'Google Scholar',
  'link.orcid': 'ORCID',

  'breadcrumb': 'Đường dẫn',
  'untranslated': 'Mục này chưa có bản tiếng Anh nên đang hiển thị bản tiếng Việt.',

  'stub.title': 'Trang đang được xây dựng',
  'stub.body': 'Mục này sẽ mở ở bản MVP. Trong lúc chờ, bạn có thể xem trang chủ.',
  'stub.back': 'Về trang chủ',

  'footer.updated': 'Cập nhật {date}',
  'footer.nav': 'Liên kết cuối trang',
  'footer.contact': 'Liên hệ',
  'footer.admin': 'Quản trị nội dung',
  'footer.social': 'Mạng xã hội',

  '404.title': 'Không tìm thấy trang',
  '404.body': 'Đường dẫn có thể đã thay đổi hoặc trang chưa được mở.',
} as const;

export type UIKey = keyof typeof vi;

const en: Record<UIKey, string> = {
  'meta.description':
    'VA-MedRI Lab: the Vietnam–Australia Medical Research and Innovation Lab, an interdisciplinary lab of the Vietnamese Students’ Association in Australia and the Vietnamese Students’ Association of Hanoi Medical University.',
  'skip': 'Skip to main content',
  'sample.banner': 'Preview build: the content on this site is sample content.',

  'nav.main': 'Main navigation',
  'nav.menu': 'Menu',
  'nav.home': 'Home',
  'nav.research': 'Research',
  'nav.projects': 'Projects',
  'nav.outputs': 'Outputs',
  'nav.people': 'People',
  'nav.notes': 'Lab notes',
  'nav.programs': 'Programs',
  'nav.join': 'Join',
  'nav.about': 'About',
  'nav.partners': 'Partners',
  'nav.language': 'Language',
  'nav.switchTo': 'Xem bản tiếng Việt',

  'home.ctaProjects': 'See projects',
  'home.ctaJoin': 'Join the lab',
  'home.stats': 'Lab at a glance',
  'home.areas': 'Research areas',
  'home.allAreas': 'All research areas',
  'home.featured': 'Featured projects',
  'home.allProjects': 'All projects',
  'home.outputs': 'Recent outputs',
  'home.allOutputs': 'All outputs',
  'home.notes': 'Latest lab notes',
  'home.allNotes': 'All lab notes',
  'home.join': 'Join the lab',
  'home.programOpen': '{program} is open for submissions',
  'home.deadline': 'Deadline {date}',
  'home.programCta': 'See the program',

  'stats.projects': 'projects',
  'stats.people': 'members',
  'stats.universities': 'universities',
  'stats.aurora': 'AURORA projects',

  'status.recruiting': 'Recruiting',
  'status.active': 'Active',
  'status.completed': 'Completed',

  'area.projectCount': '{n} projects',
  'area.recruiting': 'Recruiting',

  'project.lead': 'Lead',
  'project.leadShort': 'Lead: {name}',
  'project.team': 'Team',
  'project.members': 'Members',
  'project.mentors': 'Mentors',
  'project.member': 'Member',
  'project.mentor': 'Mentor',
  'project.links': 'Links',
  'project.apply': 'Apply to this project',
  'project.period': 'Period',
  'project.now': 'present',
  'project.coverAlt': 'Illustration for the project {title}',

  'output.paper': 'Paper',
  'output.poster': 'Poster',
  'output.award': 'Award',
  'output.dataset': 'Dataset',
  'output.code': 'Code',
  'output.talk': 'Talk',

  'link.paper': 'Paper',
  'link.code': 'Code',
  'link.data': 'Data',
  'link.poster': 'Poster',

  'note.by': 'By',
  'note.references': 'References',

  'people.lede': 'The people behind the lab in the {term} term: leadership, research leads, mentors and members.',
  'people.group.committee': 'Leadership',
  'people.group.lead': 'Research leads',
  'people.group.mentor': 'Mentors',
  'people.group.member': 'Members',
  'people.alumni': 'Alumni',
  'people.term': 'Term {term}',
  'people.links': 'Links for {name}',
  'link.website': 'Website',
  'link.linkedin': 'LinkedIn',
  'link.github': 'GitHub',
  'link.scholar': 'Google Scholar',
  'link.orcid': 'ORCID',

  'breadcrumb': 'Breadcrumb',
  'untranslated': 'This page has not been translated yet, so it is shown in Vietnamese.',

  'stub.title': 'This page is being built',
  'stub.body': 'This section opens with the MVP release. Meanwhile, head back to the home page.',
  'stub.back': 'Back to home',

  'footer.updated': 'Updated {date}',
  'footer.nav': 'Footer links',
  'footer.contact': 'Contact',
  'footer.admin': 'Content admin',
  'footer.social': 'Social media',

  '404.title': 'Page not found',
  '404.body': 'The link may have changed, or the page has not opened yet.',
};

const dict: Record<Lang, Record<UIKey, string>> = { vi, en };

/** Lấy chuỗi giao diện; thay {biến} bằng giá trị trong `vars`. */
export function t(lang: Lang, key: UIKey, vars: Record<string, string | number> = {}): string {
  return dict[lang][key].replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? `{${name}}`));
}

export const useT = (lang: Lang) => (key: UIKey, vars?: Record<string, string | number>) => t(lang, key, vars);
