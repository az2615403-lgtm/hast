from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List
import sqlite3

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
import uvicorn

app = FastAPI()
templates = Jinja2Templates(directory="templates")

@app.get("/", response_class=HTMLResponse)
async def read_root(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})


app = FastAPI(title="BMI & Students API")

# ================= DATABASE =================
conn = sqlite3.connect("students.db", check_same_thread=False)
cursor = conn.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    age INTEGER NOT NULL,
    grade TEXT NOT NULL
)
""")
conn.commit()

# ================= MODELS =================
class Student(BaseModel):
    id: int
    name: str
    age: int
    grade: str


class BMIRequest(BaseModel):
    weight: float
    height: float


# ================= ROOT =================
@app.get("/")
def home():
    return {"message": "Marhabe Python 🚀"}

# ================= BMI (POST) =================
@app.post("/calculate_bmi")
def calculate_bmi(data: BMIRequest):
    if data.height <= 0 or data.weight <= 0:
        raise HTTPException(status_code=400, detail="الطول والوزن يجب أن يكونوا أكبر من صفر")

    bmi = data.weight / (data.height ** 2)

    if bmi < 18.5:
        status = "نقص في الوزن"
    elif bmi < 25:
        status = "وزن طبيعي"
    elif bmi < 30:
        status = "زيادة في الوزن"
    else:
        status = "سمنة"

    return {
        "bmi": round(bmi, 2),
        "status": status
    }

# ================= STUDENTS =================
@app.post("/students")
def create_student(student: Student):
    try:
        cursor.execute(
            "INSERT INTO students (id, name, age, grade) VALUES (?, ?, ?, ?)",
            (student.id, student.name, student.age, student.grade)
        )
        conn.commit()
        return {"message": "تم إضافة الطالب بنجاح"}
    except sqlite3.IntegrityError:
        raise HTTPException(status_code=400, detail="الطالب موجود بالفعل")


@app.get("/students", response_model=List[Student])
def get_students():
    cursor.execute("SELECT id, name, age, grade FROM students")
    rows = cursor.fetchall()
    return [Student(id=r[0], name=r[1], age=r[2], grade=r[3]) for r in rows]


@app.get("/students/{student_id}", response_model=Student)
def get_student(student_id: int):
    cursor.execute("SELECT id, name, age, grade FROM students WHERE id = ?", (student_id,))
    row = cursor.fetchone()
    if row:
        return Student(id=row[0], name=row[1], age=row[2], grade=row[3])
    raise HTTPException(status_code=404, detail="الطالب غير موجود")


@app.put("/students/{student_id}")
def update_student(student_id: int, student: Student):
    cursor.execute(
        "UPDATE students SET name=?, age=?, grade=? WHERE id=?",
        (student.name, student.age, student.grade, student_id)
    )
    conn.commit()

    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="الطالب غير موجود")

    return {"message": "تم تحديث بيانات الطالب"}


@app.delete("/students/{student_id}")
def delete_student(student_id: int):
    cursor.execute("DELETE FROM students WHERE id = ?", (student_id,))
    conn.commit()

    if cursor.rowcount == 0:
        raise HTTPException(status_code=404, detail="الطالب غير موجود")

    return {"message": "تم حذف الطالب"}
