function EquipmentTable({ equipment, onEdit, onDelete }) {
  if (equipment.length === 0) {
    return (
      <div className="empty-state">
        <p>No equipment found. Add some equipment to get started!</p>
      </div>
    )
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Type</th>
          <th>Status</th>
          <th>Last Cleaned Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {equipment.map((item) => (
          <tr key={item.id}>
            <td>{item.name}</td>
            <td>{item.type}</td>
            <td>{item.status}</td>
            <td>{new Date(item.lastCleanedDate).toLocaleDateString()}</td>
            <td>
              <button className="edit" onClick={() => onEdit(item)}>
                Edit
              </button>
              <button className="delete" onClick={() => onDelete(item.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default EquipmentTable

