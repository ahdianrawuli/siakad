# SIAKAD Parabek - Docker Setup

## Arsitektur

Project ini terdiri dari:
- **Frontend**: Next.js (port 3001)
- **Backend Microservices**:
  - User Service (port 4000)
  - Student Service (port 4001)
  - School Service (port 4002)
  - Curriculum Service (port 4003)
  - Master Service (port 4004)
  - Payment Service (port 4005)
  - Absence Service (port 4006)
- **Database**: PostgreSQL 15 (port 5432)
- **Cache**: Redis 7 (port 6379)

## Prasyarat

- Docker Engine 20.10+
- Docker Compose 2.0+
- Minimal 4GB RAM tersedia
- Port 3001, 4000-4006, 5432, 6379 harus tersedia

## Cara Menjalankan

### 1. Build dan Jalankan Semua Service

```bash
docker-compose up --build
```

### 2. Jalankan di Background

```bash
docker-compose up -d
```

### 3. Melihat Logs

```bash
# Semua service
docker-compose logs -f

# Service tertentu
docker-compose logs -f user-service
docker-compose logs -f frontend
```

### 4. Menghentikan Service

```bash
docker-compose down
```

### 5. Menghentikan dan Menghapus Volume

```bash
docker-compose down -v
```

## Migrasi Database

Setelah container berjalan, jalankan migrasi untuk setiap service:

```bash
# User Service
docker-compose exec user-service npx prisma migrate deploy

# Student Service
docker-compose exec student-service npx prisma migrate deploy

# School Service
docker-compose exec school-service npx prisma migrate deploy

# Master Service
docker-compose exec master-service npx prisma migrate deploy

# Payment Service
docker-compose exec payment-service npx prisma migrate deploy
```

## Akses Aplikasi

- Frontend: http://localhost:3001
- User Service: http://localhost:4000
- Student Service: http://localhost:4001
- School Service: http://localhost:4002
- Curriculum Service: http://localhost:4003
- Master Service: http://localhost:4004
- Payment Service: http://localhost:4005
- Absence Service: http://localhost:4006
- PostgreSQL: localhost:5432
- Redis: localhost:6379

## Troubleshooting

### Service tidak bisa connect ke database

Pastikan PostgreSQL sudah healthy:
```bash
docker-compose ps postgres
```

### Port sudah digunakan

Ubah port mapping di `docker-compose.yml`:
```yaml
ports:
  - "PORT_BARU:PORT_CONTAINER"
```

### Rebuild service tertentu

```bash
docker-compose up -d --build user-service
```

### Masuk ke container

```bash
docker-compose exec user-service sh
```

## Network

Semua service terhubung dalam network `siakad-network` sehingga dapat saling berkomunikasi menggunakan nama service sebagai hostname.

Contoh: `http://user-service:4000` dari service lain.
