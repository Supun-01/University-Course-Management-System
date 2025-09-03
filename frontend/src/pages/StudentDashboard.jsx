import { useEffect, useState } from 'react'
import api from '../utils/api'

export default function StudentDashboard() {
  const [courses, setCourses] = useState([])
  const [results, setResults] = useState([])

  const load = async () => {
    const [c, r] = await Promise.all([
      api.get('/courses'),
      api.get('/results'),
    ])
    setCourses(c.data)
    setResults(r.data)
  }

  useEffect(() => { load() }, [])

  const registerCourse = async (id) => {
    await api.post(`/courses/register/${id}`)
    await load()
  }

  return (
    <div className="space-y-6">
      <section>
        <h3 className="text-xl font-semibold mb-2">Courses</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {courses.map(c => (
            <div key={c._id} className="border p-4 rounded">
              <div className="font-semibold">{c.title} ({c.code})</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Credits: {c.credits}</div>
              <button className="mt-2 px-3 py-1 bg-accent text-white rounded" onClick={() => registerCourse(c._id)}>Register</button>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-2">Results</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead className="bg-gray-100 dark:bg-primary-light">
              <tr>
                <th className="p-2 border">Course</th>
                <th className="p-2 border">Code</th>
                <th className="p-2 border">Grade</th>
              </tr>
            </thead>
            <tbody>
              {results.map(r => (
                <tr key={r._id}>
                  <td className="p-2 border">{r.course?.title}</td>
                  <td className="p-2 border">{r.course?.code}</td>
                  <td className="p-2 border">{r.grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}


