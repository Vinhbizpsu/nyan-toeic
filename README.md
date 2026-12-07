# NYAN TOEIC V9.4 – Public Release Candidate

732 mục từ, 827 câu luyện hoạt động (12 Test), 24 đoạn đọc, 140 bài, 64 câu mèo không trùng giữa 30 mèo. Đưa toàn bộ nội dung ZIP lên repo riêng, index.html và .nojekyll ở gốc. Chưa triển khai. Mục tiêu nội dung dài hạn chưa hoàn thành.

# NYAN TOEIC V9.2 – Public Beta candidate

Website tĩnh tiếng Việt học TOEIC Part 5, độc lập, không liên kết ETS. Đưa toàn bộ nội dung ZIP này (index.html ở gốc) lên repository riêng, Settings → Pages → Deploy from a branch → main / (root). Chưa triển khai.

Tài khoản chỉ là hồ sơ cục bộ, không đồng bộ và không bảo đảm duy nhất toàn Internet. Từ V10.2, cần mã khôi phục một lần đã tạo khi đăng nhập; không thể đặt lại chỉ bằng tên. Không sử dụng mật khẩu quan trọng. Không có Admin mặc định, thu phí, AI hoặc thu thập phản hồi từ xa. Mã và đáp án có thể xem công khai. Góp ý tạo nội dung sao chép thủ công. TTS tùy thiết bị.

PWA: dùng HTTPS, chờ bộ nhớ đệm sẵn sàng, kiểm tra khi mất mạng; đóng toàn bộ tab trước khi dùng bản cập nhật. Xóa dữ liệu trình duyệt có thể mất tiến độ. Chưa xác nhận cài đặt và ngoại tuyến thực tế trong môi trường kiểm thử.

Nguồn: https://www.ets.org/toeic/test-takers/prepare.html · https://www.iibc-global.org/toeic/test/lr/about/format/sample05.html · https://dictionary.cambridge.org/grammar/british-grammar/ · https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference

V9.2: 14 mèo phần thưởng (5 Rare, 4 Super Rare, 3 Epic, 2 Ultra Rare), không trùng trước khi đủ bộ. Test nộp đủ và mốc học tập thưởng theo hồ sơ cục bộ. Không mất mèo, không mua bán. Độ hiếm chỉ là quy ước NYAN. Mèo đã mở có thể dùng avatar và triệu hồi, kể cả qua nút Gọi thêm mèo trên điện thoại. Android Chrome → menu ⋮ → Cài ứng dụng/Thêm vào màn hình chính; iOS Safari → Chia sẻ → Thêm vào màn hình chính. Cần thử trên HTTPS và thiết bị thật. Nguồn giống mèo: https://cfa.org/breeds/ ; https://cfa.org/breed/khao-manee/ ; https://cfa.org/breed/lykoi/ .

## V9.3 – Vocabulary Universe (đợt 1)
252 từ, 24 lĩnh vực hiển thị, 62 nhóm họ từ, học từng từ, 8 kiểu luyện, 6 đoạn đọc, sổ tay và bản đồ tiến độ. Mục tiêu 3.000 từ chưa hoàn thành. Mức độ do NYAN ước lượng, nội dung tự biên soạn, chưa có kiểm định độc lập. IPA Mỹ gần đúng từ CMUdict (dấu sắc/huyền trên nguyên âm thể hiện trọng âm); giấy phép ./assets/CMUDICT-LICENSE.txt. PWA và phát âm cần kiểm tra trên thiết bị thật. Giữ nguyên 767 câu luyện và 140 bài. Chưa triển khai trực tuyến.


## V9.4 – Part 5 Release Candidate
- 732 mục từ (480 mới), 24 lĩnh vực, 100 họ từ, 1.464 cụm theo mục; 827 câu luyện hoạt động, 12 Test, 24 đoạn đọc, 140 bài. 64 câu động viên song ngữ; 30 mèo có câu riêng không trùng khi tương tác. Giữ nội dung V9.3 và phần thưởng cũ.
- Chạy thử cổng 8086. Xem `START_V9_4.md` và `QA_V9_4.md`. Bản công khai riêng, chưa phát hành.
- Các mục tiêu dài hạn 3.000 từ, 2.000–3.000 câu, 20–30 Test, 100+ đoạn đọc chưa đạt; chưa có kiểm định học thuật độc lập hoặc xác nhận PWA trên thiết bị thật.

