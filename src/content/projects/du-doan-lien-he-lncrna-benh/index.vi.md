---
title: Dự đoán mối liên hệ giữa RNA không mã hóa dài và bệnh lý bằng học sâu trên đồ thị
summary: Phát triển các phương pháp học biểu diễn đồ thị và tích hợp dữ liệu đa nguồn nhằm dự đoán những mối liên hệ tiềm năng giữa RNA không mã hóa dài (lncRNA) và bệnh lý, góp phần mở rộng hiểu biết về cơ chế phân tử của bệnh.
status: active
area: ai-lncrna-benh
art: network
leads:
  - tran-binh-minh
mentors:
  - tran-dang-hung
updated: 2026-11-28
---

**Lĩnh vực nghiên cứu:** Sinh học tính toán · Tin sinh học · Học sâu trên đồ thị · Trí tuệ nhân tạo y sinh

## Tổng quan dự án

Nghiên cứu phát triển các phương pháp học sâu trên đồ thị và tích hợp dữ liệu sinh học đa nguồn nhằm dự đoán những mối liên hệ tiềm năng giữa RNA không mã hóa dài (long non-coding RNA – lncRNA) và bệnh lý, góp phần mở rộng hiểu biết về cơ chế phân tử của bệnh và tạo nền tảng cho các nghiên cứu về dấu ấn sinh học và đích điều trị tiềm năng.

## Bối cảnh nghiên cứu

RNA không mã hóa dài đóng vai trò quan trọng trong nhiều quá trình sinh học, đặc biệt là điều hòa biểu hiện gen và hoạt động tế bào. Những bất thường trong biểu hiện và chức năng của lncRNA có liên quan đến sự hình thành và tiến triển của nhiều bệnh lý ở người.

Tuy nhiên, việc xác định các mối liên hệ giữa lncRNA và bệnh bằng phương pháp thực nghiệm thường đòi hỏi nhiều thời gian và nguồn lực. Sự phát triển của trí tuệ nhân tạo, sinh học tính toán và các phương pháp học biểu diễn đồ thị mở ra những hướng tiếp cận mới trong khai thác dữ liệu sinh học phức tạp, giúp nhận diện và ưu tiên những mối liên hệ tiềm năng phục vụ các nghiên cứu thực nghiệm tiếp theo.

## Mục tiêu nghiên cứu

- Phát triển các kiến trúc học sâu trên đồ thị nhằm dự đoán mối liên hệ giữa lncRNA và bệnh lý.
- Tích hợp thông tin từ nhiều nguồn dữ liệu và mạng lưới sinh học khác nhau.
- Nâng cao chất lượng biểu diễn các thực thể sinh học và khai thác cấu trúc liên kết trong mạng lưới.
- Giải quyết những thách thức liên quan đến tính thưa, tính không đồng nhất và sự mất cân bằng của dữ liệu sinh học.
- Ưu tiên các mối liên hệ lncRNA – bệnh tiềm năng cho các nghiên cứu kiểm chứng tiếp theo.

## Phương pháp nghiên cứu

Nhóm nghiên cứu phát triển hai hướng tiếp cận chính dựa trên học biểu diễn đồ thị.

### Mạng nơ-ron đồ thị biến phân và tích hợp đa góc nhìn

Kiến trúc kết hợp mạng tích chập đồ thị (Graph Convolutional Network – GCN), bộ tự mã hóa đồ thị biến phân (Variational Graph Autoencoder – VGAE) và cơ chế chú ý nhằm tích hợp các mạng tương đồng sinh học của lncRNA, miRNA và bệnh lý, từ đó học biểu diễn các thực thể và dự đoán những mối liên hệ tiềm năng.

### Học biểu diễn đồ thị tương phản hai luồng

Hướng tiếp cận khai thác học tương phản (Contrastive Learning) kết hợp kiến trúc hai luồng nhằm nâng cao chất lượng biểu diễn đồ thị phục vụ bài toán dự đoán mối liên hệ giữa lncRNA và bệnh lý.

## Kết quả nghiên cứu

Các kết quả nghiên cứu đã được phát triển thành hai công trình khoa học tại các hội nghị trong nước và quốc tế.

- “A Variational Graph Neural Network with Multi-view Integration for Predicting LncRNA–Disease Associations”, công bố tại Hội nghị quốc tế ACIIDS 2026, thuộc bộ sách *Communications in Computer and Information Science* (CCIS), Springer Nature. [Bài báo trên Springer](https://doi.org/10.1007/978-981-92-0068-9_24)
- “Dual-Stream Contrastive Graph Representation Learning for lncRNA–Disease Association Prediction”, được chấp nhận tại Hội nghị khoa học quốc gia về Trí tuệ nhân tạo FJCAI 2026. [Chương trình khoa học FJCAI 2026](https://fjcai.vn/2026/programs/detailed-programs/index.html)

Trong nghiên cứu công bố tại ACIIDS 2026, mô hình đạt AUC 0,9584 và AUPR 0,9590 trên bộ dữ liệu chuẩn chính, cho thấy tiềm năng của phương pháp học sâu trên đồ thị trong dự đoán các mối liên hệ lncRNA – bệnh.

## Ý nghĩa khoa học và tiềm năng ứng dụng

Thông qua sự giao thoa giữa trí tuệ nhân tạo, khoa học dữ liệu và sinh học phân tử, dự án hướng tới phát triển các phương pháp tính toán có khả năng khai thác hiệu quả những mối liên hệ phức tạp trong các hệ thống sinh học.

Nghiên cứu góp phần xây dựng nền tảng phương pháp luận cho các nghiên cứu tiếp theo về sinh học tính toán, khám phá dấu ấn sinh học, nhận diện đích điều trị tiềm năng và y học chính xác.

Các mối liên hệ được dự đoán bằng mô hình tính toán đóng vai trò định hướng giả thuyết nghiên cứu và cần được kiểm chứng bằng các phương pháp thực nghiệm trước khi đưa ra kết luận về chức năng sinh học hoặc khả năng ứng dụng lâm sàng.
