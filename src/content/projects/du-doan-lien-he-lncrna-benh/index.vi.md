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
updated: 2026-11-27
---

## Bối cảnh

RNA không mã hóa dài (lncRNA) tham gia điều hòa biểu hiện gen và có liên quan đến nhiều bệnh, trong đó có ung thư. Phần lớn các mối liên hệ tiềm năng giữa lncRNA và bệnh chưa được kiểm chứng. Do việc xác nhận từng cặp bằng thực nghiệm đòi hỏi nhiều thời gian và kinh phí, nhóm sử dụng mô hình tính toán để xác định các cặp có mức ưu tiên cao.

## Phương pháp

Nhóm biểu diễn lncRNA và bệnh dưới dạng các nút trên đồ thị. Để dự đoán các liên hệ chưa được ghi nhận, nhóm phát triển hai phương pháp. Phương pháp thứ nhất sử dụng mạng nơ-ron đồ thị biến phân để tích hợp nhiều góc nhìn của dữ liệu. Phương pháp thứ hai xây dựng biểu diễn đồ thị bằng kỹ thuật học tương phản hai luồng.

Nghiên cứu kế thừa các công trình của PGS.TS. Trần Đăng Hưng về dự đoán mối liên hệ giữa lncRNA và bệnh, trong đó có mô hình CFGANLDA kết hợp lọc cộng tác với mạng chú ý trên đồ thị (*Computers, Materials & Continua*, 2025).

## Kết quả

- Bài báo *A Variational Graph Neural Network with Multi-view Integration for Predicting LncRNA–Disease Associations* tại hội nghị ACIIDS 2026 được đăng trong bộ sách *Communications in Computer and Information Science* (tập 2964, Springer).
- Bài báo *Dual-Stream Contrastive Graph Representation Learning for lncRNA–Disease Association Prediction* được đăng trong kỷ yếu FISU Joint Conference on Artificial Intelligence (FJCAI 2026).
