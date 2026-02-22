import React from 'react'
import { useState, useEffect }  from 'react'
import { useParams } from 'react-router-dom';


const CourseEditPage = () => {
    const {courseCode} = useParams();

    const [courseData, setCourseData] = useState({
        courseName: '',
        courseDescription: ''
    });

    const [apiUrl, setApiUrl] = useState(`https://localhost:7192/api/courses/${courseCode}`)

    const getCourse = async () => {
    const res = await fetch(apiUrl)
        const data = await res.json()
        setCourseData(data)
    }
    useEffect(() => {
        getCourse(courseCode)
    }, [])

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
        const response = await fetch(apiUrl, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(courseData)
        });

        if (!response.ok) throw new Error("Gick inte att uppdatera kursen");

        } catch (err) {
        alert(`Hoppsan: ${err.message}`);
        }
    }

  return (
    <div className="content-container">
        <h3>Uppdatera kurs</h3>
        <form onSubmit={handleSubmit} className="course-form">

            <div className="form-group">
                <label htmlFor="courseName">Kursens namn</label>
                <input type="text" id="courseName" value={courseData.courseName} onChange={(e) => setCourseData({...courseData, courseName: e.target.value})} placeholder="Ange kursens namn" required />
            </div>

            <div className="form-group">
                <label htmlFor="description">Beskrivning</label>
                <textarea id="description" value={courseData.courseDescription} onChange={(e) => setCourseData({...courseData, courseDescription: e.target.value})} placeholder="Kort beskrivning" rows="3" required></textarea>
            </div>

            <button type="submit" className="btn-add">Uppdatera kurs</button>
        </form>
    </div>
  )
}

export default CourseEditPage