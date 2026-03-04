import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Name: ${formData.name}\nEmail: ${formData.email}`)
    setFormData({
      name: "",
      email: ""
    }
    )
  }

  return (
    <div className="container">
      <div className="card">

        <h2 className="title">Counter</h2>

        <div className="counter-value">
          {count}
        </div>

        <div className="button-group">
          <button
            className="btn btn-inc"
            onClick={() => setCount(count + 1)}
          >
            Increment
          </button>

          <button
            className="btn btn-dec"
            onClick={() => setCount(count - 1)}
          >
            Decrement
          </button>
        </div>

        <hr />

        <h2 className="title">Form</h2>

        <form className="form" onSubmit={handleSubmit}>
          <input
            className="input-field"
            type="text"
            name="name"
            placeholder="Name"
            required
            value={formData.name}
            onChange={handleChange}
          />

          <input
            className="input-field"
            type="email"
            name="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <button className="submit-btn" type="submit">
            Submit
          </button>
        </form>

      </div>
    </div>
  )
}

export default App

