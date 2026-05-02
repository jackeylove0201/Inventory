Lời đầu tiên, tôi xin chân thành cảm ơn Quý công ty đã tạo điều kiện để tôi tham gia bài kiểm tra kỹ thuật này. Dưới đây là thông tin chi tiết về giải pháp, công nghệ và hướng dẫn cách vận hành hệ thống.

1. Nghiệp vụ hệ thống
Dự án tập trung giải quyết bài toán quản lý phiếu nhập kho với các tính năng cốt lõi:

Quản lý thông tin chung: Lưu trữ dữ liệu về đơn vị, bộ phận, ngày lập, số phiếu, định khoản nợ/có, người giao hàng và kho nhập.

Quản lý chi tiết vật tư: Cho phép nhập danh sách vật tư đi kèm từng phiếu, bao gồm mã số, đơn vị tính, số lượng (theo chứng từ và thực nhập), đơn giá và tự động tính thành tiền.

Toàn vẹn dữ liệu: Hệ thống đảm bảo tính nhất quán giữa thông tin phiếu tổng quát và danh sách chi tiết vật tư thông qua quan hệ dữ liệu trong PostgreSQL.

2. Công nghệ sử dụng
Dự án được xây dựng trên nền tảng kỹ thuật hiện đại, ưu tiên sự ổn định và dễ triển khai:

Backend: Node.js & TypeScript (Đảm bảo code chặt chẽ, dễ bảo trì).

Database: PostgreSQL 18 (thử nghiệm) (Hệ quản trị cơ sở dữ liệu quan hệ mạnh mẽ).

Docker & Docker Compose: Đóng gói toàn bộ môi trường để đảm bảo hệ thống chạy đồng nhất trên mọi máy tính.

3. Hướng dẫn chạy ứng dụng
Để thuận tiện cho quá trình chấm bài, dự án đã được đóng gói hoàn chỉnh bằng Docker. Bạn không cần cài đặt thêm Database hay thư viện thủ công.

Các bước thực hiện:

Đảm bảo máy tính đã cài đặt Docker Desktop.

Mở Terminal (hoặc CMD) tại thư mục gốc của dự án.

Chạy lệnh duy nhất sau:

Bash
docker-compose up --build
Sau khi hệ thống khởi động xong, truy cập ứng dụng tại địa chỉ:

URL: http://localhost:3000

4. Lưu ý quan trọng về bảo mật
Trong quá trình phát triển bài test này, các thông tin kết nối cơ sở dữ liệu (Database Credentials) như USER, PASSWORD, DATABASE_NAME đang được thiết lập trực tiếp trong file docker-compose.yml và mã nguồn để Quý công ty có thể chạy bài kiểm tra ngay lập tức mà không cần cấu hình thêm.

Cam kết thực tế:

Trong các dự án thực tế và môi trường Production, tôi hoàn toàn tuân thủ các nguyên tắc bảo mật:

Sử dụng biến môi trường thông qua file .env (được đưa vào .gitignore).

Sử dụng các công cụ quản lý mật mã như Docker Secrets hoặc HashiCorp Vault.

Mọi thông tin nhạy cảm trong bài test này chỉ phục vụ mục đích demo và vận hành cục bộ (Local Development).

Hy vọng giải pháp này đáp ứng được các yêu cầu mà Quý công ty đề ra. Tôi rất mong nhận được phản hồi và có cơ hội trao đổi trực tiếp hơn về dự án.

Trân trọng,
[Tên của bạn]