## V9.4.3
Hồ sơ minh họa Nyantoeic: đăng nhập trực tiếp bằng mật khẩu demo đã cấp; lần đầu trên mỗi trình duyệt tự tạo hồ sơ cục bộ. Không có quyền Admin, không phải điểm thật. Tên dành riêng cho minh họa, không dùng để học thật. Giữ showcase.js và các hook khi nâng cấp; cấu trúc Part 6/7 mới cần tích hợp riêng. Nếu đã có hồ sơ cùng tên, dùng mật khẩu hiện có hoặc chức năng quên mật khẩu. Đóng tất cả tab/PWA để cập nhật cache, không xóa dữ liệu trang web.

## V9.4.4 — Cat Expansion
Thêm 20 mẫu mèo lấy cảm hứng từ giống mèo, 34 mèo thưởng (13 Rare, 10 Super Rare, 6 Epic, 5 Ultra Rare), 45 mẫu tổng cộng. Mở tối đa 50 mèo, gọi đủ bằng một nút. 64 lời thoại cũ giữ nguyên; không trùng lời thoại được gán cho mèo đang hiện. Giữ ID mèo và sự kiện cũ; thêm 20 mốc thưởng, có thể ghi nhận hồi tố theo tiến độ đã lưu. Tỉ lệ cơ bản 55/27/13/5, tăng theo chuỗi chưa có phần thưởng cấp cao, mỗi 10 lượt ưu tiên cấp cao và bảo đảm UR sau 20 lượt chưa nhận UR nếu còn. Thống kê lượt mới bắt đầu từ bản này. Hồ sơ Nyantoeic tự mở 45 mẫu; hồ sơ thường độc lập. Không cam kết tốc độ 50 mèo trên mọi thiết bị.

## V9.4.5 — Mobile Cat Experience
Bảng điều khiển nổi trên máy tính, điện thoại, iPad: 0–50 mèo, +1/+5/+10, thu hết, ngủ/thức, kích thước, giảm chuyển động khi đông. Số lượng và lựa chọn lưu riêng theo hồ sơ/trình duyệt. Ẩn khi làm Test, tập trung, mở hộp thoại hoặc menu mobile; tránh thanh đầu và thanh điều hướng. Hồ sơ demo xenxinhdep tự tạo khi đăng nhập, mở sẵn mèo thưởng hiện có và bổ sung sau này, không tạo điểm hoặc tiến độ giả. Mèo cơ bản đã dùng được ngay, ghi nhận gặp thực tế. Mật khẩu demo công khai, không dùng làm mật khẩu thật. Không có đồng bộ đa thiết bị. Cần kiểm thử iOS/Android thật.

## V9.4.6 — Smooth Cats
Dùng một requestAnimationFrame chung, hạn chế đọc layout, bỏ ghi transform khi không đổi, giảm dò va chạm và hoạt ảnh SVG phụ khi thiết bị cảm ứng có từ 12 mèo. Triệu hồi từng nhóm 4 mèo trên thiết bị cảm ứng; desktop vẫn gọi ngay. Giữ tối đa 50, thao tác cảm ứng, bộ sưu tập và hồ sơ. Không khẳng định FPS thực tế trước khi kiểm tra trên thiết bị.
Gộp ghi nhận mèo mới trong đợt triệu hồi để tránh lưu toàn bộ tiến độ nhiều lần; lưu ngay khi hoàn tất, khi tạm dừng hoặc rời trang. Giữ chế độ desktop cũ.

## V9.4.7 — Part 5 Toolkit
Bỏ khóa chuyển câu Test: bỏ qua, nhảy, quay lại, sửa đáp án và đánh dấu tự do; đủ 30 đáp án trước khi nộp. Thêm nút đến câu chưa trả lời. Thêm 60 câu tự biên soạn Test 13–14, 420 câu Test, giữ ID/đề cũ. Học kiến thức → 15 nhóm dạng & bẫy Part 5, liên kết giáo trình. Nội dung mới được kiểm tra cấu trúc, chưa qua thẩm định độc lập. Không bảo đảm bao phủ mọi câu ETS hoặc điểm số.

