# Online Course Platform — Backend (NestJS + Prisma)

Bu loyiha onlayn kurslar platformasining backend qismini ifodalaydi. Foydalanuvchilar kurslarga yozilishi, rollar asosida ruxsatlar belgilanishi, va tizim xavfsizligi ustuvor qilingan.

---

## Texnologiyalar

- **NestJS** – Modular va scalable arxitektura
- **Prisma ORM** – PostgreSQL bilan ishlovchi zamonaviy ORM
- **PostgreSQL** – Ma’lumotlar bazasi
- **JWT** – Foydalanuvchi autentifikatsiyasi
- **Bcrypt** – Parollarni xesh qilish
- **Class-validator / transformer** – DTO validatsiyasi
- **cookie-parser** tokenlarni saqlash uchun

---

## 📁 Loyihaning Tuzilishi

### `common/`

Qayta foydalaniladigan komponentlar:

- `AuthGuard` – JWT tokenni tekshiradi
- `RolesGuard` – Rollarga qarab kirish huquqini boshqaradi (`@Roles()`)
- `@CurrentUser()` – Login bo‘lgan user ma’lumotlarini olish
- `@Roles()` – Controller-level rollar dekoratori
- `LogInterceptor` – So‘rov vaqti va loglar
- `ResponseInterceptor` – Javobni yagona formatga keltiradi
- `HttpExceptionFilter` – Global xatoliklarni tutadi
- `IntPipe` – `@Param` yoki `@Query` qiymatlarini avtomatik `number`ga aylantiradi

### `interfaces/` yoki `types/`

- Global `interface` va `type` lar joylashgan
- DTOlarga va response structure’ga aniqlik kiritish uchun ishlatiladi

### `utils/`

- Umumiy yordamchi funksiyalar
  - Masalan: `hashPassword`, `comparePasswords`

---

## 👤 Autentifikatsiya va Rollar

- Foydalanuvchi ro‘yxatdan o‘tadi (`/auth/register`) va login qiladi (`/auth/login`)
- JWT tokenlar bilan authentikatsiya qilinadi
- Rollar:
  - `USER` – oddiy foydalanuvchi
  - `ADMIN` – tizimni boshqaruvchi

---

## 📚 Kurslar va Yozilishlar

- Kurslar ro‘yxati, qo‘shish, o‘chirish (admin)
- Foydalanuvchi kursga yozilishi mumkin
- Har bir foydalanuvchi har bir kursga faqat **1 marta** yozilishi mumkin  
  (`@@unique([userId, courseId])` orqali cheklangan)

---

## 🔐 Admin foydalanuvchi avtomatik yaratiladi

Server ishga tushganda `.env` faylidagi ma'lumotlar asosida **ADMIN** roli bilan foydalanuvchi avtomatik yaratiladi (agar mavjud bo‘lmasa):

```env
ADMIN_NAME= ADMIN
ADMIN_EMAIL=exampel@gmail.com
ADMIN_PASSWORD=1234

Ishga tushurish

# 1. Loyihani klonlash
git clone <repo-url>
cd project-folder

# 2. Paketlarni o'rnatish
yarn install

# 3. Kompyuteringizdagi PostgreSQL'da 'test' nomli database yarating
psql -U postgres -c "CREATE DATABASE test;"

# 4. Prisma modelini generatsiya qilish va migratsiya qilish
npx prisma generate
npx prisma migrate dev --name init

# 5. Serverni ishga tushirish
yarn start:dev
```
