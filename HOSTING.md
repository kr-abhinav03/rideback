# RideBack Hosting — Render + MongoDB Atlas (step by step)

## 1) Database (MongoDB Atlas) — 5 minute
Tumhare paas CampusDoodh wala Atlas cluster pehle se hai — wahi use hoga, koi naya kharcha nahi.
1. Atlas me wahi cluster kholo (Network Access me 0.0.0.0/0 pehle se hai — Render ke liye yahi chahiye tha).
2. Clusters → Connect → Drivers → connection string copy karo (CampusDoodh wali hi chalegi; app khud apna alag "rideback" database banayega, CampusDoodh ke data se koi takraav nahi).

## 2) Code GitHub par
1. github.com par naya repo banao: rideback (Public).
2. Apne PC par RideBack-v11 folder me CMD kholo:
   git init
   git add .
   git commit -m "RideBack v11"
   git branch -M main
   git remote add origin https://github.com/<tumhara-username>/rideback.git
   git push -u origin main

## 3) Render par service
1. render.com → New → Web Service → apna rideback repo chuno.
2. Build Command: npm install · Start Command: npm start · Plan: Free.
3. Environment variables add karo:
   - MONGODB_URI = step 1 wali string
   - JWT_SECRET = koi lamba random text (jaise 40 random characters)
   - FAST2SMS_API_KEY = (baad me, real SMS ke liye)
   - SMTP_USER / SMTP_PASS = (baad me, email OTP ke liye — Gmail App Password)
4. Create Web Service → 2-3 minute me live URL milega, jaise rideback.onrender.com

## Dhyan do
- Render free plan 15 minute idle ke baad sota hai — pehli khulne me ~40 second lag sakta hai. Ye normal hai.
- Data ab MongoDB me rahega, restart/redeploy par kuch nahi udega.
- Server start log me "MongoDB connected — permanent database ON" aana chahiye; nahi aaya toh MONGODB_URI check karo.
