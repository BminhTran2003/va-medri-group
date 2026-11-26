---
title: Học sâu trên đồ thị dự đoán mối liên hệ giữa lncRNA và bệnh
summary: Phát triển các mô hình mạng nơ-ron đồ thị để dự đoán mối liên hệ giữa RNA không mã hóa dài (lncRNA) và bệnh, giúp ưu tiên những cặp lncRNA–bệnh đáng kiểm chứng bằng thực nghiệm.
status: active
area: ai-ung-thu-hoc
art: network
leads:
  - tran-binh-minh
mentors:
  - tran-dang-hung
updated: 2026-11-27
---

## Vấn đề

RNA không mã hóa dài (lncRNA) tham gia điều hòa biểu hiện gene và có liên quan tới nhiều bệnh lý, trong đó có ung thư. Phần lớn mối liên hệ giữa lncRNA và bệnh vẫn chưa được kiểm chứng, trong khi thí nghiệm sinh học để xác nhận từng cặp tốn nhiều thời gian và chi phí. Các mô hình tính toán giúp xếp hạng những cặp lncRNA–bệnh có khả năng liên quan cao để ưu tiên kiểm chứng.

## Cách tiếp cận

Nhóm biểu diễn lncRNA và bệnh trên đồ thị, rồi phát triển hai hướng học biểu diễn để dự đoán các liên hệ còn thiếu: mạng nơ-ron đồ thị biến phân tích hợp nhiều góc nhìn dữ liệu, và học biểu diễn đồ thị tương phản hai luồng. Hướng nghiên cứu tiếp nối các công trình trước đó của PGS.TS. Trần Đăng Hưng về dự đoán liên hệ lncRNA–bệnh, trong đó có mô hình CFGANLDA kết hợp lọc cộng tác và mạng chú ý trên đồ thị (*Computers, Materials & Continua*, 2025).

## Kết quả

- Bài báo *A Variational Graph Neural Network with Multi-view Integration for Predicting LncRNA–Disease Associations* tại hội nghị quốc tế ACIIDS 2026, đăng trong bộ *Communications in Computer and Information Science* (CCIS 2964, Springer).
- Bài báo *Dual-Stream Contrastive Graph Representation Learning for lncRNA–Disease Association Prediction* trong kỷ yếu FISU Joint Conference on Artificial Intelligence (FJCAI 2026).
