import { useEffect, useState } from 'react'
import { EmployeeData } from '../types'
import Department from './Department'

function EmployeeList() {
  const [data, setData] = useState<EmployeeData>({})

  useEffect(() => {
    fetch('/employees.json')
      .then(res => res.json())
      .then((json: EmployeeData) => setData(json))
      .catch(err => console.error("Error fetching employees:", err))
  }, [])

  return (
    <section id="employee-list">
      {Object.entries(data).map(([dept, employees]) => (
        <Department key={dept} name={dept} employees={employees} />
      ))}
    </section>
  )
}
export default EmployeeList
