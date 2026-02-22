import { useEffect, useMemo, useState } from "react"

const Table = ({ endpoint }) => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchData = async () => {
        try {
        setLoading(true)
        setError(null)

        const response = await fetch(endpoint)
        if (!response.ok) {
            throw new Error("Failed to fetch data")
        }

        const result = await response.json()
        setData(Array.isArray(result) ? result : [])
        } catch (err) {
        setError(err.message)
        } finally {
        setLoading(false)
        }
    };

    useEffect(() => {
        if (endpoint) {
        fetchData()
        }
    }, [endpoint])

    const columns = useMemo(() => {
        if (!data.length) return []
        return Object.keys(data[0])
    }, [data])

  return (
    <>
    <div>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {columns.map((column) => (
                <td key={column}>{String(row[column] ?? "")}</td>
              ))}
            </tr>
          ))}
          {!loading && data.length === 0 && (
            <tr>
              <td colSpan={columns.length || 1}>Ingen data tillgänglig</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
    </>
  )
}

export default Table