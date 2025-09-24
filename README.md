# LT Cày Thuê Fullstack (Final version)

## Frontend (React)
- Form order gọi API từ biến môi trường `REACT_APP_API_URL`.
- Config trong `.env` hoặc Vercel environment.

## Backend (Express)
- POST /api/order: nhận dữ liệu form → gửi Discord webhook.
- Rate limiting + Helmet bảo mật cơ bản.

## Cách chạy
### Backend
```bash
cd backend
npm install
npm run dev
```
Backend chạy tại `http://localhost:4000`.

### Frontend
```bash
cd frontend
npm install
npm start
```
Frontend chạy tại `http://localhost:3000`.

## Deploy
- **Backend**: push backend lên GitHub → Render Web Service.
- **Frontend**: push frontend lên GitHub → Vercel. Set env `REACT_APP_API_URL` bằng URL backend Render.
