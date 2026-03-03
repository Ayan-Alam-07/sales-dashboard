# 📊 Sales Dashboard – Next.js 16 + Tailwind CSS v4

A modern and responsive sales analytics dashboard built using **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Recharts**, following the **Atomic Design pattern**.

---

## 🚀 Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Recharts
- Turbopack (Development build tool)

---

## ✨ Features

- 📅 View sales data for **2022, 2023, and 2024**
- 📊 Switch between:
  - Bar Chart
  - Line Chart
  - Pie Chart
- 🔎 Custom sales threshold filter
- 📱 Responsive layout
- 🧱 Atomic Design architecture

---

## 📁 Project Structure

src/
├── app/
│ ├── dashboard/
│ │ └── page.tsx
│ └── page.tsx
│
├── components/
│ ├── atoms/
│ │ ├── Button.tsx
│ │ ├── Select.tsx
│ │ └── Input.tsx
│ │
│ ├── molecules/
│ │ └── ChartSwitcher.tsx
│ │
│ └── organisms/
│ └── SalesChart.tsx
│
└── data/
└── salesData.ts

---

## 📦 Installation & Setup

Clone the repository:

```bash
git clone https://github.com/yourusername/sales-dashboard.git
cd sales-dashboard
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open your browser:

```
http://localhost:3000
```

---

## 📊 Dashboard Functionality

### 1. Year Selection

Users can select different years to view sales performance.

### 2. Chart Type Switcher

Users can toggle between Bar, Line, and Pie charts dynamically.

### 3. Sales Threshold Filter

Users can filter out months below a specific sales value.

---

## 🧠 Architecture Approach

This project follows the **Atomic Design pattern**:

- **Atoms** → Basic UI components (Button, Select, Input)
- **Molecules** → Grouped UI components (ChartSwitcher)
- **Organisms** → Complex components (SalesChart)
- **Pages** → Complete page composition (Dashboard)

---

## 🔮 Future Improvements

- API integration instead of mock data
- Real-world dataset integration
- Dark mode toggle
- Advanced analytics (year comparison, totals, averages)

---

## 👨‍💻 Author

Ayan  
Frontend Developer – React | Next.js | TypeScript
