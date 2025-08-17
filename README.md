# 👗 Kanells Closet

A clean, minimal **Next.js + Tailwind CSS** e-commerce showcase website for selling women's clothes and shoes.  
Mobile-first and optimized for deployment on **Vercel**.  

---

## 🚀 Features
- Built with **Next.js 14** and **Tailwind CSS**  
- **Mobile-first responsive design**  
- Pages:  
  - 🏠 Home (hero banner + shop button)  
  - 🛍️ Shop (split into **Clothes** & **Shoes**)  
  - ℹ️ About (boutique story)  
  - 📩 Contact (mailto: `zxrodney@gmail.com`)  
- **Product data in JSON** → easy to expand  
- Placeholder logo ("Kanells Closet")  
- Supports local images (`/public/uploads/`) + remote images  

---

## 📂 Project Structure
kanells-closet/
├── data/
│ └── products.json # Product data (name, category, price, image)
├── pages/
│ ├── index.js # Home page
│ ├── shop.js # Shop page (Clothes & Shoes)
│ ├── about.js # About page
│ └── contact.js # Contact page
├── public/
│ └── uploads/ # Your product photos
├── styles/
│ └── globals.css # Tailwind setup
├── tailwind.config.js
├── package.json
└── README.md
