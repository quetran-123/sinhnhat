export const ALBUM_CHAPTERS = [
  { id: 'all', label: 'Tất cả' },
  { id: 'ch1', label: 'Ngày ấy chúng ta gặp nhau' },
  { id: 'ch2', label: 'Từ đồng nghiệp đến đồng đội' },
  { id: 'ch3', label: 'Những ngày không quên' },
  { id: 'ch4', label: 'Thanh xuân đâu chỉ có công việc' },
  { id: 'ch5', label: 'Những khoảnh khắc làm nên tự hào' },
  { id: 'ch6', label: 'Và hôm nay, chúng ta vẫn ở đây' },
];

const ch1Photos = Array.from({ length: 12 }, (_, i) => ({
  id: `ch1-${String(i + 1).padStart(2, '0')}`,
  frameCode: `CH1 • ${String(i + 1).padStart(2, '0')}`,
  chapterId: 'ch1',
  chapterLabel: 'Ngày ấy chúng ta gặp nhau',
  year: '2015',
  title: 'Ngày ấy chúng ta gặp nhau',
  caption: 'Những ngày đầu tiên gặp gỡ và đặt nền móng cho hành trình mang tên BIC Cửu Long.',
  image: `/album-real/ch1-${String(i + 1).padStart(2, '0')}.jpg`,
  palette: ['#0a4f4d', '#147a74', '#d9a441'],
  motif: 'sunrise',
}));

const ch2Photos = [
  {
    id: 'ch2-01',
    frameCode: 'CH2 • 01',
    chapterId: 'ch2',
    chapterLabel: 'Từ đồng nghiệp đến đồng đội',
    year: '2015 – 2027',
    title: 'Từ đồng nghiệp đến đồng đội',
    caption: 'Cùng kề vai sát cánh, sẻ chia từng chặng đường để trở thành một đại gia đình gắn kết.',
    image: '/album/sample-02.jpg',
    palette: ['#0c4a52', '#177c85', '#f5b942'],
    motif: 'team',
  },
];

const CH3_META = [
  { idx: 1, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Những ngày không quên — cùng cộng đồng lan tỏa yêu thương vượt qua đại dịch COVID-19.' },
  { idx: 2, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Những ngày không quên — cùng cộng đồng lan tỏa yêu thương vượt qua đại dịch COVID-19.' },
  { idx: 3, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Những ngày không quên — cùng cộng đồng lan tỏa yêu thương vượt qua đại dịch COVID-19.' },
  { idx: 4, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Những ngày không quên — cùng cộng đồng lan tỏa yêu thương vượt qua đại dịch COVID-19.' },
  { idx: 5, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Những ngày không quên — cùng cộng đồng lan tỏa yêu thương vượt qua đại dịch COVID-19.' },
  { idx: 6, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Những ngày không quên — cùng cộng đồng lan tỏa yêu thương vượt qua đại dịch COVID-19.' },
  { idx: 7, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Những ngày không quên — cùng cộng đồng lan tỏa yêu thương vượt qua đại dịch COVID-19.' },
  { idx: 8, year: '2021', title: 'Chung tay sẻ chia, vượt qua đại dịch COVID-19', caption: 'Những ngày không quên — cùng cộng đồng lan tỏa yêu thương vượt qua đại dịch COVID-19.' },
  { idx: 9, year: '2022', title: 'Tri ân Ngày Thương binh – Liệt sĩ', caption: 'Những ngày không quên — thành kính tri ân những người con ưu tú của quê hương.' },
  { idx: 10, year: '2022', title: 'Tri ân Ngày Thương binh – Liệt sĩ', caption: 'Những ngày không quên — thành kính tri ân những người con ưu tú của quê hương.' },
  { idx: 11, year: '2022', title: 'Tri ân Ngày Thương binh – Liệt sĩ', caption: 'Những ngày không quên — thành kính tri ân những người con ưu tú của quê hương.' },
  { idx: 12, year: '2023', title: 'Tiếp sức mùa thi', caption: 'Những ngày không quên — đồng hành, tiếp thêm niềm tin cho các sĩ tử trên chặng đường tri thức.' },
  { idx: 13, year: 'Thiện nguyện', title: 'Hiến máu nhân đạo', caption: 'Những ngày không quên — trao đi giọt máu hồng, lan tỏa tấm lòng nhân ái người BIC.' },
  { idx: 14, year: 'Thiện nguyện', title: 'Hiến máu nhân đạo', caption: 'Những ngày không quên — trao đi giọt máu hồng, lan tỏa tấm lòng nhân ái người BIC.' },
  { idx: 15, year: 'Thiện nguyện', title: 'Bảo trợ xã hội', caption: 'Những ngày không quên — sẻ chia ấm áp, mang yêu thương đến những hoàn cảnh khó khăn.' },
  { idx: 16, year: 'Thiện nguyện', title: 'Bảo trợ xã hội', caption: 'Những ngày không quên — sẻ chia ấm áp, mang yêu thương đến những hoàn cảnh khó khăn.' },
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

const ch4Photos = Array.from({ length: 18 }, (_, i) => ({
  id: `ch4-${String(i + 1).padStart(2, '0')}`,
  frameCode: `CH4 • ${String(i + 1).padStart(2, '0')}`,
  chapterId: 'ch4',
  chapterLabel: 'Thanh xuân đâu chỉ có công việc',
  year: 'Thanh xuân',
  title: 'Thanh xuân đâu chỉ có công việc',
  caption: 'Làm hết sức, chơi hết mình — những chuyến đi và khoảnh khắc ngập tràn tiếng cười.',
  image: `/album-real/ch4-${String(i + 1).padStart(2, '0')}.jpg`,
  palette: ['#0a4f59', '#198b96', '#f7c95c'],
  motif: 'travel',
}));

const ch5Photos = Array.from({ length: 12 }, (_, i) => ({
  id: `ch5-${String(i + 1).padStart(2, '0')}`,
  frameCode: `CH5 • ${String(i + 1).padStart(2, '0')}`,
  chapterId: 'ch5',
  chapterLabel: 'Những khoảnh khắc làm nên tự hào',
  year: 'Tự hào',
  title: 'Những khoảnh khắc làm nên tự hào',
  caption: 'Ghi dấu những thành quả đáng tự hào, những giây phút vinh danh rực rỡ của tập thể BIC Cửu Long.',
  image: `/album-real/ch5-${String(i + 1).padStart(2, '0')}.jpg`,
  palette: ['#103b46', '#1f707b', '#ffd87a'],
  motif: 'award',
}));

const ch6Photos = Array.from({ length: 19 }, (_, i) => ({
  id: `ch6-${String(i + 1).padStart(2, '0')}`,
  frameCode: `CH6 • ${String(i + 1).padStart(2, '0')}`,
  chapterId: 'ch6',
  chapterLabel: 'Và hôm nay, chúng ta vẫn ở đây',
  year: '01.01.2027',
  title: 'Và hôm nay, chúng ta vẫn ở đây',
  caption: 'Mười hai năm vững bước đồng hành — cùng nhau viết tiếp hành trình rực rỡ phía trước.',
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
