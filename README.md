

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 🤝 Contribution Guide

### การพัฒนาใน Local Environment

1. **Clone repository**
   ```bash
   git clone <repository-url>
   cd catthailog
   ```

2. **ติดตั้ง dependencies**
   ```bash
   npm install
   ```

3. **รัน development server**
   ```bash
   npm run dev
   ```
   - Server จะรันที่ `http://localhost:4321`
   - มี hot reload เมื่อแก้ไขไฟล์

4. **สร้าง feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

### การส่ง Pull Request

1. **Commit และ push การเปลี่ยนแปลง**
   ```bash
   git add .
   git commit -m "feat: add new feature description"
   git push origin feature/your-feature-name
   ```

2. **สร้าง Pull Request บน GitHub**
   - ไปที่ GitHub repository
   - กด "Compare & pull request"
   - กรอก description ของการเปลี่ยนแปลง

3. **Preview URL**
   - เมื่อสร้าง PR แล้ว ระบบจะสร้าง preview URL ให้อัตโนมัติ
   - สามารถแชร์ URL นี้ให้ทีมดูได้

### การ Deploy

1. **Review Process**
   - ทีมจะ review code ใน PR
   - ถ้าต้องแก้ไข ให้แก้ไขใน branch เดิม

2. **Merge to Production**
   - เมื่อ approve แล้ว ให้ merge PR เข้า main branch
   - ระบบจะ deploy อัตโนมัติไปยัง production environment

### Guidelines

- **Commit Message**: ใช้ conventional commits (feat:, fix:, docs:, etc.)
- **Code Style**: ใช้ Prettier และ ESLint ที่ตั้งค่าไว้
- **Testing**: ทดสอบใน local ก่อนส่ง PR
- **Description**: เขียน description ที่ชัดเจนว่าทำอะไร

