# Categories API Documentation

## API Endpoints

Base URL: `http://localhost:3000/api/v1/categories`

### 1. GET All Categories
```
GET /api/v1/categories
```
**Query Parameters:**
- `name` (optional): Filter categories by name

**Example:**
```bash
# Get all categories
curl http://localhost:3000/api/v1/categories

# Search by name
curl http://localhost:3000/api/v1/categories?name=clothes
```

---

### 2. GET Category by ID
```
GET /api/v1/categories/:id
```

**Example:**
```bash
curl http://localhost:3000/api/v1/categories/7
```

---

### 3. GET Category by Slug
```
GET /api/v1/categories/slug/:slug
```

**Example:**
```bash
curl http://localhost:3000/api/v1/categories/slug/clothes
```

---

### 4. GET Products by Category ID
```
GET /api/v1/categories/:id/products
```

**Example:**
```bash
curl http://localhost:3000/api/v1/categories/7/products
```

---

### 5. CREATE New Category
```
POST /api/v1/categories
```

**Body (JSON):**
```json
{
  "name": "New Category",
  "image": "https://example.com/image.jpg"
}
```

**Example:**
```bash
curl -X POST http://localhost:3000/api/v1/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"New Category","image":"https://example.com/image.jpg"}'
```

---

### 6. UPDATE Category
```
PUT /api/v1/categories/:id
```

**Body (JSON):**
```json
{
  "name": "Updated Name",
  "image": "https://example.com/new-image.jpg"
}
```

**Example:**
```bash
curl -X PUT http://localhost:3000/api/v1/categories/7 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Clothes","image":"https://example.com/new.jpg"}'
```

---

### 7. DELETE Category
```
DELETE /api/v1/categories/:id
```

**Example:**
```bash
curl -X DELETE http://localhost:3000/api/v1/categories/18
```

---

## How to Run

1. Start the server:
```bash
npm start
```

2. The server will run on `http://localhost:3000`

3. Test the API using the examples above or use a tool like Postman/Thunder Client
