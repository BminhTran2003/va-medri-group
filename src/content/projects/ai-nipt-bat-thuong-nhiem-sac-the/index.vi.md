---
title: AI ước tính xác suất cá thể hóa bất thường nhiễm sắc thể từ NIPT nguy cơ cao
summary: Phát triển và hiệu chuẩn mô hình AI ước tính xác suất chọc ối xác nhận đúng trisomy 21, 18 hoặc 13 cho từng thai phụ có kết quả NIPT nguy cơ cao, kèm nguyên mẫu ứng dụng web phục vụ nghiên cứu.
status: active
area: ai-sang-loc-truoc-sinh
art: chromosome
leads:
  - nguyen-van-an
  - tran-binh-minh
members:
  - dang-quynh-anh
  - nguyen-the-duyet
  - nguyen-xuan-truong
mentors:
  - nguyen-thi-bich-van
  - nguyen-ngoc-minh-hai
startDate: 2026-11-01
endDate: 2027-11-01
featured: true
updated: 2026-11-26
---

Tên đề tài: *Phát triển và hiệu chuẩn mô hình trí tuệ nhân tạo (AI) ước tính xác suất cá thể hóa các bất thường thường gặp từ kết quả NIPT nguy cơ cao: Nghiên cứu đoàn hệ hồi cứu*. Đề tài nghiên cứu khoa học sinh viên cấp cơ sở của Trường Đại học Y Hà Nội, thực hiện trong 12 tháng (11/2026–11/2027) tại Trung tâm Sàng lọc, Chẩn đoán trước sinh và Sơ sinh, Bệnh viện Phụ sản Trung ương.

## Vấn đề

Xét nghiệm sàng lọc trước sinh không xâm lấn (NIPT) phát hiện khoảng 99% trường hợp trisomy 21, nhưng vẫn chỉ là xét nghiệm sàng lọc: kết quả nguy cơ cao cần được xác nhận bằng chọc ối, thủ thuật có nguy cơ sảy thai khoảng 0,3%.

Hiện phiếu kết quả chỉ ghi nhãn “nguy cơ cao”, trong khi điều thai phụ cần biết là xác suất thai thực sự mắc trisomy. Xác suất này thay đổi theo loại trisomy, Z-score, tỷ lệ ADN thai tự do (FF) và nguy cơ nền của từng người. Các thông số hiệu năng in trên phiếu chủ yếu lấy từ y văn nước ngoài, và trong các tài liệu nhóm đã rà soát, chưa có nghiên cứu trong nước xây dựng và đánh giá hiệu chuẩn một mô hình xác suất cá thể hóa cho thai phụ Việt Nam.

## Mục tiêu

1. Nhận xét kết quả chọc ối ở các trường hợp NIPT nguy cơ cao với các bất thường thường gặp (T21, T18, T13).
2. Xây dựng và hiệu chuẩn mô hình AI tính xác suất cá thể hóa các bất thường này cho từng trường hợp NIPT nguy cơ cao.

## Dữ liệu và phương pháp

- **Thiết kế**: nghiên cứu đoàn hệ hồi cứu trên hồ sơ chẩn đoán trước sinh giai đoạn 2021–2025, thiết kế và báo cáo theo hướng dẫn TRIPOD+AI, tự đánh giá bằng PROBAST+AI.
- **Đối tượng**: thai phụ mang đơn thai có kết quả NIPT nguy cơ cao, có Z-score và FF định lượng, và có karyotype dịch ối. Cỡ mẫu tối thiểu 500 ca, tính theo phương pháp của Riley.
- **Biến dự báo**: tín hiệu NIPT (loại trisomy, Z-score, FF), đặc điểm thai kỳ (tuổi mẹ, BMI, tuổi thai khi lấy máu, phương pháp thụ thai) và siêu âm trước thủ thuật (độ mờ da gáy, dấu hiệu mềm, bất thường cấu trúc).
- **Mô hình**: so sánh bốn tầng trên cùng quy trình nội kiểm, từ phân dải Z-score theo y văn, hồi quy logistic tối giản và hồi quy logistic có phạt với spline Z-score, đến các thuật toán học máy (gradient boosting, rừng ngẫu nhiên).
- **Đánh giá**: nội kiểm bằng bootstrap ít nhất 500 lần, lặp lại toàn bộ quy trình. Tiêu chí chọn mô hình ưu tiên **hiệu chuẩn**, tức xác suất mô hình dự báo phải sát với tỷ lệ xác nhận thực tế (đồ thị hiệu chuẩn, hệ số chặn, độ dốc, ICI), sau đó mới xét điểm Brier và AUC.

## Sản phẩm dự kiến

- Một nguyên mẫu ứng dụng web (R Shiny): nhập loại trisomy, Z-score, FF và thông tin thai kỳ, trả về xác suất karyotype dịch ối xác nhận đúng trisomy mà NIPT báo nguy cơ cao, kèm khoảng dao động và giới hạn sử dụng. Công cụ không trả kết quả khi thiếu thông số bắt buộc hoặc nằm ngoài phạm vi đã đánh giá.
- Một bài báo trên tạp chí được Hội đồng Giáo sư Nhà nước tính điểm và một báo cáo tại hội nghị khoa học.
- Bộ công cụ trích xuất dữ liệu, từ điển dữ liệu và mã phân tích R có thể tái lập.

## Phạm vi sử dụng và đạo đức

Nghiên cứu chỉ dùng hồ sơ và kết quả xét nghiệm sẵn có, không tiếp xúc thai phụ và không can thiệp vào chẩn đoán hay quyết định thai kỳ. Đề tài chỉ triển khai sau khi được Hội đồng Đạo đức trong nghiên cứu y sinh học Trường Đại học Y Hà Nội chấp thuận và bệnh viện cho phép tiếp cận hồ sơ. Dữ liệu được mã hóa, loại bỏ thông tin định danh trước khi phân tích, và kết quả chỉ công bố ở dạng tổng hợp.

Mô hình và ứng dụng web chỉ phục vụ nghiên cứu, chưa dùng trong tư vấn lâm sàng chính thức, không thay thế chẩn đoán xâm lấn và không dùng để quyết định chọc ối. Công cụ chưa được đánh giá cho đa thai và thể khảm. Ngoại kiểm đa trung tâm là bước tiếp theo trước khi xem xét ứng dụng lâm sàng.
