import { useEffect, useState } from 'react'
import api from '../utils/api'

export default function AdminDashboard() {
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState({ title: '', code: '', description: '', credits: 3 })

  const load = async () => {
    const { data } = await api.get('/courses')
    setCourses(data)
  }
  useEffect(() => { load() }, [])

  const createCourse = async () => {
    await api.post('/courses', form)
    setForm({ title: '', code: '', description: '', credits: 3 })
    await load()
  }

  const removeCourse = async (id) => {
    await api.delete(`/courses/${id}`)
    await load()
  }

  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h3 className="text-xl font-semibold">Create Course</h3>
        <div className="grid md:grid-cols-4 gap-2">
          <input className="border p-2 rounded" placeholder="Title" value={form.title} onChange={(e)=>setForm(f=>({...f,title:e.target.value}))} />
          <input className="border p-2 rounded" placeholder="Code" value={form.code} onChange={(e)=>setForm(f=>({...f,code:e.target.value.toUpperCase()}))} />
          <input className="border p-2 rounded md:col-span-2" placeholder="Description" value={form.description} onChange={(e)=>setForm(f=>({...f,description:e.target.value}))} />
          <input type="number" className="border p-2 rounded" placeholder="Credits" value={form.credits} onChange={(e)=>setForm(f=>({...f,credits:Number(e.target.value)}))} />
          <button className="px-3 py-1 bg-accent text-white rounded" onClick={createCourse}>Create</button>
        </div>
      </section>

      <section>
        <h3 className="text-xl font-semibold mb-2">All Courses</h3>
        <div className="grid md:grid-cols-2 gap-4">
          {courses.map(c => (
            <div key={c._id} className="border p-4 rounded">
              <div className="font-semibold">{c.title} ({c.code})</div>
              <div className="text-sm">Credits: {c.credits}</div>
              <button className="mt-2 px-3 py-1 border rounded" onClick={() => removeCourse(c._id)}>Delete</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}