## V9.7 — Personalized Learning
Hồ sơ ghi nhớ từng câu, lịch 1/3/7/14/30 ngày; di trú lịch sử cũ, thời điểm cũ không rõ được ước tính lúc di trú. Lộ trình 7/14/30 ngày, phản xạ 10/20/30/45 giây, lưu kết quả đoạn đọc, gợi ý dạng bẫy. Giữ key cũ; tránh ghi đè dữ liệu lỗi/xung đột tab, bỏ lần ghi không đổi, cảnh báo lỗi. Không đồng bộ hoặc xuất nhập dữ liệu. Thời gian học xấp xỉ. Chưa kiểm thử trình duyệt thật.

Bổ sung 48 câu luyện theo 24 cặp đối lập, 30 câu Test 15, 48 mục từ không trùng tên mục cũ (từ mới chưa có IPA, dùng TTS tùy thiết bị). 15 đề, 450 câu Test, 780 mục từ. Không tuyên bố đạt mục tiêu 1.500 câu/từ hoặc 20 đề. Cần rà soát học thuật độc lập.

Thêm 12 câu kiểm tra độc lập, không đưa vào pool luyện thường; chỉ dùng câu chưa ghi nhận gặp. Câu luyện có lời giải được ghi nhận ngay khi trả lời, gộp với báo cáo hoàn tất để tránh đếm đôi. Trang ôn đến hạn dùng lịch mới. Tổng thêm 90 câu; không xóa lịch sử. Cơ chế chống ghi đè tab là kiểm tra lạc quan, không đồng bộ đa tab hoàn toàn.

## V9.7.1 — Account Required
Bắt buộc đăng nhập hoặc đăng ký cục bộ trước khi sử dụng. Chỉ cho khách mở đăng nhập, đăng ký, khôi phục mật khẩu. Chặn các route học trực tiếp, ẩn menu học và mèo, không ghi dữ liệu khách. Dữ liệu khách cũ vẫn giữ và có thể sao chép khi đăng ký. Các tài khoản cũ, demo, key dữ liệu và tiến độ không thay đổi. Đây là giới hạn giao diện client-side trên GitHub Pages, không phải bảo mật máy chủ; mã nguồn và nội dung tĩnh vẫn công khai. Chưa kiểm thử trình duyệt thật.

### V9.7.1 — Thông báo mục đích học tập
Sau mỗi lần đăng nhập thành công hoặc đăng ký (tự đăng nhập), hiện thông báo mục đích học tập và giới hạn nội dung TOEIC. Có nút Đã hiểu – Bắt đầu học; không hiện lại khi chuyển trang hoặc tải lại trong cùng phiên. Dùng dấu tạm sessionStorage riêng; không đổi dữ liệu học, tài khoản hoặc ID câu hỏi. Giao diện sáng/tối và mobile dùng dialog gốc. Chưa kiểm thử trình duyệt thật.

## V10.0 — Cozy Academic Experience
Trang chủ ưu tiên ngày học, bài học tiếp theo, thống kê thực tế và lối vào luyện tập. Bảng màu pastel bổ trợ cho từng nhóm; giữ giao diện tối, route, câu hỏi và dữ liệu. Mèo đi dạo chỉ xuất hiện khi gọi thủ công; không tự gọi khi tải lại, không có chu kỳ đi chơi tự động. Vào màn hình tập trung, Test, hộp thoại hoặc tab nền sẽ thu mèo; gọi lại thủ công. Giữ bộ sưu tập, nút gọi và cho ngủ, giới hạn 50. Thêm 132 mục từ tự biên soạn, tổng 912, không đổi ID cũ; có từ loại, nghĩa, hai cụm, câu ví dụ và dịch, độ khó NYAN; TTS tùy thiết bị, chưa có IPA cho từ mới hoặc thẩm định độc lập. Chưa kiểm thử thiết bị thật.

