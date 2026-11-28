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

**Lĩnh vực nghiên cứu:** Sinh học tính toán và tin sinh học · Học biểu diễn đồ thị · Sinh học RNA

## Tổng quan dự án

Trong số những RNA không mã hóa dài (lncRNA) chưa được khảo sát đối với một bệnh cụ thể, nên ưu tiên nghiên cứu những phân tử nào? Dự án tiếp cận câu hỏi này bằng học sâu trên đồ thị. Từ các mối liên hệ sinh học đã biết, nhóm xây dựng mô hình tính điểm cho từng cặp lncRNA–bệnh và xếp hạng các cặp có triển vọng để kiểm chứng bằng thực nghiệm.

## Bối cảnh nghiên cứu

lncRNA tham gia điều hòa biểu hiện gen, và những thay đổi trong hoạt động của chúng có liên quan đến nhiều bệnh lý, trong đó có ung thư. Dữ liệu hiện có mới bao phủ một phần các cặp lncRNA–bệnh. Một cặp chưa xuất hiện trong cơ sở dữ liệu có thể đơn giản là chưa được nghiên cứu. Vì vậy, việc lựa chọn cặp nào để khảo sát là một quyết định quan trọng khi thời gian và nguồn lực thực nghiệm có hạn.

Đồ thị cho phép xem xét mỗi cặp trong mạng lưới quan hệ rộng hơn. Chẳng hạn, hai lncRNA có thể liên quan đến những microRNA (miRNA) giống nhau hoặc đến các bệnh có đặc điểm tương đồng. Những quan hệ gián tiếp như vậy cung cấp thêm thông tin để đánh giá một cặp chưa có liên kết được ghi nhận. Dự án kế thừa hướng nghiên cứu của PGS.TS. Trần Đăng Hưng về kết hợp lọc cộng tác và mạng chú ý trên đồ thị trong mô hình CFGANLDA. [Công trình nền tảng về CFGANLDA](https://doi.org/10.32604/cmc.2025.063228)

## Mục tiêu nghiên cứu

- Tích hợp thông tin về lncRNA, miRNA và bệnh lý để biểu diễn các mối liên hệ phân tử và đặc điểm tương đồng trên đồ thị.
- Nghiên cứu hai cách học biểu diễn cho bài toán dự đoán liên kết: tích hợp đa góc nhìn bằng mô hình đồ thị biến phân và học tương phản hai luồng.
- Đánh giá khả năng xếp hạng các cặp lncRNA–bệnh trên dữ liệu đối chuẩn, làm cơ sở lựa chọn ứng viên cho các nghiên cứu tiếp theo.

## Phương pháp nghiên cứu

**Tích hợp đa góc nhìn.** Trong công trình tại ACIIDS, nhóm kết hợp các mạng tương đồng của lncRNA, miRNA và bệnh với những liên hệ đã biết để xây dựng một đồ thị gồm nhiều loại nút và liên kết. Mạng tích chập đồ thị sử dụng cơ chế chú ý để kết hợp thông tin từ các góc nhìn. Bộ tự mã hóa đồ thị biến phân học biểu diễn của từng nút, sau đó mạng dự đoán sử dụng các biểu diễn này để tính điểm cho từng cặp lncRNA–bệnh.

**Học tương phản hai luồng.** Trong công trình tại FJCAI, nhóm nghiên cứu cách học biểu diễn đồ thị bằng cách đối chiếu thông tin từ hai luồng. Các biểu diễn thu được phục vụ cùng bài toán xếp hạng: với một bệnh đang xét, những lncRNA nào có mối liên hệ tiềm năng đáng được khảo sát trước?

## Kết quả và thành tựu khoa học

- **ACIIDS 2026.** Bài báo *A Variational Graph Neural Network with Multi-view Integration for Predicting LncRNA–Disease Associations* được công bố trong bộ sách *Communications in Computer and Information Science* của Springer, tập 2964, trang 355–369. Trên bộ dữ liệu đối chuẩn chính, nhóm ghi nhận diện tích dưới đường cong ROC (AUC) là 0,9584 và diện tích dưới đường cong độ chính xác–độ bao phủ (AUPR) là 0,9590. Đây là kết quả đánh giá khả năng dự đoán liên kết trên bộ dữ liệu của nghiên cứu. [Bài báo trên Springer](https://doi.org/10.1007/978-981-92-0068-9_24)
- **FJCAI 2026.** Bài báo *Dual-Stream Contrastive Graph Representation Learning for lncRNA–Disease Association Prediction* trình bày hướng học tương phản hai luồng và được đăng trong kỷ yếu *FISU Joint Conference on Artificial Intelligence*, trang 151–158. [Chương trình khoa học FJCAI 2026](https://fjcai.vn/2026/programs/detailed-programs/index.html)

## Ý nghĩa khoa học và thực tiễn

Giá trị của việc xếp hạng nằm ở khả năng thu hẹp phạm vi tìm kiếm. Với một bệnh cụ thể, nhà nghiên cứu có thể chọn một số lncRNA có thứ hạng cao, đối chiếu với y văn và xác định những giả thuyết đáng dành nguồn lực kiểm chứng.

Điểm dự đoán phản ánh các mẫu liên hệ mà mô hình học được từ dữ liệu hiện có. Để kết luận một lncRNA tham gia vào cơ chế bệnh sinh, cần có bằng chứng sinh học độc lập về vai trò của phân tử đó. Việc phân biệt hai mức bằng chứng này đặc biệt quan trọng khi diễn giải kết quả cho nghiên cứu cơ chế bệnh và y học chính xác.
