import { useState, useEffect } from 'react'

function EquipmentForm({ onSubmit, initialData, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    type: 'Machine',
    status: 'Active',
    lastCleanedDate: ''
  })

  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        type: initialData.type || 'Machine',
        status: initialData.status || 'Active',
        lastCleanedDate: initialData.lastCleanedDate || ''
      })
    } else {
      setFormData({
        name: '',
        type: 'Machine',
        status: 'Active',
        lastCleanedDate: ''
      })
    }
    setErrors({})
    setSubmitError('')
  }, [initialData])

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.type) {
      newErrors.type = 'Type is required'
    }

    if (!formData.status) {
      newErrors.status = 'Status is required'
    }

    if (!formData.lastCleanedDate) {
      newErrors.lastCleanedDate = 'Last cleaned date is required'
    } else {
      const date = new Date(formData.lastCleanedDate)
      if (isNaN(date.getTime())) {
        newErrors.lastCleanedDate = 'Invalid date'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')

    if (!validate()) {
      return
    }

    const result = await onSubmit(formData)

    if (result.success) {
      setFormData({
        name: '',
        type: 'Machine',
        status: 'Active',
        lastCleanedDate: ''
      })
      setErrors({})
    } else {
      setSubmitError(result.error || 'An error occurred')
    }
  }

  return (
    <div className="form-container">
      <h2>{initialData ? 'Edit Equipment' : 'Add New Equipment'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <div className="error">{errors.name}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="type">Type *</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
          >
            <option value="Machine">Machine</option>
            <option value="Vessel">Vessel</option>
            <option value="Tank">Tank</option>
            <option value="Mixer">Mixer</option>
          </select>
          {errors.type && <div className="error">{errors.type}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="status">Status *</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Under Maintenance">Under Maintenance</option>
          </select>
          {errors.status && <div className="error">{errors.status}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="lastCleanedDate">Last Cleaned Date *</label>
          <input
            type="date"
            id="lastCleanedDate"
            name="lastCleanedDate"
            value={formData.lastCleanedDate}
            onChange={handleChange}
          />
          {errors.lastCleanedDate && <div className="error">{errors.lastCleanedDate}</div>}
        </div>

        {submitError && <div className="error" style={{ marginBottom: '15px' }}>{submitError}</div>}

        <div className="actions">
          <button type="submit">{initialData ? 'Update Equipment' : 'Add Equipment'}</button>
          {onCancel && (
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default EquipmentForm