## V10.1 — Fluid Learning
Chuyển mục trực tiếp, hiệu ứng vào trang 210 ms, thay nội dung 140 ms, tải lần đầu 240 ms; hủy hiệu ứng cũ khi chuyển nhanh, không trì hoãn render. Hỗ trợ giảm chuyển động hệ điều hành và cài đặt NYAN. Hiệu ứng nút, tab, mở nhóm, hộp thoại; không làm mới bộ đếm đề thi bằng animation. Tra từ bằng chỉ mục, cache chuỗi tìm kiếm, gộp nhập tìm kiếm và tăng cường bài học theo khung hình, giảm polling mèo khi ngủ. Thêm 96 mục từ thuộc 24 lĩnh vực, tổng 1008; bảo toàn ID cũ. Chưa đo tốc độ tải, FPS hoặc kiểm thử thiết bị thật; nội dung mới tự biên soạn, chưa thẩm định độc lập và chưa bổ sung IPA.

## V10.2 — Stability & Performance
Sửa Collocations cho cụm nhiều từ, dấu nối và số nhiều; 1008/1008 mục từ tạo được câu hỏi. Nút mèo nằm trong luồng bố cục, ẩn ở Test, lịch sử và kết quả. Tạo mã khôi phục ngẫu nhiên 128 bit sau khi xác minh mật khẩu, lưu hash, dùng một lần; giữ nguyên ID và dữ liệu. Người dùng cũ cần tạo mã trước khi quên mật khẩu. Tách tải khách (3 script ban đầu + motion) khỏi 33 script học; chưa chia theo từng tính năng sau đăng nhập. Xóa bản sao V9.4 khỏi cây phát hành, bản gốc còn trong nhánh backup/v10.1-before-stability. Kiểm tra cú pháp và dữ liệu; kiểm thử trình duyệt và PWA cần thực hiện trên gói triển khai.

## V10.3 — Vocabulary Focus
Thêm 24 mục từ tự biên soạn, tổng 1032; nghĩa, 2 cụm, ví dụ Anh–Việt, độ khó NYAN. Giữ nguyên ID cũ. Chọn lĩnh vực, độ khó và 5/10/20 câu; Word Family/Ngữ cảnh dùng bộ riêng, số câu tùy kho. Xem kết quả, câu sai, luyện lại câu sai. Sửa thoát regex Collocations. Từ mới chưa thẩm định độc lập hoặc bổ sung IPA; TTS tùy thiết bị.

## V10.4 — Vocabulary Sense Audit (batch 1)
Rà soát cấu trúc 1.032 mục từ. 40 mục có các nghĩa phân theo từ loại, cụm, ví dụ và dịch riêng (96 nhóm nghĩa/giải thích); 18 mục đối chiếu tham khảo Cambridge, 22 mục rà soát nội bộ. Đủ 24 mục mới V10.3 trong batch này. Các mục chưa rà soát có nhãn trạng thái và liên kết tra cứu; không tuyên bố toàn bộ kho được kiểm định học thuật. Giữ nguyên ID, nghĩa trọng tâm và dữ liệu quiz cũ; tìm kiếm hỗ trợ nghĩa mở rộng. Không sao chép ví dụ của từ điển. Không thêm IPA chưa xác minh. Nguồn tham khảo theo mục từ trong data/vocab-senses-v104.js.

## V10.5 — Common Word Sense Audit (batch 2)
Ưu tiên từ thông dụng đa nghĩa. Bổ sung 26 mục đã tham khảo Cambridge, 170 nhóm nghĩa/cách dùng với ví dụ Anh–Việt tự biên soạn; tổng 66/1.032 mục đã rà soát mở rộng. Nghĩa gốc theo chủ đề, ID và tiến độ giữ nguyên. Đây là rà soát nghĩa phổ biến có chọn lọc, không phải xác nhận toàn bộ nghĩa, phiên âm hoặc thẩm định độc lập. Không thêm mục từ mới.

