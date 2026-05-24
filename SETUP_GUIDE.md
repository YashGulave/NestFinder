# NestFinder — Connection Setup Guide

Follow these steps in order. Only **MongoDB** is required to run the app; the rest are optional enhancements.

---

## 1. MongoDB Atlas (Required) ~5 minutes

1. Go to [https://www.mongodb.com/cloud/atlas/register](https://www.mongodb.com/cloud/atlas/register) and create a free account.
2. Create a **free M0 cluster** (any cloud provider/region).
3. **Database Access** → Add user:
   - Username: `nestfinder`
   - Password: generate a strong password (save it!)
   - Role: `Atlas admin` or `Read and write to any database`
4. **Network Access** → Add IP Address:
   - Click **Allow Access from Anywhere** (`0.0.0.0/0`) for local dev
5. **Database** → Click **Connect** on your cluster → **Drivers** → copy the connection string:
   ```
   mongodb+srv://nestfinder:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Edit `server/.env` and set:
   ```env
   MONGODB_URI=mongodb+srv://nestfinder:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/nestfinder?retryWrites=true&w=majority
   ```
   - Replace `YOUR_PASSWORD` with your actual password
   - Replace `cluster0.xxxxx` with your cluster host
   - Add `/nestfinder` before `?` for the database name

7. Seed sample data:
   ```bash
   cd server
   npm run seed
   ```

---

## 2. Google Gemini API (Optional — AI Chatbot)

1. Go to [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey)
2. Click **Create API Key**
3. Add to `server/.env`:
   ```env
   GEMINI_API_KEY=AIzaSy...your_key_here
   ```
4. Restart the server. Without this key, the chatbot uses built-in mock responses.

---

## 3. Razorpay Sandbox (Optional — Payments)

1. Sign up at [https://dashboard.razorpay.com/signup](https://dashboard.razorpay.com/signup)
2. Switch to **Test Mode** (toggle in dashboard)
3. **Settings** → **API Keys** → Generate Key
4. Add to `server/.env`:
   ```env
   RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
   RAZORPAY_KEY_SECRET=your_secret_here
   ```
5. Add to `client/.env`:
   ```env
   VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
   ```
6. Without keys, payments run in **demo mode** (auto-confirms token payment).

Test card (sandbox): `4111 1111 1111 1111`, any future expiry, any CVV.

---

## 4. Cloudinary (Optional — Image Uploads)

1. Sign up at [https://cloudinary.com/users/register/free](https://cloudinary.com/users/register/free)
2. Dashboard → copy **Cloud name**, **API Key**, **API Secret**
3. Add to `server/.env`:
   ```env
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```
4. Without Cloudinary, uploaded images use placeholder URLs.

---

## 5. Run the App

```bash
# From NestFinder root
npm run dev
```

| Service  | URL |
|----------|-----|
| Frontend | http://localhost:5173 |
| Backend  | http://localhost:5000/api/health |

### Demo logins (after seeding)

| Role  | Email                    | Password  |
|-------|--------------------------|-----------|
| Admin | admin@nestfinder.com     | admin123  |
| Owner | owner1@nestfinder.com    | owner123  |
| Buyer | buyer@nestfinder.com     | buyer123  |

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `MongoDB connection error` | Check `MONGODB_URI`, password encoding (`@` → `%40`), IP whitelist |
| `CORS error` | Ensure `CLIENT_URL=http://localhost:5173` in server `.env` |
| `401 Unauthorized` | Log in again; token may have expired |
| Chatbot not using AI | Set `GEMINI_API_KEY` and restart server |
| Payment popup not opening | Set Razorpay keys in both server and client `.env` |
