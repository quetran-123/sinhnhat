// 396 unique heartfelt letters (132 each for "Ngày đầu", "Đồng đội", "Tuổi mới")
// Combines all 246 messages from BIC-Cuu-Long-246-Thong-Diep.docx + 150 curated letters
// Smart non-repeating random shuffle per envelope so every open feels fresh and special!
import docxMessages from './bicDocxMessages.json';

const BASE_LETTERS = {
  start: [
    'Mười hai năm trước, từ những bước chân đầu tiên đầy bỡ ngỡ nhưng ngập tràn nhiệt huyết, BIC Cửu Long đã gieo mầm niềm tin trên vùng đất Chín Rồng.',
    'Ngày đầu tiên luôn là trang sách đẹp nhất — nơi những ước mơ lớn bắt đầu từ sự giản dị, chân thành và lòng quyết tâm không lùi bước.',
    'Nhớ những ngày đầu còn nhiều gian khó, nhưng ánh mắt của từng người vẫn luôn rực sáng niềm tin vào một tương lai vững mạnh.',
    'Mỗi thành công rực rỡ hôm nay đều mang dáng hình của những giọt mồ hôi lặng thầm từ thuở sơ khai 01.01.2015.',
    'Khởi đầu không cần hoàn hảo, chỉ cần đủ bản lĩnh để bước đi — và BIC Cửu Long đã bước đi bằng cả trái tim.',
    'Ngày đầu đặt nền móng cho thương hiệu Bảo hiểm BIDV tại Cửu Long cũng là ngày mở ra một hành trình nghĩa tình dài lâu.',
    'Cảm ơn những người tiên phong đã dám mở lối, dám tin tưởng và bền bỉ xây những viên gạch đầu tiên cho ngôi nhà chung.',
    'Từ những hợp đồng đầu tiên được trao tận tay khách hàng, chữ Tín đã trở thành kim chỉ nam xuyên suốt 12 năm qua.',
    'Mỗi lần ngoái nhìn lại vạch xuất phát, ta lại thêm trân trọng từng chặng đường đã đi qua và càng vững tin vào con đường phía trước.',
    'Ngày đầu tuy nhỏ bé về quy mô, nhưng chưa bao giờ nhỏ bé về khát vọng phục vụ và che chở cộng đồng.',
    'Có những buổi sáng đầu năm se lạnh, nhưng văn phòng BIC Cửu Long vẫn luôn ấm áp bởi tinh thần sẵn sàng cống hiến.',
    'Từng bước đi chập chững ngày nào giờ đã trở thành những sải bước tự tin, khẳng định vị thế hàng đầu khu vực.',
    'Ngày đầu dạy chúng ta bài học quý giá nhất: không gì có thể cản bước một tập thể đồng lòng và kiên định.',
    'Hạt giống niềm tin gieo xuống vào ngày 01/01 năm ấy, qua 12 mùa nắng mưa, nay đã vươn mình thành cây cổ thụ vững chãi.',
    'Kỷ niệm ngày đầu không nằm ở những con số lớn lao, mà ở nụ cười rạng rỡ khi thấy khách hàng thực sự an tâm.',
    'Dù thời gian có trôi qua bao lâu, tinh thần tiên phong của ngày đầu tiên vẫn luôn là ngọn lửa giữ ấm mọi thế hệ BIC Cửu Long.',
    'Mọi hành trình vạn dặm đều khởi nguồn từ một chữ Dám — dám bắt đầu, dám thử thách và dám mơ ước lớn.',
    'Ngày đầu gặp nhau là cơ duyên, đi cùng nhau suốt 12 năm là sự gắn bó được tôi luyện qua biết bao kỷ niệm.',
    'Những trang hồ sơ viết tay, những chuyến đi xa nắng gió ngày đầu đã viết nên bản lĩnh thép của người làm bảo hiểm BIC.',
    'Chính sự khiêm nhường và cầu thị từ những ngày đầu đã giúp BIC Cửu Long từng bước chinh phục trái tim khách hàng miền Tây.',
    'Nếu được quay lại ngày đầu tiên ấy, chắc chắn ai cũng sẽ mỉm cười tự hào vì mình đã chọn đúng nơi để gửi gắm thanh xuân.',
    'Mỗi khó khăn thuở ban đầu giống như cơn gió ngược giúp cánh diều BIC Cửu Long bay cao và vững vàng hơn.',
    'Ngày đầu không có đường trải hoa hồng, chỉ có những người bền chí cùng nhau mở lối thành đường lớn.',
    'Giữ trọn tâm thế của ngày đầu tiên — luôn tươi mới, luôn nhiệt thành và luôn lắng nghe — chính là bí quyết để mãi phát triển.',
    'Từ một dấu chấm nhỏ trên bản đồ ngày 01.01.2015, BIC Cửu Long đã vươn mình trở thành điểm sáng tự hào của hệ thống.',
    'Nhớ những lần cả nhóm thức khuya chuẩn bị cho buổi lễ đầu tiên, mệt nhưng ai cũng rạng rỡ niềm vui khó tả.',
    'Ngày đầu tiên là lời hứa thầm lặng: mang sự bình an thiết thực nhất đến với từng gia đình, từng doanh nghiệp.',
    'Không ai quên được cảm giác vỡ òa khi nhận lời cảm ơn đầu tiên từ khách hàng — khoảnh khắc khẳng định giá trị nghề bảo hiểm.',
    '12 năm nhìn lại, điều đẹp đẽ nhất vẫn là tinh thần không ngại khó, không ngại khổ đã thấm sâu từ những ngày sơ khai.',
    'Mỗi viên gạch nền móng ngày đầu đều được đặt bằng sự tử tế, minh bạch và trách nhiệm trọn vẹn.',
    'Chặng đường 12 năm chứng minh rằng: khi khởi đầu bằng cái Tâm sáng, mọi bước tiến về sau đều bền vững.',
    'Ngày đầu ta gieo mầm hy vọng, hôm nay ta gặt hái niềm tự hào và tiếp tục ươm thêm những ước mơ mới.',
    'Những câu chuyện ngày đầu luôn là nguồn cảm hứng bất tận để thế hệ trẻ hôm nay thêm yêu và tự hào về BIC Cửu Long.',
    'Bắt đầu vào đúng ngày đầu năm mới 01/01 là một nhân duyên đẹp — tượng trưng cho sức sống mới và sự khởi sắc không ngừng.',
    'Từ những bước đi đầu tiên đầy thận trọng, BIC Cửu Long đã chứng tỏ sức bật mạnh mẽ và tầm nhìn dài hạn.',
    'Cảm ơn ngày đầu tiên vì đã kết nối những con người xa lạ thành một đại gia đình gắn bó keo sơn.',
    'Mỗi khi gặp thử thách mới, chỉ cần nhớ lại lý do mình bắt đầu, nguồn năng lượng trong tim sẽ lại bùng cháy.',
    'Ngày đầu là ký ức vàng son, hiện tại là niềm tự hào và tương lai là bầu trời rộng mở đang chờ phía trước.',
    'Từng dấu chân đi qua khắp các tỉnh miền Tây ngày đầu đã dệt nên mạng lưới tin yêu rộng khắp hôm nay.',
    'Không có phép màu nào tự nhiên xuất hiện — phép màu của BIC Cửu Long đến từ sự bền bỉ không ngừng từ ngày đầu tiên.',
    'Những ước mơ năm 2015 tưởng chừng xa vời, hôm nay đã trở thành hiện thực rực rỡ nhờ nỗ lực chung của tất cả chúng ta.',
    'Ngày đầu cho ta bản lĩnh, năm tháng cho ta trưởng thành, và 12 năm cho ta một gia tài kỷ niệm vô giá.',
    'Trân trọng quá khứ để bước tới tương lai — hành trình từ ngày đầu tiên sẽ mãi là niềm kiêu hãnh trong tim mỗi người.',
    'Mỗi lần nhắc đến hai chữ "Ngày đầu", lòng lại bồi hồi nhớ về những nụ cười chân chất và tình cảm ấm áp thuở ban sơ.',
    'Sự chuyên nghiệp hôm nay được chắt lọc từ hàng ngàn bài học thực tế quý báu suốt từ ngày đầu thành lập.',
    'Ngày đầu tiên, chúng ta chọn chữ Tín làm gốc; 12 năm sau, chữ Tín ấy đã nở hoa thành thương hiệu vững bền.',
    'Cảm ơn thanh xuân rực rỡ đã cùng BIC Cửu Long đi qua từ những ngày đầu tiên đầy cảm xúc.',
    'Dù đi xa đến đâu, hãy luôn giữ trong tim ngọn lửa trong trẻo và nhiệt thành của ngày đầu tiên ấy.',
    'Ngày đầu là khúc dạo đầu dịu êm, còn 12 năm qua là bản hòa ca hào hùng của niềm tin và khát vọng.',
    'Xin gửi lời tri ân sâu sắc nhất đến tất cả những bàn tay, khối óc đã góp phần làm nên ngày đầu tiên đáng nhớ của BIC Cửu Long!',
  ],

  team: [
    'Không có hành trình rực rỡ nào đi một mình — chính tình đồng đội ấm áp đã biến mỗi ngày làm việc thành một niềm vui.',
    'Cảm ơn những người đồng nghiệp luôn sẵn sàng giơ tay hỗ trợ khi công việc dồn dập, để không một ai phải bước đi lẻ loi.',
    'Ở BIC Cửu Long, đồng đội không chỉ là người ngồi cạnh bàn làm việc, mà là người bạn chân thành cùng sẻ chia buồn vui.',
    'Một lời hỏi thăm nhẹ nhàng, một ly cà phê buổi sáng cũng đủ tiếp thêm năng lượng cho cả ngày dài bận rộn.',
    'Sức mạnh lớn nhất của chúng ta không nằm ở từng cá nhân xuất sắc, mà ở sự ăn ý khi tất cả cùng chung một nhịp đập.',
    'Cảm ơn bạn vì luôn giữ tinh thần lạc quan, mang tiếng cười rộn rã xua tan mọi căng thẳng áp lực cuối tháng.',
    'Khi cùng nhau gánh vác, việc khó hóa nhẹ tênh; khi cùng nhau ăn mừng, niềm vui lại nhân lên gấp bội.',
    'Mỗi thành viên là một sắc màu riêng biệt, hòa quyện lại tạo nên bức tranh BIC Cửu Long hài hòa và đầy sức sống.',
    'Tình đồng đội đẹp nhất là lúc khó khăn không ai quay lưng, lúc thành công ai cũng vui mừng cho nhau bằng cả tấm lòng.',
    'Cảm ơn những người anh, người chị đi trước đã tận tình chỉ bảo, truyền lửa nghề bằng tất cả sự bao dung.',
    'Cảm ơn những bạn trẻ năng động đã mang làn gió tươi mới, sáng tạo và nhiệt huyết đến cho ngôi nhà chung.',
    'Có những mùa cao điểm mệt nhoài, nhưng chỉ cần nhìn sang thấy đồng đội vẫn đang cố gắng, lòng lại có thêm động lực.',
    'Chúng ta có thể khác nhau về tính cách, nhưng luôn giống nhau ở tình yêu thương và trách nhiệm với BIC Cửu Long.',
    'Một tập thể mạnh là tập thể biết lắng nghe, tôn trọng sự khác biệt và nâng đỡ nhau cùng tiến bộ mỗi ngày.',
    'Cảm ơn những cái vỗ vai động viên đúng lúc — đôi khi chỉ một câu "cố lên nha" cũng đủ làm ấm cả một ngày.',
    'Những chuyến đi chung, những bữa cơm thân mật, những tiếng cười giòn tan sẽ mãi là thanh xuân đẹp nhất của chúng ta.',
    'Sự tử tế giữa những người đồng đội chính là sợi dây vô hình gắn kết BIC Cửu Long bền chặt qua 12 mùa xuân.',
    'Chúc cho tình cảm anh chị em trong đại gia đình BIC luôn chân thành, ấm áp và ngày càng khăng khít hơn nữa.',
    'Cảm ơn bạn đã luôn hết lòng vì mục tiêu chung, âm thầm cống hiến mà chẳng ngại vất vả.',
    'Đi cùng nhau là khởi đầu, gắn bó cùng nhau là tiến bộ, và đồng lòng cùng nhau chính là thành công.',
    'Mỗi khi khách hàng khen ngợi dịch vụ BIC Cửu Long, đó là phần thưởng chung cho sự phối hợp nhịp nhàng của tất cả phòng ban.',
    'Hậu phương vững chắc từ các bộ phận hỗ trợ cùng sự xông pha của đội ngũ kinh doanh đã tạo nên sức mạnh toàn diện.',
    'Trong đại gia đình này, mỗi ý kiến đều được trân trọng và mỗi nỗ lực dù nhỏ nhất đều xứng đáng được ghi nhận.',
    'Cảm ơn vì đã luôn bao dung cho những lúc vội vàng, luôn thấu hiểu cho những ngày áp lực và luôn ở bên nhau.',
    'Có những tình bạn đẹp bắt đầu từ nơi công sở và theo ta đi qua thật nhiều năm tháng đáng nhớ.',
    'Nụ cười của đồng đội mỗi sáng là liều vitamin tích cực nhất giúp ta tự tin chinh phục mọi thử thách.',
    'Cảm ơn tất cả những trái tim tận tụy đang ngày đêm giữ gìn uy tín và hình ảnh đẹp của BIC Cửu Long.',
    'Một ngọn nến thắp sáng góc nhỏ, nhiều ngọn nến chung tay sẽ thắp sáng cả bầu trời — đó chính là tinh thần của chúng ta.',
    'Dù ở vị trí nào, phòng ban nào, bạn luôn là một mảnh ghép quan trọng không thể thiếu của BIC Cửu Long.',
    'Chúc mỗi đồng đội đều tìm thấy niềm tự hào, niềm vui và sự trưởng thành trọn vẹn trên hành trình gắn bó cùng nhau.',
    'Cảm ơn những buổi họp sôi nổi đầy ý tưởng, nơi ai cũng mong muốn làm điều tốt nhất cho khách hàng và công ty.',
    'Khi niềm tin được trao đi giữa những người đồng đội, mọi giới hạn đều có thể bị phá vỡ.',
    'Tình đồng đội ở BIC Cửu Long mang đậm nét nghĩa tình miền Tây: chân chất, thật lòng và luôn hết mình vì nhau.',
    'Cảm ơn vì giữa nhịp sống hối hả, chúng ta vẫn luôn dành cho nhau sự quan tâm ấm áp như người một nhà.',
    'Mỗi thành quả đạt được đều có dấu ấn đóng góp của tập thể — không ai đứng ngoài niềm vui chung ấy.',
    'Hãy tiếp tục giữ chặt tay nhau, chia sẻ kinh nghiệm và cùng nhau tạo nên những cột mốc rực rỡ hơn nữa nhé!',
    'Có một nơi để trở về gọi là Nhà, có những người để cùng cố gắng gọi là Đồng đội — thật may mắn vì ta có nhau.',
    'Cảm ơn bạn vì sự kiên nhẫn, sự chuyên nghiệp và nguồn năng lượng lành mạnh bạn mang đến mỗi ngày.',
    'Những kỷ niệm cùng nhau vượt qua khó khăn chính là chất keo gắn kết tập thể bền vững nhất theo thời gian.',
    'Chúc đại gia đình BIC Cửu Long mãi giữ được không khí đoàn kết, vui tươi và ngập tràn yêu thương như hôm nay.',
    'Sự trưởng thành của mỗi người hôm nay đều có bóng dáng của sự dìu dắt và đồng hành từ tập thể.',
    'Cảm ơn những lời góp ý thẳng thắn nhưng đầy thiện chí giúp chúng ta hoàn thiện mình tốt hơn mỗi ngày.',
    'Cùng nhìn về một hướng, cùng chia sẻ một khát vọng — đó là lý do BIC Cửu Long luôn vững vàng tiến bước.',
    'Mỗi lần công ty tổ chức sự kiện, nhìn ai cũng háo hức chung tay, mới thấy tình cảm tập thể đáng quý biết nhường nào.',
    'Cảm ơn bạn đã chọn ở lại, chọn cống hiến và chọn đồng hành cùng BIC Cửu Long viết tiếp câu chuyện đẹp.',
    'Chúc tình đồng đội của chúng ta mãi bền lâu, để nhiều năm sau nhìn lại vẫn thấy tự hào vì đã từng kề vai sát cánh.',
    'Không cần lời hoa mỹ, chỉ cần sự chân thành trong từng việc nhỏ mỗi ngày đã đủ làm nên một tập thể tuyệt vời.',
    'Xin gửi một cái ôm tinh thần thật ấm áp tới tất cả các đồng đội thân thương nhân dịp sinh nhật 12 năm!',
    'Chúng ta tự hào về công ty, và công ty cũng vô cùng tự hào khi có những đồng đội tuyệt vời như bạn.',
    'Cảm ơn đồng đội — những người đã biến 12 năm hành trình thành một ký ức thật rực rỡ và trọn vẹn!',
  ],

  newage: [
    'Chào tuổi 12 rực rỡ! Chúc BIC Cửu Long năm mới 01.01.2027 vững vàng bản lĩnh, bứt phá doanh thu và tỏa sáng vươn xa!',
    'Bước sang tuổi 12 — chu kỳ mới tràn đầy sinh khí! Chúc bạn sức khỏe dồi dào, công việc hanh thông và vạn sự như ý.',
    'Năm mới 2027 mở ra cánh cửa của những cơ hội lớn. Chúc bạn tự tin đón nhận và chinh phục mọi đỉnh cao mới!',
    'Chúc tuổi mới mang đến cho đại gia đình BIC Cửu Long thật nhiều hợp đồng giá trị, khách hàng tin yêu và thắng lợi nối tiếp thắng lợi.',
    'Tuổi 12 là tuổi của sự trưởng thành chín muồi và sức bật mãnh liệt. Chúc BIC Cửu Long dẫn đầu chất lượng, vững bước tiên phong!',
    'Chúc bạn một năm mới luôn bình an trong tâm hồn, rạng rỡ trên nụ cười và trọn vẹn trong từng ước mơ ấp ủ.',
    'Khởi đầu ngày 01/01 thật tươi sáng — chúc mọi kế hoạch của bạn trong năm mới đều về đích sớm hơn mong đợi!',
    'Chúc thu nhập tăng cao, thưởng về rủng rỉnh, sự nghiệp thăng hoa và gia đình luôn ngập tràn tiếng cười hạnh phúc.',
    'Tuổi 12 chúc BIC Cửu Long tiếp tục đổi mới sáng tạo, chuyển đổi số mạnh mẽ và mang trải nghiệm hoàn hảo nhất đến khách hàng.',
    'Chúc mỗi ngày trong năm mới của bạn đều là một ngày đáng nhớ với những tin vui bất ngờ và năng lượng tràn đầy.',
    'Mong rằng mọi áp lực cũ sẽ ở lại phía sau, nhường chỗ cho sự nhẹ nhàng, may mắn và thành công rực rỡ ở tuổi mới.',
    'Chúc bạn luôn giữ được ngọn lửa đam mê, tinh thần học hỏi không ngừng và sự tự tin để tỏa sáng theo cách riêng.',
    'Tuổi 12 — chúc BIC Cửu Long vươn tầm cao mới, ghi thêm thật nhiều dấu ấn tự hào trên bản đồ bảo hiểm Việt Nam.',
    'Chúc gia đình nhỏ của bạn luôn mạnh khỏe, bình an, là hậu phương vững chắc để bạn yên tâm chinh phục sự nghiệp.',
    'Năm mới chúc KPI xanh rực, hợp đồng ký liền tay, khách hàng hài lòng tuyệt đối và đồng nghiệp luôn vui vẻ bên nhau.',
    'Mỗi bình minh của tuổi 12 là một cơ hội mới để chúng ta làm tốt hơn hôm qua. Chúc hành trình phía trước thật huy hoàng!',
    'Chúc bạn gặp nhiều quý nhân, đón nhiều cơ hội tốt và gặt hái những thành quả xứng đáng với công sức đã bỏ ra.',
    'Tuổi mới thêm bản lĩnh, thêm khát vọng, thêm gắn kết — cùng nhau đưa BIC Cửu Long tiến xa hơn nữa nhé!',
    'Chúc cho sắc xanh ngọc và vàng ánh kim của BIC Cửu Long ngày càng lan tỏa mạnh mẽ khắp vùng đất Chín Rồng.',
    'Năm mới chúc bạn luôn đủ sức khỏe để đi xa, đủ kiên trì để bền bỉ và đủ yêu thương để hạnh phúc mỗi ngày.',
    'Chúc những ước mơ còn dang dở của năm cũ sẽ nở hoa rực rỡ ngay trong năm mới 2027 này!',
    'Tuổi 12 rạng ngời — chúc BIC Cửu Long mãi là điểm tựa an tâm hàng đầu trong lòng khách hàng và đối tác.',
    'Chúc bạn có một năm làm việc thật nhiều cảm hứng, nhiều ý tưởng đột phá và những bước tiến vững chắc trong sự nghiệp.',
    'Ngày đầu năm mới 01/01, chúc vạn điều may mắn, ngàn điều bình an và trăm phần thành công sẽ gõ cửa nhà bạn!',
    'Chúc đại gia đình BIC Cửu Long luôn đoàn kết một lòng, cùng nhau tạo nên một năm 2027 đại thắng!',
    'Mong rằng tuổi 12 sẽ viết tiếp những trang kỷ lục mới đầy kiêu hãnh và những kỷ niệm ngọt ngào khó quên.',
    'Chúc bạn luôn giữ được trái tim ấm áp, cái đầu tỉnh táo và nụ cười tươi tắn trên mọi chặng đường phía trước.',
    'Tuổi mới chúc mọi chuyến công tác đều thượng lộ bình an, mọi cuộc gặp gỡ đều mang về niềm tin và cơ hội.',
    'Chúc BIC Cửu Long tuổi 12 ngày càng lớn mạnh, uy tín vươn xa, phúc lợi dồi dào cho toàn thể cán bộ nhân viên.',
    'Năm mới chúc bạn cân bằng tuyệt vời giữa công việc thành công và cuộc sống riêng tư ngập tràn niềm vui.',
    'Hãy tin rằng những điều tốt đẹp nhất vẫn đang chờ phía trước — chúc tuổi 12 rực rỡ hơn tất cả những gì ta từng mơ!',
    'Chúc từng mảnh ghép của BIC Cửu Long đều tỏa sáng lấp lánh, cùng tạo nên một năm 2027 thật bùng nổ!',
    'Tuổi mới chúc bạn luôn mạnh mẽ trước thử thách, dịu dàng với chính mình và hạnh phúc với những gì mình đang xây đắp.',
    'Chúc năm mới 2027 thuận buồm xuôi gió, mã đáo thành công, mọi chỉ tiêu kinh doanh đều vượt mức ngoạn mục!',
    'Chúc bạn mỗi sáng thức dậy đều thấy hào hứng, mỗi tối trở về đều thấy bình yên và tự hào về ngày đã qua.',
    'Mừng sinh nhật 12 năm BIC Cửu Long — chúc ngọn lửa nhiệt huyết mãi cháy sáng, dẫn lối đến những vinh quang mới!',
    'Chúc năm mới mở ra thật nhiều mối quan hệ tốt đẹp, đối tác tin cậy và khách hàng trung thành gắn bó dài lâu.',
    'Tuổi 12 chúc tập thể chúng ta thêm vững vàng nội lực, nâng tầm dịch vụ và chinh phục những mục tiêu đầy tham vọng.',
    'Chúc bạn gặt hái thật nhiều niềm vui nhỏ bé mỗi ngày để gom góp thành một năm 2027 thật viên mãn.',
    'Chúc BIC Cửu Long mãi giữ vững phong độ đỉnh cao, luôn là niềm tự hào của từng thành viên và gia đình.',
    'Năm mới chúc mọi điều tốt lành nhất sẽ đến với bạn: sức khỏe, tài lộc, bình an và thật nhiều tiếng cười!',
    'Tuổi 12 khởi sắc — chúc mọi dự án mới đều triển khai suôn sẻ, đạt hiệu quả vượt trội và lan tỏa giá trị tích cực.',
    'Chúc bạn luôn tự tin tiến bước, biến mọi thử thách thành bàn đạp để vươn lên phiên bản tuyệt vời nhất của chính mình.',
    'Mừng ngày 01/01 — chúc BIC Cửu Long sang tuổi mới rực rỡ như ánh bình minh, vững chãi như dòng sông Cửu Long!',
    'Chúc bạn năm mới ít âu lo, nhiều may mắn, công việc thuận lợi và luôn được bao quanh bởi những người thương yêu.',
    'Tuổi 12 hứa hẹn thật nhiều điều kỳ diệu — chúc tất cả chúng ta cùng khỏe mạnh để đón trọn mọi niềm vui phía trước!',
    'Chúc những lời chúc đẹp nhất hôm nay sẽ sớm hóa thành hiện thực rực rỡ trong từng ngày của năm 2027.',
    'Chúc BIC Cửu Long tuổi 12 phát triển bền vững, sáng tạo không ngừng và mãi là ngôi nhà hạnh phúc của mọi thành viên.',
    'Chúc bạn một năm mới rực rỡ thành công, đong đầy sức khỏe và tràn ngập yêu thương bên gia đình, đồng đội!',
    'Chúc Mừng Sinh Nhật 12 Năm BIC Cửu Long (01.01.2015 – 01.01.2027) — Vững Vàng Bản Lĩnh, Tỏa Sáng Vươn Xa!',
  ],
};