## V10.6 — Common Vocabulary Audit (batch 3)
Bổ sung 103 mục đã rà soát (431 nhóm nghĩa/cách dùng, ví dụ Anh–Việt tự biên soạn). 18 mục có tham khảo kết quả tra từ điển Cambridge, 85 mục rà soát nội bộ; không tuyên bố đã kiểm tra từng nghĩa độc lập. Tổng 169/1.032 mục có nghĩa mở rộng. Giữ nguyên ID, nghĩa gốc theo chủ đề và cấu trúc tiến độ. Không tăng số lượng mục từ hoặc sửa IPA chưa xác minh. Nhãn nguồn nêu rõ giới hạn đối chiếu.

## V10.7 — Common Vocabulary Audit (batch 4)
Rà soát nội bộ 93 mục từ phổ biến, 343 nhóm nghĩa/cách dùng và ví dụ Anh–Việt tự biên soạn; 17 mục có tham khảo trích đoạn kết quả tìm kiếm Cambridge, không truy cập được toàn văn nên tất cả vẫn ghi trạng thái editorial. Tổng 262/1.032 mục có nghĩa mở rộng. Giữ nguyên ID, nghĩa gốc, tiến độ, không bổ sung từ mới hoặc sửa IPA chưa xác minh. Chưa kiểm thử trình duyệt.

## V10.8 — Everyday Vocabulary Audit (batch 5)
Rà soát nội bộ 171 mục từ, 407 nhóm nghĩa và cách dùng, ưu tiên cấp độ cơ bản. 8 mục có liên kết nguồn tham khảo từ kết quả tìm kiếm Cambridge; tất cả mục mới vẫn ghi editorial, chưa thẩm định toàn văn từng nghĩa. Tổng 433/1.032 mục đã có nghĩa mở rộng. Giữ nguyên ID, nghĩa trọng tâm, dữ liệu học và IPA. Không thêm từ mới. Ví dụ Anh–Việt tự biên soạn. Chưa kiểm thử trình duyệt.

## V10.9 — Cozy Academic Design + Vocabulary Audit (batch 6)
Introduces DESIGN.md v1.0 with selected design-system principles; scoped CSS improves grammar reading and vocabulary sense hierarchy. Library sense groups are collapsed by default; bilingual study view remains expanded. Existing account, home, cat controls and motion unchanged. Reviews 117 existing headwords, 238 meaning/usage groups; 3 with Cambridge references and 114 editorial. Total 550/1,032 with expanded review. No new headwords, ID or original quiz-meaning changes. Browser visual acceptance not yet verified.

## V10.10 — Intermediate Vocabulary Audit (batch 7)
Rà soát 248 mục từ hiện có, 456 nhóm nghĩa/cách dùng, ví dụ Anh–Việt tự biên soạn. 3 mục tham khảo trực tiếp nội dung Cambridge Dictionary, 245 mục rà soát nội bộ. Tổng 798/1.032 mục có nghĩa mở rộng. Giữ nguyên ID, nghĩa trọng tâm của quiz, IPA, giao diện và cấu trúc dữ liệu học. Chưa thẩm định độc lập từng nghĩa; chưa kiểm thử trình duyệt.

## V10.11 — TOEIC Focus + Vocabulary Audit
Chuyển 24 mục cơ bản vào nhóm nền tảng (không xóa dữ liệu, không đổi ID); thêm 24 mục ưu tiên theo ngữ cảnh TOEIC Listening & Reading của ETS, không phải xếp hạng tần suất đề thi. Thư viện mặc định 1.032 mục ưu tiên; tìm kiếm, bộ lọc nền tảng, sổ tay, thẻ đã lưu và ôn đến hạn vẫn truy cập mục cũ. Phiên học mới, câu hỏi ngẫu nhiên và kế hoạch mới ưu tiên kho chính. Rà soát 234 mục cũ còn thiếu phần nghĩa mở rộng, bổ sung 400 nhóm nghĩa/cách dùng tính cả mục mới. Nén khoảng trắng JSON trong tệp nghĩa, không thay đổi dữ liệu cũ. Các mục mới và rà soát đợt này mang nhãn editorial; truy cập toàn văn Cambridge bị chặn, chưa đối chiếu độc lập đầy đủ. Không tự tạo IPA. Nguồn phạm vi TOEIC: https://www.ets.org/toeic/about/listening-reading.html . Chưa kiểm thử trình duyệt thực tế.

