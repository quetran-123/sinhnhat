import docxMessages from './bicDocxMessages.json';

// 41 curated piece messages + all 246 messages from BIC-Cuu-Long-246-Thong-Diep.docx
export const PIECE_MESSAGES = [
  { title: 'Khởi Đầu Tiên Phong', text: 'Mọi hành trình vạn dặm đều bắt đầu từ bước chân đầu tiên đầy bản lĩnh. Cảm ơn bạn đã là một phần của khởi đầu rực rỡ!' },
  { title: 'Ngọn Lửa Nhiệt Huyết', text: 'Chúc bạn luôn giữ trọn ngọn lửa đam mê trong công việc và lan tỏa năng lượng tích cực đến mọi người xung quanh.' },
  { title: 'Vững Trọn Niềm Tin', text: 'Niềm tin của khách hàng chính là tài sản quý giá nhất mà đại gia đình BIC Cửu Long cùng nhau vun đắp suốt 12 năm.' },
  { title: 'Sức Mạnh Đoàn Kết', text: 'Một mảnh ghép nhỏ tạo nên bức tranh lớn. Khi mọi trái tim cùng chung nhịp đập, không đỉnh cao nào là không thể chinh phục!' },
  { title: 'Điểm Tựa An Tâm', text: 'Mỗi hợp đồng bảo hiểm là một lời hứa bình an. Chúc bạn luôn tự hào với sứ mệnh che chở đầy nhân văn này.' },
  { title: 'Bứt Phá Giới Hạn', text: 'Tuổi 12 là cột mốc để bứt phá mạnh mẽ hơn nữa. Chúc bạn dám nghĩ lớn, làm thật chắc và gặt hái thành công vượt mong đợi!' },
  { title: 'Tận Tâm Từng Phút Giây', text: 'Sự tận tâm âm thầm của bạn mỗi ngày chính là điều làm nên thương hiệu BIC Cửu Long khác biệt và đáng tin cậy.' },
  { title: 'Nụ Cười Lan Tỏa', text: 'Chúc mỗi ngày đi làm của bạn đều bắt đầu bằng một nụ cười tươi và kết thúc bằng niềm vui trọn vẹn.' },
  { title: 'Bản Lĩnh Miền Tây', text: 'Chân thành, nghĩa tình và kiên cường — bản sắc miền Tây sông nước luôn chảy mãi trong tinh thần BIC Cửu Long.' },
  { title: 'Chuyển Đổi Đón Tương Lai', text: 'Đổi mới sáng tạo không ngừng giúp chúng ta luôn đi trước một bước. Chúc bạn luôn dồi dào ý tưởng đột phá!' },
  { title: 'Đồng Hành Bền Chặt', text: 'Cảm ơn những cái bắt tay, những lời động viên kịp lúc đã giúp cả tập thể vững vàng đi qua mọi thử thách.' },
  { title: 'Mốc Son 12 Năm', text: '12 năm — một chu kỳ tròn đầy và viên mãn! Chúc mừng chúng ta đã cùng nhau viết nên chặng đường thật đáng tự hào.' },
  { title: 'Sức Khỏe Dồi Dào', text: 'Năm mới 01/01, chúc bạn và gia đình luôn dồi dào sức khỏe, bình an và ngập tràn tiếng cười hạnh phúc.' },
  { title: 'Chuyên Nghiệp & Minh Bạch', text: 'Chuẩn mực trong từng chi tiết nhỏ nhất tạo nên uy tín vững bền của Tổng Công ty Bảo hiểm BIDV.' },
  { title: 'Tỏa Sáng Theo Cách Riêng', text: 'Mỗi thành viên đều có một ánh sáng riêng biệt. Chúc năm mới bạn sẽ tỏa sáng rực rỡ hơn bao giờ hết!' },
  { title: 'Gắn Kết Yêu Thương', text: 'BIC Cửu Long không chỉ là nơi làm việc, mà còn là ngôi nhà thứ hai luôn ấm áp tình đồng đội.' },
  { title: 'Khởi Xuân Như Ý', text: 'Ngày đầu năm mới 01/01, chúc mọi dự định và kế hoạch của bạn đều hanh thông, thuận buồm xuôi gió!' },
  { title: 'Kiên Định Mục Tiêu', text: 'Dù sóng gió ngoài kia có lớn đến đâu, chỉ cần đồng lòng nhìn về một hướng, chúng ta sẽ luôn cán đích vinh quang.' },
  { title: 'Tri Ân Cống Hiến', text: 'Mỗi giờ làm việc chăm chỉ của bạn đều là một viên gạch vàng xây nên ngôi nhà BIC Cửu Long vững chãi.' },
  { title: 'KPI Vượt Mốc', text: 'Chúc bạn năm mới chốt deal mượt mà, doanh thu bùng nổ, mọi chỉ tiêu đều về đích sớm hơn dự kiến!' },
  { title: 'Bình An Mỗi Ngày', text: 'Mang bình an đến cho khách hàng, chúc chính bạn cũng luôn được bình an và may mắn che chở mỗi ngày.' },
  { title: 'Tinh Thần Học Hỏi', text: 'Mỗi ngày tiến bộ thêm 1% sẽ tạo nên những bước nhảy vọt phi thường sau một năm. Chúc bạn luôn vươn lên!' },
  { title: 'Tự Hào Màu Áo BIC', text: 'Sắc xanh ngọc lục bảo và vàng mai ánh kim luôn là niềm tự hào trên mỗi chặng đường chúng ta đi qua.' },
  { title: 'Sẻ Chia & Thấu Hiểu', text: 'Lắng nghe bằng trái tim, phục vụ bằng trách nhiệm — đó là bí quyết giữ trọn yêu thương từ khách hàng.' },
  { title: 'Vững Bước Vươn Xa', text: '12 năm là bệ phóng vững chắc để BIC Cửu Long vươn tầm cao mới trong hành trình chinh phục những kỷ lục tiếp theo.' },
  { title: 'Năng Lượng Tích Cực', text: 'Chúc bạn luôn giữ được sự lạc quan, tinh thần thép và trái tim ấm áp trước mọi thử thách của tuổi mới.' },
  { title: 'Hạnh Phúc Viên Mãn', text: 'Thành công lớn nhất là cân bằng được sự nghiệp thăng hoa và tổ ấm ngập tràn yêu thương. Chúc bạn trọn vẹn cả hai!' },
  { title: 'Sáng Tạo Không Giới Hạn', text: 'Mọi ý tưởng nhỏ đều có thể tạo nên thay đổi lớn. Chúc bạn luôn tự tin thể hiện dấu ấn cá nhân tại BIC Cửu Long!' },
  { title: 'Tốc Độ & Chính Xác', text: 'Nhanh nhạy nắm bắt cơ hội, chuẩn xác trong từng quyết định — chúc bạn một năm làm việc thật hiệu quả!' },
  { title: 'Trọn Vẹn Tin Yêu', text: 'Cảm ơn vì bạn đã chọn gắn bó và đồng hành. Sự hiện diện của bạn làm tập thể BIC Cửu Long thêm trọn vẹn!' },
  { title: 'Khát Vọng Dẫn Đầu', text: 'Không hài lòng với những gì đã đạt được, chúng ta cùng nhau hướng tới vị thế dẫn đầu thị trường khu vực!' },
  { title: 'Gieo Hạt Yêu Thương', text: 'Mỗi hành động tử tế hôm nay sẽ nở hoa thành những điều tốt đẹp bất ngờ trong tương lai. Chúc bạn luôn rạng rỡ!' },
  { title: 'Đồng Tâm Hiệp Lực', text: 'Một cây làm chẳng nên non — những mảnh ghép đồng lòng chụm lại làm nên dấu ấn 12 năm chói lọi của BIC Cửu Long!' },
  { title: 'Mở Lối Thành Công', text: 'Chúc năm 2027 mở ra trước mắt bạn thật nhiều cánh cửa cơ hội mới và những bước thăng tiến xứng đáng.' },
  { title: 'Trái Tim Kiên Trì', text: 'Kiên trì là chiếc chìa khóa mở mọi cánh cửa khó nhất. Chúc bạn luôn vững tay chèo trên hành trình phía trước!' },
  { title: 'Rực Rỡ Tuổi 12', text: 'Tuổi 12 ngập tràn sức trẻ, kinh nghiệm dày dặn và khát khao chinh phục. Cùng nâng ly chúc mừng BIC Cửu Long!' },
  { title: 'Tài Lộc Đong Đầy', text: 'Chúc bạn năm mới thu nhập tăng cao, thưởng về rủng rỉnh, công việc suôn sẻ và vạn sự hanh thông!' },
  { title: 'Dấu Ấn Tự Hào', text: 'Mỗi lời chúc bạn gửi hôm nay sẽ mãi là một dấu ấn đẹp trong cuốn nhật ký 12 năm của đại gia đình BIC.' },
  { title: 'Niềm Vui Bất Tận', text: 'Mong rằng mọi áp lực đều hóa nhẹ tênh, chỉ còn lại niềm vui và sự hào hứng trong từng ngày làm việc.' },
  { title: 'Sáng Mãi Tương Lai', text: 'Phía trước là bầu trời rộng mở. Chúc BIC Cửu Long và toàn thể anh chị em luôn rực rỡ trên mọi nẻo đường!' },
  { title: 'Mảnh Ghép Hoàn Hảo', text: 'Mảnh ghép rực rỡ này góp phần khép lại bức tranh 12 năm thật trọn vẹn! Chúc đại gia đình BIC Cửu Long mãi vững mạnh và thịnh vượng!' },
];

