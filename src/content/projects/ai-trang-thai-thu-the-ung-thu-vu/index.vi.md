---
title: Phân loại trạng thái thụ thể ER, PR và HER2 trong ung thư vú bằng học sâu đa phương thức
summary: Nghiên cứu tích hợp dữ liệu hình ảnh mô bệnh học, biểu hiện gen và thông tin lâm sàng thông qua các phương pháp học sâu đa phương thức nhằm dự đoán trạng thái thụ thể ER, PR và HER2, hướng tới phát triển các phương pháp tính toán phục vụ y học chính xác trong ung thư học.
# Hoàn thành (nhóm báo ngày 27/11/2026).
status: completed
area: ai-ung-thu-hoc
cover: ./kien-truc-mo-hinh.webp
coverAlt: Kiến trúc mạng học sâu đa nhiệm kết hợp dữ liệu biểu hiện gen, dữ liệu lâm sàng và ảnh mô bệnh học toàn tiêu bản để dự đoán trạng thái ER, PR và HER2
art: cells
members:
  - tran-binh-minh
  - nguyen-van-an
  - dang-quynh-anh
  - nguyen-quang-anh
  - nguyen-ngoc-minh-hai
mentors:
  - nguyen-thi-bich-van
  - tran-dang-hung
featured: true
updated: 2026-11-28
---

**Lĩnh vực nghiên cứu:** Trí tuệ nhân tạo trong ung thư học · Học sâu đa phương thức · Y học chính xác

## Tổng quan dự án

Nghiên cứu phát triển mô hình học sâu đa phương thức tích hợp dữ liệu hình ảnh mô bệnh học, biểu hiện gen và thông tin lâm sàng nhằm dự đoán trạng thái thụ thể ER, PR và HER2 ở bệnh nhân ung thư vú, hướng tới khai thác tiềm năng của trí tuệ nhân tạo trong phân tích đặc điểm sinh học khối u và phát triển y học chính xác.

## Bối cảnh nghiên cứu

Ung thư vú là bệnh lý ác tính có tính không đồng nhất cao về đặc điểm phân tử, hình thái mô học và biểu hiện lâm sàng. Việc xác định trạng thái thụ thể estrogen (ER), thụ thể progesterone (PR) và thụ thể yếu tố tăng trưởng biểu bì người 2 (HER2) đóng vai trò quan trọng trong phân nhóm sinh học khối u, đánh giá đặc điểm bệnh lý và định hướng lựa chọn phương pháp điều trị.

Sự phát triển của trí tuệ nhân tạo và khoa học dữ liệu y sinh mở ra cơ hội khai thác đồng thời nhiều nguồn thông tin về khối u. Thay vì nghiên cứu từng phương thức dữ liệu một cách độc lập, việc tích hợp thông tin ở cấp độ phân tử, mô học và lâm sàng có thể giúp khám phá những mối liên hệ phức tạp giữa các đặc điểm sinh học của ung thư vú.

## Mục tiêu nghiên cứu

- Phát triển kiến trúc học sâu đa phương thức nhằm tích hợp các nguồn dữ liệu y sinh khác nhau.
- Dự đoán đồng thời trạng thái thụ thể ER, PR và HER2 ở bệnh nhân ung thư vú.
- Đánh giá giá trị đóng góp của từng phương thức dữ liệu và giá trị gia tăng của mô hình đa phương thức so với các mô hình đối chứng.
- Đánh giá khả năng khái quát hóa của mô hình trên các đoàn hệ bệnh nhân độc lập.

## Phương pháp nghiên cứu

Nhóm nghiên cứu phát triển kiến trúc học sâu đa nhiệm và đa phương thức, tích hợp ba nguồn dữ liệu chính:

- **Hình ảnh mô bệnh học:** Khai thác đặc điểm hình thái và cấu trúc mô khối u từ hình ảnh mô bệnh học toàn tiêu bản (Whole Slide Images – WSI).
- **Dữ liệu biểu hiện gen:** Khai thác thông tin phân tử liên quan đến đặc điểm sinh học của ung thư vú.
- **Dữ liệu lâm sàng:** Bổ sung thông tin về đặc điểm bệnh nhân và bệnh lý.

Các đặc trưng từ từng phương thức được học và tích hợp trong một kiến trúc thống nhất để dự đoán trạng thái của ba thụ thể ER, PR và HER2.

Nghiên cứu chú trọng đánh giá khả năng phân biệt, độ hiệu chuẩn xác suất, khả năng khái quát hóa và giá trị gia tăng của mô hình đa phương thức so với các phương pháp đối chứng, hướng tới bảo đảm tính minh bạch, độ tin cậy và khả năng tái lập của kết quả nghiên cứu.

## Kết quả và thành tựu khoa học

Công trình nghiên cứu “A Multimodal Deep Learning Framework for Breast Cancer Receptor Status Prediction” được công bố trong kỷ yếu Hội nghị khoa học quốc tế IUKM 2026, thuộc bộ sách Lecture Notes in Artificial Intelligence (LNAI) của Springer.

Nghiên cứu đã đạt các giải thưởng khoa học tiêu biểu trong năm 2026:

- Giải Ba tại Hội nghị Khoa học và Công nghệ tuổi trẻ Trường Đại học Y Hà Nội.
- Giải Nhì tại Diễn đàn Trí thức trẻ Việt Nam tại Australia.
- Giải Khuyến khích tại Hội nghị Khoa học và Công nghệ tuổi trẻ ngành Y tế lần thứ XXIII.

Trên cơ sở kết quả nghiên cứu ban đầu, nhóm tiếp tục mở rộng đánh giá mô hình trên các đoàn hệ bệnh nhân độc lập. Công trình mở rộng đã được công bố dưới dạng bản thảo nghiên cứu (preprint) trên bioRxiv và đang trong quá trình chỉnh sửa theo phản biện tại tạp chí Scientific Reports thuộc Nature Portfolio.

## Ý nghĩa khoa học và thực tiễn

Thông qua sự kết hợp giữa trí tuệ nhân tạo, sinh học tính toán, giải phẫu bệnh và ung thư học, nghiên cứu hướng tới làm sáng tỏ giá trị của việc tích hợp dữ liệu đa phương thức trong phân tích đặc điểm sinh học khối u.

Dự án góp phần xây dựng nền tảng phương pháp luận cho các nghiên cứu tiếp theo về ung thư học tính toán và y học chính xác, đồng thời cung cấp bằng chứng về tiềm năng cũng như giới hạn của trí tuệ nhân tạo trong nghiên cứu ung thư vú.

Các mô hình được phát triển nhằm phục vụ mục đích nghiên cứu khoa học, chưa được xác lập để thay thế các phương pháp xét nghiệm thụ thể tiêu chuẩn trong thực hành lâm sàng.
