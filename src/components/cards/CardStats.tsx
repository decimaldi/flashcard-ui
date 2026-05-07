import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

interface CardStatsProps {
  correct: number
  incorrect: number
  due: number
  total: number
}

export default function CardStats({ correct, incorrect, due, total }: CardStatsProps) {
  const data = [
    { name: 'Corretos', value: correct, color: '#22c55e' },
    { name: 'Incorreto', value: incorrect, color: '#ef4444' },
    { name: 'Para revisão', value: due, color: '#f59e0b' },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-green-50 rounded-xl p-4 text-center">
        <p className="text-3xl font-bold text-green-600">{correct}</p>
        <p className="text-sm text-green-700">Corretos</p>
      </div>

      <div className="bg-red-50 rounded-xl p-4 text-center">
        <p className="text-3xl font-bold text-red-600">{incorrect}</p>
        <p className="text-sm text-red-700">Incisos</p>
      </div>

      <div className="bg-amber-50 rounded-xl p-4 text-center">
        <p className="text-3xl font-bold text-amber-600">{due}</p>
        <p className="text-sm text-amber-700">Para revisão</p>
      </div>

      {total > 0 && (
        <div className="bg-blue-50 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-blue-600">{total}</p>
          <p className="text-sm text-blue-700">Total</p>
        </div>
      )}

      <div className="bg-purple-50 rounded-xl p-4 text-center col-span-1 md:col-span-3">
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