const ALL_PIECE_POOL = [
  ...(docxMessages.start || []).map((text) => ({ title: 'Ngày Đầu Đáng Nhớ', text })),
  ...(docxMessages.team || []).map((text) => ({ title: 'Đồng Đội Thân Thương', text })),
  ...(docxMessages.newage || []).map((text) => ({ title: 'Tuổi Mới Rực Rỡ', text })),
  ...PIECE_MESSAGES,
];

const PIECE_SEEN_KEY = 'bic_seen_piece_msgs_v2';

export function pickRandomPieceMessage() {
  const total = ALL_PIECE_POOL.length;
  let seen = [];
  try {
    const raw = localStorage.getItem(PIECE_SEEN_KEY);
    seen = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(seen)) seen = [];
  } catch {
    seen = [];
  }

  let available = [];
  for (let i = 0; i < total; i++) {
    if (!seen.includes(i)) available.push(i);
  }

  if (available.length === 0) {
    const lastIdx = seen[seen.length - 1];
    seen = [];
    available = Array.from({ length: total }, (_, i) => i).filter((i) => i !== lastIdx);
  }

  const chosenIdx = available[Math.floor(Math.random() * available.length)];
  try {
    localStorage.setItem(PIECE_SEEN_KEY, JSON.stringify([...seen, chosenIdx]));
  } catch {
    // Ignore
  }

  return ALL_PIECE_POOL[chosenIdx];
}

export function getPieceMessage(pieceIndex) {
  const idx = ((pieceIndex || 1) - 1) % PIECE_MESSAGES.length;
  return PIECE_MESSAGES[idx];
}
