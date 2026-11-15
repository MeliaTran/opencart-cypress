# OpenCart E-Commerce Automation Testing (CMU-SE 303)

## 📌 Giới thiệu
Dự án kiểm thử tự động (Automation Testing) cho hệ thống OpenCart Demo Store, sử dụng framework **Cypress** kết hợp mô hình **Page Object Model (POM)**.

## 👥 Thành viên nhóm
*   Trần Thị Bảo Ngọc (Test Lead & Scrum Master | Automation Engineer)
*   Nguyễn Như Minh Đức (Non-functional Test Engineer)
*   Phạm Thị Luyến (Test Analyst)
*   Huỳnh Thị Hải (Test Analyst)
*   Trần Thị Khánh Ly (Automation Engineer)

## 🛠 Công nghệ sử dụng
*   **Ngôn ngữ:** JavaScript (Node.js)
*   **Framework:** Cypress
*   **Report:** Mochawesome
*   **Quản lý mã nguồn:** Git & GitHub
*   **Môi trường test:** XAMPP (Local - OpenCart 4.1.0.4) & Trình duyệt Web

## 📂 Cấu trúc thư mục
*   `cypress/e2e/ngoc/`: Chứa các script test AT-01 đến AT-06 (Đăng nhập, Đăng ký, Tìm kiếm).
*   `cypress/e2e/ly/`: Chứa các script test AT-07 đến AT-12 (Sắp xếp, Giỏ hàng, Checkout).
*   `cypress/pages/`: Chứa các Page Objects (LoginPage, CartPage...) theo mô hình POM.
*   `cypress/fixtures/`: Chứa dữ liệu test (users.json, search.json...).
*   `cypress/support/`: Các cấu hình dùng chung của Cypress.
*   `cypress/final-report/`: Chứa file báo cáo HTML Mochawesome sau khi chạy test.
*   `docs/`: Chứa 4 thư mục con (Test Plan, Test Cases, Execution Results, Presentation).
*   `bug-reports/`: Chứa bằng chứng lỗi (evidence) và file xuất báo cáo (exports).
## 🚀 Hướng dẫn chạy dự án
1. Cài đặt thư viện: `npm install`
2. Chạy test: `npx cypress open`
