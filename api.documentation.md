`ADMIN uchun api lar`

1. `Admin login jarayoni`
   POST => http://localhost:4000/user/login

Body dan yuborish uchun:  
 {
"email":"exampel@gmail.com",
"password":"1234"
}

2.  `Kurs yaratish`

Post => http://localhost:4000/course

Body dan yuborish uchun (bittadan yuboriladi):  
 {
"name": "JavaScript Asoslari",
"description": "Boshlang‘ich darajadagi JavaScript kursi",
"price": 150000
}
{
"name": "Python Dasturlash",
"description": "Python dasturlash tilining boshlang‘ich darajasi uchun mo‘ljallangan kurs",
"price": 180000
}
{
"name": "Veb Dasturlash (HTML, CSS)",
"description": "Frontend asoslarini o‘rgatuvchi, HTML va CSS bo‘yicha amaliy kurs",
"price": 120000
}

3. `Kursni taxrirlash`

Put => http://localhost:4000/course/1 ( 1 id li kursni malumotini taxrirlaydi)

Xoxlagancha maydonni o'gartirish mumkin(man faqat bittasida ko'rsatganman)

Body dan yuborish uchun:
{
"Price":0
}

4. `Kursni o'chirish`

Delete => http://localhost:4000/course/2 (2 id li kursni o'chirib yuboradi)

`User uchun api lar`

1. `User register jarayoni`

Post => http://localhost:4000/user/register

Body dan yuborish uchun:

{
"name":"Test",
"email":"test@gmail.com",
"password":"test"
}

2. `user login jarayoni`

Post => http://localhost:4000/user/login

Body dan yuborish uchun:

{
"email":"test@gmail.com",
"password":"test"
}

Cookiesda acces va refresh tokenlar beriladi

3. `Barcha kurslarni ko'rish`

Get => http://localhost:4000/course

4. `Kursga yozilish`

Get => http://localhost:4000/enrollment/3

user 3 id li kursga yoziladi
