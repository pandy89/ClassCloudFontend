import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const SessionListPage = () => {
    const [CourseSessions, setCourseSessions] = useState([])
    const [Courses, setCourses] = useState([])
    const [Location, setLocation] = useState([])
    const [editingCourseSession, setEditingCourseSession] = useState(null)

    const [formData, setFormData] = useState({
        courseName: '',
        courseCode: '',
        name: '',
        startDate: '',
        endDate: '',
        maxParticipants: '',
    });

    const APIS_URL = "https://localhost:7192/api/";

    useEffect(() => {
        fetchData ();
    }, []);

    const fetchData = async () => {
        try {
            const [courseSessionRes, courseRes, locationRes] = await Promise.all([
                fetch(`${APIS_URL}course-sessions`),
                fetch(`${APIS_URL}courses`),
                fetch(`${APIS_URL}location`)
        ]);

        if (!courseSessionRes.ok || !courseRes.ok || !locationRes.ok) {
            throw new Error("Gick inte att hämta data");
        }
            setCourseSessions(await courseSessionRes.json());
            setCourses(await courseRes.json());
            setLocation(await locationRes.json());
        } 
        
        catch (err) {
            alert(`Hoppsan: ${err.message}`);
        }        
    };

    const handleDelete = async (id) =>{
        try{
            const response = await fetch(`${APIS_URL}course-sessions/${id}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },            
            });
            if (!response.ok) throw new Error("Gick inte att ta bort kurstillfället");

            fetchData();
        }
        catch (err){
            alert(`Hoppsan: ${err.message}`);
        }
    };

    // Copilot har hjälpt mig att skapa listan för att visa kurstillfällena.
    return (    
        <div className="content-container">
        {/* List of Course Sessions */}
        <div className="list-section">
            <h3>Alla kurstillfällen</h3>
            <ul className="data-list">
            {CourseSessions.map((session) => (
                <li key={session.id} className="data-list-item">
                    <div className="test">
                        {/* Hämta direkt från session.course */}
                        <span className="item-name">{session.course?.courseName}</span>
                        <br />
                        <span className="item-info">Deltagare: {session.maxParticipants}</span>
                    </div>
                    
                    <div className="item-description test">
                        <p className="item-info">
                            {/* Formatera datumet .split('T')[0] */}
                            {session.startDate.split('T')[0]} - {session.endDate.split('T')[0]}
                        </p>
                    </div>

                    <div className="item-description test">
                        {/* Hämta direkt från session.location */}
                        <p className="item-info">{session.location?.name}</p>
                    </div>

                    <div>
                        <Link to={`/courses/${session.course?.courseCode}/edit`}>
                            <button className="btn-edit" onClick={() => setEditingCourseSession(session)}>
                                Redigera kurstillfälle
                            </button>
                        </Link>
                    </div>
                    <div>
                        <button className="btn-delete" onClick={() => handleDelete(session.id)}>
                            Ta bort
                        </button>
                    </div>
                </li>
            ))}
        </ul>
        </div>



        </div>    
  )
}

export default SessionListPage