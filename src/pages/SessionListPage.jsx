import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'

const SessionListPage = () => {
  const [sessions, setSessions] = useState([])

  const [sessionData, setSessionData] = useState({
    sessionName: '',
    sessionStartDate: '',
    sessionEndDate: '',
    courseCode: ''
  });

  const getSessions = async () => {
    const res = await fetch("https://localhost:7192/api/sessions")
    const data = await res.json()
    setSessions(data)
  }

  useEffect(() => {
    getSessions()
  }, [])


  return (    
      <div className="content-container">
        {/* List of Course Sessions */}
        <div className="list-section">
            <h3>Alla kurstillfällen</h3>
            <ul className="data-list">
                {sessions.map((session) => (
                    <li key={session.id} className="data-list-item">
                        <div className="test">
                            <span className="item-name">{course.courseName}</span>
                            <br />
                            <span className="item-info">{course.courseCode}</span>
                        </div>
                        <div className="item-description test">
                            <p className="item-info">{course.courseDescription}</p>
                        </div>

                        {/* Edit button */}
                        <div>
                            <Link to={`/courses/${course.courseCode}/edit`}>
                                <button className="btn-edit" onClick={() => setEditingCourse(course)} title="Redigera kurs">Redigera kurs</button>
                            </Link>
                        </div>
                        {/* Delete btn*/}
                        <div>
                            <button className="btn-delete" onClick={() => handleDelete(course.courseCode)}>Ta bort</button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
      </div>    
  )
}

export default SessionListPage