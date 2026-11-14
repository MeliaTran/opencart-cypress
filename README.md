# OpenCart E-Commerce Automation Testing (CMU-SE 303)

## 📌 Giới thiệu
Dự án kiểm thử tự động (Automation Testing) cho hệ thống OpenCart Demo Store, sử dụng framework **Cypress** kết hợp mô hình **Page Object Model (POM)**.

## 👥 Thành viên nhóm
*   Nguyễn Như Minh Đức (Test Lead)
*   Phạm Thị Luyến (Test Analyst)
*   Huỳnh Thị Hải (Test Analyst)
*   Trần Thị Bảo Ngọc (Automation Engineer)
*   Trần Thị Khánh Ly (Automation Engineer)

## 🛠 Công nghệ sử dụng
*   **Ngôn ngữ:** JavaScript (Node.js)
*   **Framework:** Cypress
*   **Report:** Mochawesome
*   **Quản lý mã nguồn:** Git & GitHub

## 📂 Cấu trúc thư mục
*   `cypress/e2e/`: Chứa các file script test (AT-01 đến AT-12).
*   `cypress/pages/`: Chứa các Page Objects (LoginPage, CartPage...).
*   `cypress/fixtures/`: Chứa dữ liệu test (users.json, search.json...).
*   `cypress/support/`: Các cấu hình dùng chung.

## 🚀 Hướng dẫn chạy dự án
1. Cài đặt thư viện: `npm install`
2. Chạy test: `npx cypress open`
