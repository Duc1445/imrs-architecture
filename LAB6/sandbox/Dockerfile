# Dockerfile: Hộp Cát Cách Ly Thực Thi Mã Phân Tích Dữ Liệu Lâm Sàng (Lab 6)
# Mục tiêu: Ngăn chặn triệt để Remote Code Execution, Privilege Escalation, và Data Exfiltration
FROM python:3.11-alpine

# Tạo thư mục làm việc chỉ định
WORKDIR /app

# Thiết lập biến môi trường bảo mật: không tạo bytecode tốn đĩa, không đệm xuất log
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# Tước bỏ quyền root: Chuyển sang tài khoản không đặc quyền "nobody" (UID 65534)
USER nobody:nobody

# Điểm khởi chạy mặc định: Chỉ cho phép thực thi thông dịch viên Python
ENTRYPOINT ["python"]
