#  Speechify Pro

**Speechify Pro** is an AI-powered SaaS application that analyzes **presentation speaking quality** and generates a detailed **PDF report** with insights on your performance.  
🔗 **Live Demo**: [  View Site](https://speechify-pro.vercel.app/)

<img width="1440" height="627" alt="image" src="https://github.com/user-attachments/assets/e48cc86f-04e2-4d0e-bd6f-f343542b2ed6" />

It evaluates **duration, word count, speaking speed, filler words, pauses, transcript, and improvement suggestions**, helping users enhance their public speaking and communication skills.

---

## ✨ Features

- 📊 **Speech Quality Analysis**  
  - Overall Score (with rating)  
  - Duration & Word Count  
  - Speaking Speed (WPM)  
  - Filler Words % and Breakdown  

- 📝 **Transcript Generation**  
  - Full transcript of your recorded or uploaded speech.  

- 📑 **PDF Report Export**  
  - Downloadable report containing analysis, charts, and suggestions.  

- 📈 **Performance Visualizations**  
  - Filler Words Usage  
  - Speaking Speed Over Time  
  - Pause Frequency Distribution  

- 💡 **Improvement Suggestions**  
  - Actionable tips to reduce filler words  
  - Guidance on pacing, pauses, and delivery style  
  - Recommendations to make speeches more engaging  

- ⚡ **AI-Powered Analysis**  
  - Uses Hugging Face models for transcription & analysis (experimental & may be unstable).  

- 🔐 **Authentication & Database**  
  - Supabase for user login & data storage.  

---

## 📊 What You’ll See in Results (UI)

When you analyze a speech, Speechify Pro displays:

- **Analysis Results Dashboard**
  - Overall Score
  - Duration
  - Speaking Speed
  - Filler Words %

- **Transcript Section**
  - Complete text version of your spoken content

- **Interactive Charts**
  - Filler Words Usage
  - Speaking Speed Over Time
  - Pause Frequency Distribution

- **Improvement Suggestions**
  - Actionable advice to improve delivery & clarity

*(see screenshots below)*

### Screenshots

<img width="1153" height="298" alt="image" src="https://github.com/user-attachments/assets/d2cfb8bf-5f6f-45b2-a168-9c835075912c" />

---

## 🛠️ Tech Stack

- **Frontend**: React, Vite, TailwindCSS, ShadCN/UI, Radix UI, Framer Motion  
- **Backend**: Node.js, Hugging Face Models (Speech-to-Text + NLP)  
- **Database & Auth**: Supabase  
- **Data Visualization**: Chart.js, Recharts, react-chartjs-2  
- **PDF Generation**: jsPDF  
- **Deployment**: Vercel  

Known Issues ⚠️

Sometimes Hugging Face API requests may fail due to service downtime or throttling.


## 🚀 Getting Started

### 1️⃣ Clone the Repository
```bash
git clone git clone https://github.com/ayushkumar-5/speechify-pro.git

cd speechify-pro
```

### 2️⃣ Environment Variables Setup

Create a `.env` file in the root directory with the following variables:

```bash
# Copy the example file
cp .env.example .env
```

**Required Environment Variables:**

```bash
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# API Keys (for Supabase Edge Functions)
SENDGRID_API_KEY=your_sendgrid_api_key_here
HUGGING_FACE_ACCESS_TOKEN=your_huggingface_token_here
OPENROUTER_API_KEY=your_openrouter_api_key_here

# Site Configuration
SITE_URL=https://your-site-url.com
SITE_NAME=Speechify Pro

# Email Configuration
FROM_EMAIL=no-reply@yourdomain.com
SUPPORT_EMAIL=support@yourdomain.com
```

**Important Notes:**
- Variables prefixed with `VITE_` are accessible in the frontend
- Variables without `VITE_` prefix are only accessible in Supabase Edge Functions
- Never commit your `.env` file to version control
- The `.env.example` file contains all required variables with placeholder values

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Run Development Server

```bash
npm run dev
```

App will be available at **[http://localhost:5173](http://localhost:5173)**

---

## 📦 Build & Deploy

To create a production build:

```bash
npm run build
```

Deploy easily on **[Vercel](https://vercel.com/)** (recommended).

---

## ⚠️ Notes

* Hugging Face models are used, which may occasionally cause **instability** in results.
* Supabase handles **authentication & database** storage.
* Results depend on **audio clarity & environment noise**.

---

