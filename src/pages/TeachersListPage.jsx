import { useState, useEffect} from 'react'
import { Link } from 'react-router-dom'

const TeachersListPage = () => {
  const [teachers, setTeachers] = useState([])
  const [editingTeacher, setEditingTeacher] = useState(null)

  const [teacherData, setTeachersData] = useState({
    firstName: '',
    lastName: '',
    expertise: '',
    email: ''
  });
  
  const getTeachers = async () => {
    const res = await fetch("https://localhost:7192/api/teacher")
    const data = await res.json()
    setTeachers(data)
  }
  useEffect(() => {
    getTeachers()
  }, [])

  const API_URL = "https://localhost:7192/api/teacher"

  const handleSubmit = async (e) => {
    e.preventDefault();
        try {
            const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(teacherData)
            });

            if (!response.ok) throw new Error("Gick inte att spara läraren");

            setTeachersData({ firstName: '', lastName: '', expertise: '', email: '' });
            getTeachers(); 
        } 
        catch (err) {
            alert(`Hoppsan: ${err.message}`);
        }
    };

  const handleDelete = async (email) =>{
        try{
            const response = await fetch(`${API_URL}/${email}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },            
            });
            getTeachers();
        }
        catch (err){
            alert(`Hoppsan: ${err.message}`);
        }
    };

  return (
    <div className="content-container">
        {/* List of Teachers */}
        <div className="list-section">
            <h3>Alla lärare</h3>
            <ul className="data-list">
                {teachers.map((teacher) => (
                    <li key={teacher.id} className="data-list-item">
                        <div className="test">
                            <span className="item-name">{teacher.firstName} {teacher.lastName}</span>
                            <br />
                            <span className="item-info">{teacher.expertise}</span>
                        </div>
                        <div className="item-description test">
                            <p className="item-name">{teacher.email}</p>
                        </div>

                        {/* Edit button */}
                        <div>
                            <Link to={`/teacher/${teacher.email}/edit`}>
                                <button className="btn-edit" onClick={() => setEditingTeacher(teacher)} title="Redigera lärare">Redigera Lärare</button>
                            </Link>
                        </div>
                        {/* Delete btn*/}
                        <div>
                            <button className="btn-delete" onClick={() => handleDelete(teacher.email)}>Ta bort</button>
                        </div>
                    </li>
                ))}
            </ul>
            

            <div>
              <h3>Lägg till ny lärare</h3>
                <form onSubmit={handleSubmit} className="course-form">

                    <div className="form-group">
                        <label htmlFor="firstName">Förnamn</label>
                        <input type="text" id="firstName" value={teacherData.firstName} onChange={(e) => setTeachersData({...teacherData, firstName: e.target.value})} placeholder="Ange lärarens förnamn" required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="lastName">Efternamn</label>
                        <input type="text" id="lastName" value={teacherData.lastName} onChange={(e) => setTeachersData({...teacherData, lastName: e.target.value})} placeholder="Ange lärarens efternamn" required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="expertise">Expertise</label>
                        <input type="text" id="expertise" value={teacherData.expertise} onChange={(e) => setTeachersData({...teacherData, expertise: e.target.value})} placeholder="Ange lärarens expertise" required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">E-mail</label>
                        <input type="text" id="email" value={teacherData.email} onChange={(e) => setTeachersData({...teacherData, email: e.target.value})} placeholder="Ange lärarens e-postadress" required />
                    </div>

                    <button type="submit" className="btn-add">Lägg till lärare</button>
                </form>
            </div>
        </div>
      </div> 
  )
}

export default TeachersListPage