## V10.12 — Reading Focus + Semantic Review
Reviewed all 328 previously active level-1 entries for priority; archived 40 familiar low-priority entries without deleting IDs, notes, saved words or due-review access. Added 40 Reading-oriented words and expressions (Part 5 grammar and collocations, Part 6 cohesion, Part 7 workplace notices and correspondence); selection based on ETS test scope, not official frequency ranking. Re-reviewed 29 existing entries with targeted corrections and additional senses. Added 11 word-family group merges. Cambridge search excerpts consulted for pending, provided, contingent, complementary and subject; full entry access unavailable, all new and revised entries remain editorial. Original quiz meanings and old IDs retained. No new IPA without verification. No browser testing in this release. Sources: https://www.ets.org/toeic/about/listening-reading.html ; https://dictionary.cambridge.org/dictionary/english/pending ; https://dictionary.cambridge.org/dictionary/english/provided ; https://dictionary.cambridge.org/dictionary/english/contingent ; https://dictionary.cambridge.org/dictionary/english/complementary ; https://dictionary.cambridge.org/dictionary/english/subject .

## V10.13 — Reading Collocations and Semantic Review
Sàng lọc tiếp 288 mục cơ bản còn hoạt động; chuyển 36 mục ít ưu tiên vào nền tảng, không xóa ID hoặc dữ liệu. Bổ sung 36 mục ưu tiên Reading, 65 nhóm nghĩa/cách dùng, 8 nhóm họ từ. Rà soát lại 34 mục cũ (tách nghĩa, cấu trúc, ví dụ và dịch). Tất cả nội dung mới/revised là editorial; kết quả tra cứu Cambridge cho meet, observe, entitle, as of, in lieu of và address chỉ hỗ trợ các nghĩa cụ thể, chưa xác minh toàn bộ mục từ. Nguồn phạm vi Reading: https://www.ets.org/toeic/about/listening-reading.html . Không tuyên bố thống kê tần suất ETS. Giữ nguyên nghĩa gốc dùng trong quiz và ID cũ; không tự tạo IPA. Chưa kiểm thử trình duyệt.

## V10.14 — Reading Phrases and Semantic Precision
Verified all vocabulary scripts in boot order, including the 48 entries in data/mastery-v97.js. Moved 24 familiar level-1 entries to the optional foundation group without deleting any IDs or study records. Added 24 workplace expressions and phrasal verbs with 20 existing entries re-reviewed, 34 net additional meaning/usage groups. Total 1156 entries: 1032 priority, 124 foundation, 2802 sense groups; no duplicate IDs or case-insensitive terms and no missing sense records in structural validation. Examples are original; editorial review, not independent dictionary verification or ETS frequency data. ETS scope: https://www.ets.org/toeic/about/listening-reading.html . Browser testing not yet performed. Existing quiz meanings, IDs, accounts and progress schema retained. No invented IPA.

## V10.15 — Contextual Paraphrases + Confusable Vocabulary
Reviewed all 228 active level-1 headwords; moved 30 familiar entries to optional foundation, retained 198 for useful workplace meanings/collocations. Added 30 headwords and revised 20 existing entries. 1186 unique entries (1032 priority, 154 foundation); 2855 meaning/usage groups. Added 40 original contextual paraphrase examples, visible in vocabulary cards and a dedicated four-choice Paraphrase · Part 7 quiz with Vietnamese explanations, using existing quiz storage. No universal synonym claims; selection based on ETS workplace-reading scope, not official frequency data. No deletion or change of existing quiz glosses/IDs, no invented IPA. Editorial review; Cambridge advice/advise grammar search consulted, not comprehensive independent verification. Structural checks completed; browser and live Pages verification pending.
Sources: https://www.ets.org/toeic/about/faq/product-specific-faq/toeic-listening-reading.html ; https://dictionary.cambridge.org/grammar/british-grammar/advice-or-advise .
