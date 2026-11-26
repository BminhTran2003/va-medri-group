---
title: Ước tính xác suất bất thường nhiễm sắc thể sau kết quả NIPT nguy cơ cao bằng trí tuệ nhân tạo
summary: Nhóm phát triển và hiệu chuẩn mô hình ước tính xác suất xét nghiệm dịch ối xác nhận thể ba nhiễm 21, 18 hoặc 13 ở từng thai kỳ có kết quả NIPT nguy cơ cao. Sản phẩm dự kiến gồm một ứng dụng web phục vụ nghiên cứu.
status: recruiting
area: ai-sang-loc-truoc-sinh
cover: ./fig1-overview.png
coverAlt: Sơ đồ nghiên cứu NIPT gồm quy trình xác nhận thể ba nhiễm, phát triển và thẩm định mô hình, nguyên mẫu dự báo cho từng thai kỳ và phạm vi sử dụng.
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

**Hình 1.** Thiết kế nghiên cứu ước tính xác suất xác nhận thể ba nhiễm sau kết quả NIPT nguy cơ cao. Các đường cong và ước tính cho từng thai kỳ trong hình chỉ mang tính minh họa.

Đề tài *Phát triển và hiệu chuẩn mô hình trí tuệ nhân tạo (AI) ước tính xác suất cá thể hóa các bất thường thường gặp từ kết quả NIPT nguy cơ cao: Nghiên cứu đoàn hệ hồi cứu* là đề tài nghiên cứu khoa học sinh viên cấp cơ sở của Trường Đại học Y Hà Nội. Thời gian thực hiện dự kiến là 12 tháng, từ tháng 11/2026 đến tháng 11/2027, tại Trung tâm Sàng lọc, Chẩn đoán trước sinh và Sơ sinh, Bệnh viện Phụ sản Trung ương.

## Bối cảnh

Xét nghiệm sàng lọc trước sinh không xâm lấn (NIPT) phát hiện khoảng 99% trường hợp thể ba nhiễm 21. Ở những thai kỳ có kết quả nguy cơ cao, xét nghiệm nhiễm sắc thể từ mẫu dịch ối giúp xác nhận bất thường. Nguy cơ sảy thai liên quan đến thủ thuật chọc ối ước tính khoảng 0,3%.

Trong số các trường hợp có kết quả NIPT “nguy cơ cao”, xác suất xét nghiệm dịch ối xác nhận bất thường vẫn khác nhau giữa các thai kỳ. Xác suất này phụ thuộc vào loại thể ba nhiễm, điểm Z (Z-score), tỷ lệ ADN tự do có nguồn gốc thai (fetal fraction, FF) và nguy cơ nền của từng thai kỳ. Các thông số về hiệu năng xét nghiệm trên phiếu kết quả chủ yếu dựa trên y văn quốc tế. Trong phạm vi tài liệu đã rà soát, nhóm chưa ghi nhận nghiên cứu trong nước nào xây dựng và đánh giá độ hiệu chuẩn của mô hình ước tính xác suất này ở thai phụ Việt Nam.

## Mục tiêu

1. Mô tả kết quả xét nghiệm nhiễm sắc thể từ dịch ối ở những thai kỳ có kết quả NIPT nguy cơ cao đối với thể ba nhiễm 21, 18 hoặc 13.
2. Xây dựng và hiệu chuẩn mô hình AI để ước tính xác suất xét nghiệm dịch ối xác nhận thể ba nhiễm tương ứng ở từng thai kỳ.

## Dữ liệu và phương pháp

- **Thiết kế nghiên cứu.** Nhóm sử dụng hồ sơ chẩn đoán trước sinh giai đoạn 2021–2025 để thực hiện nghiên cứu đoàn hệ hồi cứu. Nhóm áp dụng hướng dẫn TRIPOD+AI khi thiết kế và báo cáo nghiên cứu, đồng thời sử dụng PROBAST+AI để tự đánh giá nguy cơ sai lệch.
- **Đối tượng nghiên cứu.** Nhóm chọn hồ sơ của các thai phụ mang đơn thai có kết quả NIPT nguy cơ cao, có số liệu định lượng về điểm Z và FF, đồng thời có kết quả nhiễm sắc thể đồ từ dịch ối. Cỡ mẫu mục tiêu là ít nhất 500 trường hợp, xác định theo phương pháp Riley.
- **Biến dự báo.** Các biến gồm loại thể ba nhiễm, điểm Z và FF từ NIPT, cùng với tuổi mẹ, chỉ số khối cơ thể, tuổi thai khi lấy máu và phương pháp thụ thai. Các đặc điểm siêu âm trước thủ thuật gồm độ mờ da gáy, dấu hiệu mềm và bất thường cấu trúc.
- **Mô hình.** Nhóm so sánh bốn cách tiếp cận theo cùng một quy trình thẩm định nội bộ. Các cách tiếp cận gồm phân nhóm theo khoảng điểm Z trong y văn, hồi quy logistic tối giản, hồi quy logistic có phạt sử dụng hàm spline cho điểm Z và các thuật toán học máy (gradient boosting, rừng ngẫu nhiên).
- **Đánh giá.** Nhóm lặp lại toàn bộ quy trình phân tích trên ít nhất 500 mẫu bootstrap. Tiêu chí lựa chọn chính là độ hiệu chuẩn, tức mức độ phù hợp giữa xác suất dự báo và tỷ lệ xác nhận quan sát được. Nhóm đánh giá tiêu chí này qua đồ thị hiệu chuẩn, hệ số chặn, độ dốc và chỉ số hiệu chuẩn tích hợp (ICI), sau đó xem xét điểm Brier và diện tích dưới đường cong ROC (AUC).

## Sản phẩm dự kiến

- Một nguyên mẫu ứng dụng web trên nền tảng R Shiny. Từ loại thể ba nhiễm, điểm Z, FF và đặc điểm thai kỳ, ứng dụng sẽ ước tính xác suất xét nghiệm dịch ối xác nhận bất thường tương ứng, kèm khoảng bất định và giới hạn sử dụng. Ứng dụng chỉ trả kết quả khi có đủ dữ liệu bắt buộc và các giá trị nằm trong phạm vi đã đánh giá.
- Một bài báo trên tạp chí thuộc danh mục tính điểm của Hội đồng Giáo sư nhà nước và một báo cáo tại hội nghị khoa học.
- Bộ công cụ trích xuất dữ liệu, từ điển dữ liệu và mã nguồn R để tái lập quy trình phân tích.

## Đạo đức nghiên cứu và phạm vi sử dụng

Nghiên cứu sử dụng hồ sơ và kết quả xét nghiệm sẵn có. Nhóm không tiếp xúc với thai phụ và không can thiệp vào quá trình chẩn đoán hoặc các quyết định liên quan đến thai kỳ. Nghiên cứu chỉ được triển khai sau khi Hội đồng Đạo đức trong nghiên cứu y sinh học Trường Đại học Y Hà Nội chấp thuận và bệnh viện cho phép tiếp cận hồ sơ. Nhóm mã hóa dữ liệu, loại bỏ thông tin định danh trước khi phân tích và chỉ công bố kết quả tổng hợp.

Mô hình và ứng dụng web chỉ phục vụ nghiên cứu. Công cụ chưa được sử dụng trong tư vấn lâm sàng, không thay thế xét nghiệm chẩn đoán xâm lấn và không được dùng làm căn cứ quyết định chọc ối. Phạm vi đánh giá chưa bao gồm đa thai và thể khảm. Mô hình cần được thẩm định ngoài tại nhiều trung tâm trước khi xem xét ứng dụng lâm sàng.
