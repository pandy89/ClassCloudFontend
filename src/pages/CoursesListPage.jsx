import { useState, useEffect }  from 'react'
import { Link } from 'react-router-dom'

export const CoursesListPage = () => {
    const [courses, setCourses] = useState([])
    const [editingCourse, setEditingCourse] = useState(null)

     const [courseData, setCourseData] = useState({
        courseName: '',
        courseCode: '',
        courseDescription: ''
    });

    const getCourses = async () => {
        const res = await fetch("https://localhost:7192/api/courses")
        const data = await res.json()
        setCourses(data)
    }
    useEffect(() => {
        getCourses()
    }, [])

    const API_URL = "https://localhost:7192/api/courses"

    const handleSubmit = async (e) => {
    e.preventDefault();
        try {
            const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(courseData)
            });

            if (!response.ok) throw new Error("Gick inte att spara kursen");

            setCourseData({ courseCode: '', courseName: '', courseDescription: '' });
            getCourses(); 
        } 
        catch (err) {
            alert(`Hoppsan: ${err.message}`);
        }
    };

    const handleDelete = async (courseCode) =>{
        try{
            const response = await fetch(`${API_URL}/${courseCode}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },            
            });
            getCourses();
        }
        catch (err){
            alert(`Hoppsan: ${err.message}`);
        }
    };


  return (
    <div className="content-container">
        {/* List of courses */}
        <div className="list-section">
            <h3>Alla kurser</h3>
            <ul className="data-list">
                {courses.map((course) => (
                    <li key={course.id} className="data-list-item">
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

        <div>
            <h3>Lägg till ny kurs</h3>
            <form onSubmit={handleSubmit} className="course-form">

                <div className="form-group">
                    <label htmlFor="courseName">Kursens namn</label>
                    <input type="text" id="courseName" value={courseData.courseName} onChange={(e) => setCourseData({...courseData, courseName: e.target.value})} placeholder="Ange kursens namn" required />
                </div>

                <div className="form-group">
                    <label htmlFor="courseCode">Kurskod</label>
                    <input type="text" id="courseCode" value={courseData.courseCode} onChange={(e) => setCourseData({...courseData, courseCode: e.target.value})} placeholder="Ange kurskod, ex. JS-101" required />
                </div>

                <div className="form-group">
                    <label htmlFor="description">Beskrivning</label>
                    <textarea id="description" value={courseData.courseDescription} onChange={(e) => setCourseData({...courseData, courseDescription: e.target.value})} placeholder="Kort beskrivning" rows="3" required></textarea>
                </div>

                <button type="submit" className="btn-add">Lägg till kurs</button>
            </form>
        </div>


        </div>

        









            
    </div>  
    
        
  )
}

export default CoursesListPage