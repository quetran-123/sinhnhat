export const ALBUM_CHAPTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'ch1', label: 'Ngày ấy chúng ta gặp nhau' },
  { id: 'ch2', label: 'Từ đồng nghiệp đến đồng đội' },
  { id: 'ch3', label: 'Những ngày không quên' },
  { id: 'ch4', label: 'Thanh xuân đâu chỉ có công việc' },
  { id: 'ch5', label: 'Những khoảnh khắc làm nên tự hào' },
  { id: 'ch6', label: 'Và hôm nay, chúng ta vẫn ở đây' },
];

const CH1_CAPTIONS = [
  'Những ngày đầu tiên gặp gỡ, mang theo bao kỳ vọng đặt nền móng cho BIC Cửu Long.',
  'Từ những bước chân đầu tiên còn nhiều bỡ ngỡ, nhưng ánh mắt ai cũng rực sáng niềm tin.',
];

const ch1Photos = Array.from({ length: 6 }, (_, i) => ({
  id: `ch1-${String(i + 1).padStart(2, '0')}`,
  frameCode: `CH1 • ${String(i + 1).padStart(2, '0')}`,
  chapterId: 'ch1',
  chapterLabel: 'Ngày ấy chúng ta gặp nhau',
  year: '2015',
  title: 'Ngày ấy chúng ta gặp nhau',
  caption: CH1_CAPTIONS[Math.floor(i / 3) % CH1_CAPTIONS.length],
  image: `/album-real/ch1-${String(i + 1).padStart(2, '0')}.jpg`,
  palette: ['#0a4f4d', '#147a74', '#d9a441'],
  motif: 'sunrise',
}));

const ch2Photos = Array.from({ length: 3 }, (_, i) => ({
  id: `ch2-${String(i + 1).padStart(2, '0')}`,
  frameCode: `CH2 • ${String(i + 1).padStart(2, '0')}`,
  chapterId: 'ch2',
  chapterLabel: 'Từ đồng nghiệp đến đồng đội',
  year: 'Đồng đội',
  title: 'Từ đồng nghiệp đến đồng đội',
  caption: 'Cùng kề vai sát cánh, sẻ chia từng chặng đường để trở thành một đại gia đình gắn kết.',
  image: `/album-real/ch2-${String(i + 1).padStart(2, '0')}.jpg`,
  palette: ['#0c4a52', '#177c85', '#f5b942'],
  motif: 'team',
}));