export const ENVELOPE_LETTERS = {
  start: [...(docxMessages.start || []), ...BASE_LETTERS.start],
  team: [...(docxMessages.team || []), ...BASE_LETTERS.team],
  newage: [...(docxMessages.newage || []), ...BASE_LETTERS.newage],
};

const SEEN_STORAGE_PREFIX = 'bic_seen_letters_v2_';

export function pickRandomUniqueLetter(categoryId) {
  const pool = ENVELOPE_LETTERS[categoryId] || ENVELOPE_LETTERS.start;
  const total = pool.length;

  let seen = [];
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_PREFIX + categoryId);
    seen = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(seen)) seen = [];
  } catch {
    seen = [];
  }

  let available = [];
  for (let i = 0; i < total; i++) {
    if (!seen.includes(i)) available.push(i);
  }

  // Once all 50 letters have been read, reset cleanly and avoid immediate repeat of the last one
  if (available.length === 0) {
    const lastIdx = seen[seen.length - 1];
    seen = [];
    available = Array.from({ length: total }, (_, i) => i).filter((i) => i !== lastIdx);
  }

  const chosenIdx = available[Math.floor(Math.random() * available.length)];
  const nextSeen = [...seen, chosenIdx];

  try {
    localStorage.setItem(SEEN_STORAGE_PREFIX + categoryId, JSON.stringify(nextSeen));
  } catch {
    // Ignore storage errors
  }

  return {
    number: chosenIdx + 1,
    total,
    text: pool[chosenIdx],
  };
}
