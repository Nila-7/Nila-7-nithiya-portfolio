# Nithiyanila Sivakumar — Portfolio Website

A high-performance single-page developer portfolio built with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **EmailJS**.

---

## 🚀 Features

- **Typography**: Professional font pairing using **Poppins** for headings and **Inter** for body text.
- **Sections**: Hero Intro, About Me, Skills Badge Grid, Projects Showcase with Filter Tabs & Detail Modal, Experience Timeline, Freelance Services, and Interactive Contact Form.
- **EmailJS Integration**: Direct email submissions sent directly to `nithiyanilasivakumar@gmail.com`.
- **Responsive Layout**: Mobile-first design with a glassmorphism sticky header and collapsible navigation drawer.

---

## 📧 EmailJS Setup Guide

To enable live contact form email delivery to `nithiyanilasivakumar@gmail.com`:

1. **Sign Up**: Create a free account at [EmailJS](https://www.emailjs.com/).
2. **Add Email Service**:
   - Go to **Email Services** -> **Add New Service**.
   - Select **Gmail** and connect `nithiyanilasivakumar@gmail.com`.
   - Copy your **Service ID** (e.g. `service_abc123`).
3. **Create Email Template**:
   - Go to **Email Templates** -> **Create New Template**.
   - Set the email parameters:
     - **To Email**: `nithiyanilasivakumar@gmail.com`
     - **From Name**: `{{from_name}}`
     - **Reply To**: `{{from_email}}`
     - **Subject**: `{{subject}}`
     - **Message**: `{{message}}`
   - Copy your **Template ID** (e.g. `template_xyz789`).
4. **Get Public Key**:
   - Go to **Account** -> **API Keys**.
   - Copy your **Public Key** (e.g. `user_123456789`).

---

## ⚡ Deployment on Vercel

Before deploying to Vercel, configure the environment variables in the Vercel dashboard:

### Step 1: Push Project to GitHub
Push this codebase to your GitHub repository (e.g. `https://github.com/Nila_7/portfolio`).

### Step 2: Import into Vercel
1. Log in to [Vercel](https://vercel.com/) and click **Add New Project**.
2. Select your portfolio GitHub repository.

### Step 3: Configure Environment Variables in Vercel
In the Vercel deployment settings, expand **Environment Variables** and add the following keys:

| Key | Value | Example |
| :--- | :--- | :--- |
| `VITE_EMAILJS_SERVICE_ID` | Your EmailJS Service ID | `service_abc123` |
| `VITE_EMAILJS_TEMPLATE_ID` | Your EmailJS Template ID | `template_xyz789` |
| `VITE_EMAILJS_PUBLIC_KEY` | Your EmailJS Public Key | `pk_123456789` |

### Step 4: Deploy
Click **Deploy**. Vercel will automatically build and publish your portfolio site with live email functionality.

---

## 🛠️ Local Development Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build production bundle
npm run build

# Preview production build locally
npm run preview
```