const CH3_META = [
  { idx: 1, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Giữa những ngày khó khăn nhất, tình người BIC Cửu Long lại càng thêm ấm áp.' },
  { idx: 2, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Giữa những ngày khó khăn nhất, tình người BIC Cửu Long lại càng thêm ấm áp.' },
  { idx: 3, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Giữa những ngày khó khăn nhất, tình người BIC Cửu Long lại càng thêm ấm áp.' },
  { idx: 4, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Trao đi từng phần quà nhỏ, gửi trọn yêu thương và niềm tin cùng cộng đồng vượt dịch.' },
  { idx: 5, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Trao đi từng phần quà nhỏ, gửi trọn yêu thương và niềm tin cùng cộng đồng vượt dịch.' },
  { idx: 6, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Trao đi từng phần quà nhỏ, gửi trọn yêu thương và niềm tin cùng cộng đồng vượt dịch.' },
  { idx: 7, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Những ký ức không bao giờ phai về tinh thần sẻ chia và trách nhiệm với xã hội.' },
  { idx: 8, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Những ký ức không bao giờ phai về tinh thần sẻ chia và trách nhiệm với xã hội.' },
  { idx: 9, year: '2022', title: 'Tri ân Ngày Thương binh – Liệt sĩ', caption: 'Thành kính tri ân những người con ưu tú đã cống hiến cho quê hương đất nước.' },
  { idx: 10, year: '2022', title: 'Tri ân Ngày Thương binh – Liệt sĩ', caption: 'Thành kính tri ân những người con ưu tú đã cống hiến cho quê hương đất nước.' },
  { idx: 11, year: '2022', title: 'Tri ân Ngày Thương binh – Liệt sĩ', caption: 'Thành kính tri ân những người con ưu tú đã cống hiến cho quê hương đất nước.' },
  { idx: 13, year: 'Thiện nguyện', title: 'Hiến máu nhân đạo', caption: 'Một giọt máu cho đi, một cuộc đời ở lại — nét đẹp nhân văn của đại gia đình BIC.' },
  { idx: 14, year: 'Thiện nguyện', title: 'Hiến máu nhân đạo', caption: 'Một giọt máu cho đi, một cuộc đời ở lại — nét đẹp nhân văn của đại gia đình BIC.' },
  { idx: 15, year: 'Thiện nguyện', title: 'Hiến máu nhân đạo', caption: 'Lan tỏa tấm lòng nhân ái và nguồn năng lượng tích cực đến khắp cộng đồng.' },
  { idx: 16, year: 'Thiện nguyện', title: 'Hiến máu nhân đạo', caption: 'Lan tỏa tấm lòng nhân ái và nguồn năng lượng tích cực đến khắp cộng đồng.' },
  { idx: 17, year: 'Thiện nguyện', title: 'Bảo trợ xã hội', caption: 'Sẻ chia ấm áp, mang nụ cười và yêu thương đến với những hoàn cảnh khó khăn.' },
  { idx: 18, year: 'Thiện nguyện', title: 'Bảo trợ xã hội', caption: 'Sẻ chia ấm áp, mang nụ cười và yêu thương đến với những hoàn cảnh khó khăn.' },
];

const ch3Photos = CH3_META.map((m) => ({
  id: `ch3-${String(m.idx).padStart(2, '0')}`,
  frameCode: `CH3 • ${String(m.idx).padStart(2, '0')}`,
  chapterId: 'ch3',
  chapterLabel: 'Những ngày không quên',
  year: m.year,
  title: m.title,
  caption: m.caption,
  image: `/album-real/ch3-${String(m.idx).padStart(2, '0')}.jpg`,
  palette: ['#0d4547', '#1b7a78', '#ffcf6b'],
  motif: 'charity',
}));

const CH4_CAPTIONS = [
  'Làm hết sức, chơi hết mình — những chuyến đi và khoảnh khắc ngập tràn tiếng cười.',
  'Gác lại bộn bề công việc, cùng nhau lưu giữ những ngày tháng rực rỡ nhất của tuổi trẻ.',
  'Mỗi chuyến đi là một lần chúng ta hiểu nhau hơn, gần nhau hơn và thương nhau nhiều hơn.',
  'Nơi nào có anh chị em BIC Cửu Long, nơi đó luôn rộn ràng tiếng cười và sự sẻ chia.',
  'Thanh xuân đẹp nhất là khi được đồng hành cùng những người đồng đội tuyệt vời.',
  'Những bức ảnh nhỏ gói trọn cả bầu trời kỷ niệm không thể nào quên.',
  'Cùng nhau vui hết mình trên mọi cung đường — gắn kết bền chặt như một gia đình.',
  'Nụ cười rạng rỡ hôm nay là nguồn năng lượng tiếp sức cho bao mục tiêu ngày mai.',
  'Đi qua bao mùa nắng gió, điều đọng lại đẹp nhất vẫn là tình đồng đội chân thành.',
  'Cảm ơn những khoảnh khắc đời thường giản dị mà ấm áp bên nhau.',
  'Mỗi nụ cười trong khung hình là một mảnh ghép làm nên thanh xuân BIC Cửu Long.',
];

const ch4Photos = Array.from({ length: 31 }, (_, i) => ({
  id: `ch4-${String(i + 1).padStart(2, '0')}`,
  frameCode: `CH4 • ${String(i + 1).padStart(2, '0')}`,
  chapterId: 'ch4',
  chapterLabel: 'Thanh xuân đâu chỉ có công việc',
  year: 'Thanh xuân',
  title: 'Thanh xuân đâu chỉ có công việc',
  caption: CH4_CAPTIONS[Math.floor(i / 3) % CH4_CAPTIONS.length],
  image: `/album-real/ch4-${String(i + 1).padStart(2, '0')}.jpg`,
  palette: ['#0a4f59', '#198b96', '#f7c95c'],
  motif: 'travel',
}));

const CH5_CAPTIONS = [
  'Ghi dấu những thành quả đáng tự hào — phần thưởng xứng đáng cho bao nỗ lực bền bỉ.',
  'Những giây phút vinh danh rực rỡ khẳng định bản lĩnh và uy tín của tập thể BIC Cửu Long.',
  'Mỗi cột mốc đạt được đều mang dấu ấn mồ hôi, tâm huyết và sự đồng lòng của cả tập thể.',
];

const ch5Photos = Array.from({ length: 8 }, (_, i) => ({
  id: `ch5-${String(i + 1).padStart(2, '0')}`,
  frameCode: `CH5 • ${String(i + 1).padStart(2, '0')}`,
  chapterId: 'ch5',
  chapterLabel: 'Những khoảnh khắc làm nên tự hào',
  year: 'Tự hào',
  title: 'Những khoảnh khắc làm nên tự hào',
  caption: CH5_CAPTIONS[Math.floor(i / 3) % CH5_CAPTIONS.length],
  image: `/album-real/ch5-${String(i + 1).padStart(2, '0')}.jpg`,
  palette: ['#103b46', '#1f707b', '#ffd87a'],
  motif: 'award',
}));

const CH6_CAPTIONS = [
  'Mười hai năm vững bước đồng hành — chúng ta vẫn ở đây, gắn kết và tràn đầy nhiệt huyết.',
  'Những gương mặt thân thương cùng nhau thổi bùng ngọn lửa mới cho hành trình phía trước.',
  'Tự hào về chặng đường đã qua, vững tin chinh phục những đỉnh cao mới của năm 2027.',
  'Cảm ơn vì giữa muôn vàn hành trình, chúng ta vẫn chọn ở lại và đồng hành cùng nhau.',
];

const ch6Photos = Array.from({ length: 11 }, (_, i) => ({
  id: `ch6-${String(i + 1).padStart(2, '0')}`,
  frameCode: `CH6 • ${String(i + 1).padStart(2, '0')}`,
  chapterId: 'ch6',
  chapterLabel: 'Và hôm nay, chúng ta vẫn ở đây',
  year: '01.01.2027',
  title: 'Và hôm nay, chúng ta vẫn ở đây',
  caption: CH6_CAPTIONS[Math.floor(i / 3) % CH6_CAPTIONS.length],
  image: `/album-real/ch6-${String(i + 1).padStart(2, '0')}.jpg`,
  palette: ['#0e4047', '#1a7d7b', '#ffd566'],
  motif: 'crown',
}));

export const ALBUM_MEMORIES = [
  ...ch1Photos,
  ...ch2Photos,
  ...ch3Photos,
  ...ch4Photos,
  ...ch5Photos,
  ...ch6Photos,
];
