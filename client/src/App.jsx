import { useState, useEffect } from 'react'
import EquipmentTable from './components/EquipmentTable'
import EquipmentForm from './components/EquipmentForm'
import './App.css'

function App() {
  const [equipment, setEquipment] = useState([])
  const [editingEquipment, setEditingEquipment] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEquipment()
  }, [])

  const fetchEquipment = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/equipment')
      const data = await response.json()
      setEquipment(data)
    } catch (error) {
      console.error('Error fetching equipment:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAdd = async (equipmentData) => {
    try {
      const response = await fetch('http://localhost:5000/api/equipment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(equipmentData),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to add equipment')
      }

      await fetchEquipment()
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const handleUpdate = async (id, equipmentData) => {
    try {
      const response = await fetch(`http://localhost:5000/api/equipment/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(equipmentData),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to update equipment')
      }

      await fetchEquipment()
      setEditingEquipment(null)
      return { success: true }
    } catch (error) {
      return { success: false, error: error.message }
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this equipment?')) {
      return
    }

    try {
      const response = await fetch(`http://localhost:5000/api/equipment/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to delete equipment')
      }

      await fetchEquipment()
    } catch (error) {
      alert('Error deleting equipment: ' + error.message)
    }
  }

  const handleEdit = (equipment) => {
    setEditingEquipment(equipment)
  }

  const handleCancelEdit = () => {
    setEditingEquipment(null)
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="App">
      <h1>Equipment Tracker</h1>
      <EquipmentForm
        onSubmit={editingEquipment ? (data) => handleUpdate(editingEquipment.id, data) : handleAdd}
        initialData={editingEquipment}
        onCancel={editingEquipment ? handleCancelEdit : null}
      />
      <EquipmentTable
        equipment={equipment}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default App

