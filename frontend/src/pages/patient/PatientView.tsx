
import React, { useState } from 'react'

const PatientView = () => {

  const [readings, setReadings] = useState([
    { id: 1, date: '2027-01-01', timeSlot: 'Morning (fasting)', value: 98 },
    { id: 2, date: '2027-01-01', timeSlot: 'After breakfast', value: 142 },
    { id: 3, date: '2027-01-01', timeSlot: 'After lunch', value: 135 },
    { id: 4, date: '2027-01-01', timeSlot: 'After dinner', value: 128 },
  ])

  const [editingId, setEditingId] = useState(null)
  const [editValue, setEditValue] = useState('')

  const handleEdit = (reading:any) => {
    setEditingId(reading.id)
    setEditValue(reading.value)
  }

  const handleSave = (id:number) => {
    if (!editValue || Number(editValue) <= 0) return

    setReadings(prev =>
      prev.map(reading =>
        reading.id === id
          ? { ...reading, value: Number(editValue) }
          : reading
      )
    )

    setEditingId(null)
  }

  const handleDelete = (id:number) => {
    if (window.confirm('Are you sure you want to delete this reading?')) {
      setReadings(prev => prev.filter(reading => reading.id !== id))
    }
  }

  return (
    <div className="p-6">

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Glucose Readings
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          View and manage patient glucose readings
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-x-auto">

        <table className="w-full text-left text-sm">

          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Time Slot</th>
              <th className="px-6 py-4">Value (mg/dL)</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">

            {readings.length > 0 ? (
              readings.map(reading => (
                <tr key={reading.id} className="hover:bg-gray-50">

                  <td className="px-6 py-4">
                    {reading.date}
                  </td>

                  <td className="px-6 py-4 font-medium">
                    {reading.timeSlot}
                  </td>

                  <td className="px-6 py-4">

                    {editingId === reading.id ? (
                      <input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="w-24 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      <span className="font-semibold">
                        {reading.value} mg/dL
                      </span>
                    )}

                  </td>

                  <td className="px-6 py-4">
                    <div className="flex justify-center gap-2">

                      {editingId === reading.id ? (
                        <>
                          <button
                            onClick={() => handleSave(reading.id)}
                            className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700"
                          >
                            Save
                          </button>

                         
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => handleEdit(reading)}
                            className="bg-blue-50 text-blue-600 px-3 py-2 rounded-lg hover:bg-blue-100"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(reading.id)}
                            className="bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100"
                          >
                            Delete
                          </button>
                        </>
                      )}

                    </div>
                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td  className="text-center py-10 text-gray-500">
                  No glucose readings found.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  )
}

export default PatientView
