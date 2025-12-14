import React, { useEffect } from 'react'
import { getData } from '../context/DataContext'
import { useNavigate } from 'react-router-dom'

const Category = () => {

  const { categoryOnlyData } = getData()
  const navigate = useNavigate()

  // const getUniqueCategory = (data, property) => {
  //   let newVal = data?.map((currEle) => {
  //     return currEle[property]
  //   })
  //   newVal = [...new Set(newVal)]
  //   return newVal
  // }

  // const categoryOnlyData = getUniqueCategory(data, "category")
  // console.log(categoryOnlyData);

  // useEffect(() => {
  //   fetchAllProducts()
  // }, [])

  return (
    <div className=' bg-[#101829]'>
      <div className=' max-w-7xl mx-auto flex gap-4 items-center justify-center md:justify-around py-7 px-4'>
        {
          categoryOnlyData?.map((item, index) => {
            return <div key={index}>
              <button onClick={() => navigate("/category/${item}")} className=' uppercase bg-linear-to-r from-red-600 to-purple-600 text-white px-3 py-1 rounded-md cursor-pointer'>{item}</button>
            </div>
          })
        }
      </div>
    </div>
  )
}

export default Category