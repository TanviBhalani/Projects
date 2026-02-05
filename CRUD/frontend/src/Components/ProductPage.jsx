// import React, { useEffect, useState } from 'react'
// import axios from 'axios'

// export default function App() {
//   const [formData, setFormData] = useState({
//     name: "",
//     price: "",
//     detail: "",
//     quantity: "",
//     item: "",
//   })

//   const [record , setRecord] = useState([])
//   const [editIndex , setEditIndex] = useState(null)

//   useEffect(() => {
//     fetchData()
//   },[record])

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     })
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     console.log(formData)

//     if(editIndex == null){
//       await axios.post("http://localhost:5000/users" , formData).then((res) => {
//       setRecord([...record, formData])
//     })
//     }
//     else{
//       await axios.put(`http://localhost:5000/users/${editIndex}` , formData).then((res) => {
//         let singleData = record.find((item) => item.id == editIndex)
//         singleData.name = formData.name
//         singleData.price = formData.price
//         singleData.detail = formData.detail
//         singleData.quantity = formData.quantity
//         singleData.item = formData.item
//       })

//     }

//     setEditIndex(null)
//     fetchData()

//     setFormData({
//       name: "",
//       price: "",
//       detail: "",
//       quantity: "",
//       item: "",
//     })
//   }

//   const fetchData = async () => {
//     await axios.get("http://localhost:5000/users").then((res) => {
//        setRecord(res.data)
//     })
//   }

//   const handleDelete = async (id) => {
//     await axios.delete(`http://localhost:5000/users/${id}`).then((res) => {
//       let newData = record.filter((item) => item.id != id)
//       setRecord(newData)
//     })
//   }

//   const handleEdit = (id) => {
//     let singleData = record.find((item) => item.id == id)
//     setFormData({
//       name : singleData.name,
//       price : singleData.price,
//       detail : singleData.detail,
//       quantity : singleData.quantity,
//       item : singleData.item
//     })
//     setEditIndex(id)
//   }
//   return (
//     <div>
//       <h1>JSON Server</h1>
//       <form onSubmit={handleSubmit}>
//         <input type="text" placeholder=' Enter your name' name='name' onChange={handleChange} value={formData.name} />
//         <input type="number" placeholder=' Enter Price' name='price' onChange={handleChange} value={formData.price} />
//         <input type="text" placeholder=' Enter your detail' name='detail' onChange={handleChange} value={formData.detail} />
//         <input type="number" placeholder='Product quantity' name='quantity' onChange={handleChange} value={formData.quantity} />

//         <select name="item" onChange={handleChange} value={formData.item}>
//           <option value="" hidden>Select Category</option>
//           <option value="dress">Dress</option>
//           <option value="sari">Sari</option>
//           <option value="top">Top</option>
//           <option value="jeans">Jeans</option>
//         </select>
//         <button type='submit'>{editIndex ? "UpdateData" : "Add Items"}</button>
//       </form>
//       <table width={"100%"} border={1}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Price</th>
//             <th>Detail</th>
//             <th>Quantity</th>
//             <th>Items</th>
//             <th colSpan={2}>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {
//             record.map((e,i) => {
//               return <tr key={i}>
//                 <td>{e.id}</td>
//                 <td>{e.name}</td>
//                 <td>{e.price}</td>
//                 <td>{e.detail}</td>
//                 <td>{e.quantity}</td>
//                 <td>{e.item}</td>
//                 <td><button onClick={() => handleEdit(e.id)}>Edit</button></td>
//                 <td><button onClick={() => handleDelete(e.id)}>Delete</button></td>
//               </tr>
//             })
//           }
//         </tbody>
//       </table>
//     </div>
//   )
// }




//Styling :

import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function ProductPage() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    detail: "",
    quantity: "",
    item: "",
  })

  const [record , setRecord] = useState([])
  const [editIndex , setEditIndex] = useState(null)

  useEffect(() => {
    fetchData()
  },[record])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if(editIndex == null){
      await axios.post("http://localhost:5000/users" , formData).then((res) => {
        setRecord([...record, formData])
      })
    }
    else{
      await axios.put(`http://localhost:5000/users/${editIndex}` , formData).then((res) => {
        let singleData = record.find((item) => item.id == editIndex)
        singleData.name = formData.name
        singleData.price = formData.price
        singleData.detail = formData.detail
        singleData.quantity = formData.quantity
        singleData.item = formData.item
      })
    }

    setEditIndex(null)
    fetchData()

    setFormData({
      name: "",
      price: "",
      detail: "",
      quantity: "",
      item: "",
    })
  }

  const fetchData = async () => {
    await axios.get("http://localhost:5000/users").then((res) => {
       setRecord(res.data)
    })
  }

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/users/${id}`).then((res) => {
      let newData = record.filter((item) => item.id != id)
      setRecord(newData)
    })
  }

  const handleEdit = (id) => {
    let singleData = record.find((item) => item.id == id)
    setFormData({
      name : singleData.name,
      price : singleData.price,
      detail : singleData.detail,
      quantity : singleData.quantity,
      item : singleData.item
    })
    setEditIndex(id)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-6">

        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          Product Inventory Management System
        </h1>

        {/* FORM */}
        <form  onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <input
            type="text"
            placeholder='Enter your name'
            name='name'
            onChange={handleChange}
            value={formData.name}
            className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="number"
            placeholder='Enter Price'
            name='price'
            onChange={handleChange}
            value={formData.price}
            className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="text"
            placeholder='Enter your detail'
            name='detail'
            onChange={handleChange}
            value={formData.detail}
            className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="number"
            placeholder='Product quantity'
            name='quantity'
            onChange={handleChange}
            value={formData.quantity}
            className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <select
            name="item"
            onChange={handleChange}
            value={formData.item}
            className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option value="" hidden>Select Category</option>
            <option value="dress">Dress</option>
            <option value="sari">Sari</option>
            <option value="top">Top</option>
            <option value="jeans">Jeans</option>
          </select>

          <button
            type='submit'
            className={`text-white font-semibold rounded-lg px-4 py-2 transition 
            ${editIndex 
              ? "bg-yellow-500 hover:bg-yellow-600" 
              : "bg-indigo-600 hover:bg-indigo-700"}`}
          >
            {editIndex ? "Update Data" : "Add Items"}
          </button>
        </form>

        <h1 className='text-center my-5 text-3xl font-medium text-indigo-600'>Items Details</h1>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 rounded-lg overflow-hidden">
            
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="p-2">ID</th>
                <th className="p-2">Name</th>
                <th className="p-2">Price</th>
                <th className="p-2">Detail</th>
                <th className="p-2">Quantity</th>
                <th className="p-2">Items</th>
                <th colSpan={2} className="p-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {
                record.map((e,i) => {
                  return (
                    <tr 
                      key={i}
                      className="text-center border-t hover:bg-gray-50"
                    >
                      <td className="p-2">{e.id}</td>
                      <td className="p-2">{e.name}</td>
                      <td className="p-2">{e.price}</td>
                      <td className="p-2">{e.detail}</td>
                      <td className="p-2">{e.quantity}</td>
                      <td className="p-2">{e.item}</td>

                      <td className="p-2">
                        <button
                          onClick={() => handleEdit(e.id)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg"
                        >
                          Edit
                        </button>
                      </td>

                      <td className="p-2">
                        <button
                          onClick={() => handleDelete(e.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                })
              }
            </tbody>

          </table>
        </div>

      </div>
    </div>
  )
}
