---
title: AI đa phương thức phân loại trạng thái thụ thể ung thư vú
summary: Mô hình học sâu kết hợp dữ liệu lâm sàng, ảnh mô bệnh học và biểu hiện gene để phân loại trạng thái thụ thể ER, PR và HER2 trong ung thư vú.
status: active
area: ai-ung-thu-hoc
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
updated: 2026-11-26
---

## Vấn đề

Trạng thái các thụ thể ER, PR và HER2 là những dấu ấn sinh học then chốt để đánh giá đặc điểm khối u và định hướng phác đồ điều trị ung thư vú.

## Cách tiếp cận

Nhóm xây dựng mô hình học sâu đa phương thức, kết hợp đồng bộ dữ liệu lâm sàng, hình ảnh mô bệnh học và thông tin biểu hiện gene để phân loại các trạng thái thụ thể.

![Sơ đồ kiến trúc mạng đa phương thức đa nhiệm dự đoán trạng thái thụ thể ER, PR và HER2 từ biểu hiện gene, dữ liệu lâm sàng và ảnh mô bệnh học toàn tiêu bản](./kien-truc-mo-hinh.webp)

*Hình 1. Kiến trúc mạng đa phương thức đa nhiệm. (a) Ba nhánh đầu vào là biểu hiện gene, dữ liệu lâm sàng và ảnh mô bệnh học toàn tiêu bản (WSI), được mã hoá thành token và hợp nhất bằng cơ chế self-attention để dự đoán đồng thời ER, PR và HER2. (b) Nhánh WSI: phân đoạn mô và chia ô, bộ mã hoá UNI2-h được giữ cố định, Transformer cho các token ô và gộp bằng gated attention.*

## Kết quả

- Bài báo *A Multimodal Deep Learning Framework for Breast Cancer Receptor Status Prediction* trong kỷ yếu Hội nghị quốc tế IUKM 2026, thuộc bộ *Lecture Notes in Artificial Intelligence* (Springer).
- Giải Ba tại Hội nghị Khoa học và Công nghệ tuổi trẻ Trường Đại học Y Hà Nội và Giải Nhì tại Diễn đàn Trí thức trẻ Việt Nam tại Australia năm 2026.
- Giải Khuyến khích tại Hội nghị Khoa học và Công nghệ tuổi trẻ ngành Y tế lần thứ XXIII năm 2026.
- Bản thảo đánh giá mô hình trên nhiều nhóm dữ liệu độc lập, công bố trước trên bioRxiv và đang phản biện tại *Scientific Reports*.
