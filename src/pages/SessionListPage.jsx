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

    const handleSubmit = async (e) => {
    e.preventDefault();
        try {
            const response = await fetch(`${APIS_URL}course-sessions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
            });

            if (!response.ok) throw new Error("Gick inte att spara kurstillfället");

            setFormData({ courseName: '', courseCode: '', name: '', startDate: '', endDate: '', maxParticipants: '' });
            fetchData(); 
        } 
        catch (err) {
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

                    {/* Edit button */}
                    <div>
                        <Link to={`/courses/${session.course?.courseCode}/edit`}>
                            <button className="btn-edit" onClick={() => setEditingCourseSession(session)}>
                                Redigera kurstillfälle
                            </button>
                        </Link>
                    </div>
                    {/* Delete btn*/}
                    <div>
                        <button className="btn-delete" onClick={() => handleDelete(session.id)}>
                            Ta bort
                        </button>
                    </div>
                </li>
            ))}
        </ul>

        <div>
              <h3>Lägg till nytt kurstillfälle</h3>
                <form onSubmit={handleSubmit} className="course-form">
                    {/* 
                    Dropdown för att välja kurs
                    Datumväljare för start och slutdatum
                    Input för max antal deltagare
                    Dropdown för att välja plats */
                    }
                    <div className="form-group">
                        <label htmlFor="courseName">Kurs</label>
                        <select id="courseName" value={formData.courseName} onChange={(e) => setFormData({...formData, courseName: e.target.value})} required >
                            <option value="">Välj en kurs</option>
                            {Courses.map(c => (
                                <option key={c.id} value={c.id}>{c.courseCode} - {c.courseName}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="startDate">Startdatum</label>
                        <input type="date" id="startDate" value={formData.startDate} onChange={(e) => setFormData({...formData, startDate: e.target.value})} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="endDate">Slutdatum</label>
                        <input type="date" id="endDate" value={formData.endDate} onChange={(e) => setFormData({...formData, endDate: e.target.value})} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="maxParticipants">Max antal deltagare</label>
                        <input type="number" id="maxParticipants" value={formData.maxParticipants} onChange={(e) => setFormData({...formData, maxParticipants: e.target.value})} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="location">Plats</label>
                        <select id="location" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required >
                            <option value="">Välj en plats</option>
                            {Location.map(l => (
                                <option key={l.id} value={l.id}>{l.name}</option>
                            ))}
                        </select>
                    </div>

                    <button type="submit" className="btn-add">Lägg till nytt kurstillfälle</button>
                </form>
            </div>


        </div>



        </div>    
  )
}

export default SessionListPage