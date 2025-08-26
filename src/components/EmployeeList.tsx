import { useEffect, useState } from 'react'
import type { EmployeeData } from '../types'
import Department from './Department'

function EmployeeList() {
  const [data, setData] = useState<EmployeeData | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/employees.json')
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`)
        }
        return res.json()
      })
      .then((json: EmployeeData) => {
        console.log("Fetched employees:", json) // 👈 Debug log
        setData(json)
      })
      .catch(err => {
        console.error("Error fetching employees:", err)
        setError("Failed to load employees.")
      })
  }, [])

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>
  }

  if (!data) {
    return <p>Loading employees...</p>
  }

  return (
    <section id="employee-list">
      {Object.entries(data).map(([dept, employees]) => (
        <Department key={dept} name={dept} employees={employees} />
      ))}
    </section>
  )
}

export default EmployeeList
