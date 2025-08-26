interface Props {
  name: string
  employees: string[]
}

function Department({ name, employees }: Props) {
  return (
    <section>
      <h4>{name}</h4>
      <ul>
        {employees.map(emp => <li key={emp}>{emp}</li>)}
      </ul>
    </section>
  )
}
export default Department
