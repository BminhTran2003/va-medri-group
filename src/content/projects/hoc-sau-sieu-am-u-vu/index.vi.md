---
title: Ứng dụng học sâu trong phân loại và định hướng vùng tổn thương u vú trên siêu âm
summary: Phát triển mô hình học sâu hỗ trợ phân biệt tổn thương vú lành tính và ác tính trên hình ảnh siêu âm, đồng thời làm nổi bật các vùng hình ảnh có đóng góp vào kết quả dự đoán, hướng tới nâng cao khả năng diễn giải của mô hình.
# Hoàn thành (nhóm báo ngày 27/11/2026).
status: completed
area: ai-ung-thu-hoc
art: ultrasound
# Nhóm thực hiện theo danh sách tác giả bài báo trên Tạp chí Nghiên cứu Y học.
members:
  - tran-binh-minh
  - dang-quynh-anh
  - nguyen-van-an
mentors:
  - nguyen-thi-bich-van
  - nguyen-ngoc-minh-hai
featured: true
updated: 2026-11-28
---

**Lĩnh vực nghiên cứu:** Trí tuệ nhân tạo trong ung thư học · Phân tích hình ảnh siêu âm · Học sâu có khả năng diễn giải

## Tổng quan dự án

Dự án nghiên cứu cách kết hợp hai đầu ra của mô hình học sâu trên ảnh siêu âm vú: kết quả phân loại tổn thương lành tính hoặc ác tính và vùng ảnh góp phần vào dự đoán đó. Khi xem hai đầu ra cùng nhau, bác sĩ có thể đối chiếu dự đoán của mô hình với những đặc điểm quan sát được trên cùng một ảnh.

## Bối cảnh nghiên cứu

Siêu âm là một phương tiện thường dùng trong đánh giá ban đầu các tổn thương vú. Khi đọc ảnh, bác sĩ xem xét hình thái của tổn thương và mối tương quan với mô xung quanh. Việc diễn giải các đặc điểm này phụ thuộc một phần vào kinh nghiệm của người đọc.

Một nhãn phân loại đơn lẻ cung cấp ít thông tin về vị trí trên ảnh mà mô hình dựa vào để đưa ra dự đoán. Từ đó, nhóm đặt ra câu hỏi nghiên cứu: vùng ảnh góp phần vào kết quả phân loại có tương ứng với vùng tổn thương mà bác sĩ quan sát được hay không?

## Mục tiêu nghiên cứu

- Phát triển mô hình học sâu hỗ trợ phân biệt tổn thương vú lành tính và ác tính trên ảnh siêu âm.
- Làm nổi bật các vùng ảnh góp phần vào dự đoán của mô hình đối với từng trường hợp.
- Trình bày kết quả phân loại cùng thông tin vị trí để bác sĩ có thể xem xét sự phù hợp giữa dự đoán và hình ảnh tổn thương.

## Phương pháp nghiên cứu

Mô hình khai thác các đặc trưng hình ảnh học được từ dữ liệu siêu âm vú để phân loại tổn thương. Với mỗi dự đoán, mô hình đồng thời làm nổi bật vùng ảnh góp phần vào kết quả phân loại.

Hai đầu ra được xem xét ở cấp độ từng ảnh. Kết quả phân loại cho biết mô hình xếp tổn thương vào nhóm nào. Phần hiển thị trực quan cho phép người đọc nhận định vùng ảnh được làm nổi bật nằm trong tổn thương, ở rìa tổn thương hay ở mô xung quanh. Vùng này thể hiện cơ sở hình ảnh của dự đoán và cần được phân biệt với đường viền giải phẫu của khối u.

## Kết quả và thành tựu khoa học

Nhóm đã trình bày phương pháp phân loại và định hướng vùng tổn thương trong bài báo *A Deep Learning Model to Support Classification and Lesion-Region Guidance of Breast Tumors on Ultrasound*. Năm 2026, *Tạp chí Nghiên cứu Y học* của Trường Đại học Y Hà Nội đã chấp nhận đăng công trình này.

## Ý nghĩa khoa học và thực tiễn

Dự án kết nối học sâu với cách bác sĩ đọc ảnh siêu âm vú. Khả năng xem lại vùng ảnh gắn với mỗi dự đoán có giá trị trong phân tích sai số: ngay cả khi mô hình phân loại đúng, người nghiên cứu vẫn cần xem xét liệu kết quả có dựa trên đặc điểm của tổn thương hay trên một vùng khác của ảnh.

Cách tiếp cận này tạo cơ sở cho các nghiên cứu tiếp theo về mức độ phù hợp giữa vùng ảnh mô hình sử dụng và nhận định của bác sĩ. Giá trị hỗ trợ chẩn đoán trong thực hành cần được đánh giá bằng các nghiên cứu lâm sàng riêng.
