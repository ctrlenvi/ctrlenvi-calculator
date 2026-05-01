'use client'

import { useState } from 'react'

export default function Home() {
  const [material, setMaterial] = useState('')
  const [category, setCategory] = useState('')

  const detectCategory = () => {
    const value = material.toLowerCase()

    if (
      value.includes('pet') ||
      value.includes('hdpe') ||
      value.includes('bottle') ||
      value.includes('container')
    ) {
      setCategory('Category I - Rigid Plastic Packaging')
    } else if (
      value.includes('ldpe') ||
      value.includes('bag') ||
      value.includes('film')
    ) {
      setCategory('Category II - Flexible Plastic Packaging')
    } else if (
      value.includes('mlp') ||
      value.includes('laminated') ||
      value.includes('sachet')
    ) {
      setCategory('Category III - Multi-layered Plastic Packaging')
    } else if (
      value.includes('compostable')
    ) {
      setCategory('Category IV - Compostable Plastic Packaging')
    } else {
      setCategory('Unable to identify category')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white p-8 rounded-3xl shadow-lg w-full max-w-xl">

        <h1 className="text-3xl font-bold mb-6">
          Ctrl Envi Category Calculator
        </h1>

        <input
          type="text"
          placeholder="Enter packaging material"
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
          className="w-full border border-gray-300 rounded-2xl p-4"
        />

        <button
          onClick={detectCategory}
          className="w-full bg-green-600 text-white p-4 rounded-2xl mt-4"
        >
          Identify Category
        </button>

        {category && (
          <div className="mt-6 bg-green-50 p-4 rounded-2xl">
            <h2 className="font-semibold">Detected Category</h2>
            <p className="mt-2 text-lg">{category}</p>
          </div>
        )}
      </div>
    </div>
  )
}