'use client'

import { TableProps } from '@/types'
import { faSpinner } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

export default function Table({ columns, itens, loading }: TableProps) {
  return (
    <div className="min-w-full border border-gray-300 rounded-[8px] overflow-x-scroll overflow-y-hidden mb-2 relative">
      <table className="min-w-full table-auto">
        <thead>
          <tr className="bg-gray-200">
            {columns.map((col) => (
              <th key={col.attribute} className="text-left p-3">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {itens.map((item) => (
            <tr
              key={item.id}
              className="hover:bg-gray-200 border-b-[1px] border-gray-300"
            >
              {columns.map((col) => (
                <td key={col.attribute} className="p-3">
                  {item[col.attribute]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {loading && (
        <div className="bg-[#ccc6] absolute bottom-0 top-0 left-0 right-0 flex justify-center items-center">
          <FontAwesomeIcon icon={faSpinner} spin className="text-4xl" />
        </div>
      )}
    </div>
  )
}
