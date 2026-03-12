# 📚 sup-service-curriculum

Node.js + Express backend service for curriculum and scheduling inquiries using PostgreSQL.

---

## 🚀 Features
- Get teacher schedule by grade/class/year/teacher
- List available school curriculums
- List curriculum types and subjects
- Standard response format with token metadata
- PostgreSQL database connection

---

## 🛠️ Setup Instructions

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd sup-service-curriculum
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file with:
```env
PORT=3000
DATABASE_URL=postgresql://<user>:<password>@<host>:<port>/<dbname>
```

### 4. Start the server
```bash
npm start
```
Server runs on `http://localhost:3000`

---

## 📬 API Endpoints

### POST `/inquiry/teacher-scheduled`
**Request Body:**
```json
{
  "academicYear": "2024",
  "grade": "10",
  "classCode": "10A",
  "teacherId": "T001"
}
```

### POST `/inquiry/school-curriculum`
**Request Body:**
```json
{
  "schoolId": "SCH001",
  "grade": "10"
}
```

### GET `/inquiry/curriculum`
### GET `/inquiry/subjects`

---

## 🧾 Response Structure
All endpoints return:
```json
{
  "token": {
    "accessToken": null,
    "accessTokenIat": null,
    "accessTokenExp": null,
    "refreshToken": null,
    "refreshTokenIat": null,
    "refreshTokenExp": null
  },
  "data": {
    "grade": "10",
    "classCode": "10A",
    "items": [ ... ]
  },
  "errors": null,
  "correlationId": "uuid",
  "timeStamp": "ISO8601",
  "success": true
}
```

---

## 🧪 Running Tests

### 1. Install test dependencies
```bash
npm install --save-dev jest supertest
```

### 2. Run tests
```bash
npm test
```

Tests are located under:
```
/tests
  └── integration
      └── inquiryAPI.test.js
```

---

## 📦 Project Structure
```
src/
├── config/
│   └── db.js
├── controllers/
│   └── inquiryController.js
├── models/
│   ├── responseModel.js
│   └── curriculumModel.js
├── routes/
│   └── inquiryRoutes.js
├── services/
│   └── inquiryService.js
```

---

## ✨ Notes
- Ensure PostgreSQL is running and reachable from the connection string
- Adjust SQL schemas or queries to match your table structure if needed
