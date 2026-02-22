import React from 'react'
import { useState, useEffect }  from 'react';
import { useParams } from 'react-router-dom';

const TeacherEditPage = () => {
      const {email} = useParams([])
    
      const [teacherData, setTeachersData] = useState({
        firstName: '',
        lastName: '',
        expertise: '',
        email: ''
      });

      const [apiUrl, setApiUrl] = useState(`https://localhost:7192/api/teacher/${email}`)
      
      const getTeachers = async () => {
        const res = await fetch(apiUrl)
        const data = await res.json()
        setTeachersData(data)
      }
      useEffect(() => {
        getTeachers(email)
      }, [])
    
      const handleSubmit = async (e) => {
        e.preventDefault();
            try {
                const response = await fetch(apiUrl, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(teacherData)
                });
    
                if (!response.ok) throw new Error("Gick inte att spara läraren");
            } 
            catch (err) {
                alert(`Hoppsan: ${err.message}`);
            }
        };


  return (
    <div><div className="content-container">
        <h3>Uppdatera lärare</h3>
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

                <button type="submit" className="btn-add">Uppdatera lärare</button>
            </form>
        
    </div></div>
  )
}

export default TeacherEditPage