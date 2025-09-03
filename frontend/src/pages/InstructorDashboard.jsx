import { useEffect, useState } from 'react'
import api from '../utils/api'

export default function InstructorDashboard() {
  const [courses, setCourses] = useState([])
  const [students, setStudents] = useState([])
  const [gradeData, setGradeData] = useState({ student: '', course: '', grade: '' })

  const load = async () => {
    const { data: coursesData } = await api.get('/courses')
    setCourses(coursesData)
  }

  useEffect(() => { load() }, [])

  const onSelectCourse = async (id) => {
    setGradeData((d) => ({ ...d, course: id }))
    const { data } = await api.get(`/courses/${id}`)
    setStudents(data.students || [])
  }

  const publish = async () => {
    if (!gradeData.student || !gradeData.course || !gradeData.grade) return
    await api.post('/results', gradeData)
    setGradeData({ student: '', course: gradeData.course, grade: '' })
  }

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-xl font-semibold mb-2">My Courses</h3>
        <div className="flex gap-2 flex-wrap">
          {courses.map(c => (
            <button key={c._id} className={`px-3 py-1 border rounded ${gradeData.course===c._id?'bg-accent text-white':''}`} onClick={() => onSelectCourse(c._id)}>
              {c.title} ({c.code})
            </button>
          ))}
        </div>
      </section>

      {gradeData.course && (
        <section className="space-y-3">
          <h4 className="font-semibold">Publish Result</h4>
          <select className="border p-2 rounded" value={gradeData.student} onChange={(e)=>setGradeData(d=>({...d, student:e.target.value}))}>
            <option value="">Select Student</option>
            {students.map(s => (
              <option key={s._id} value={s._id}>{s.name} ({s.email})</option>
            ))}
          </select>
          <input className="border p-2 rounded" placeholder="Grade (e.g. A)" value={gradeData.grade} onChange={(e)=>setGradeData(d=>({...d, grade:e.target.value}))} />
          <button className="px-3 py-1 bg-accent text-white rounded" onClick={publish}>Publish</button>
        </section>
      )}
    </div>
  )
}


