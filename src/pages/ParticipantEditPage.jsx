
import { useState, useEffect }  from 'react';
import { useParams } from 'react-router-dom';

const ParticipantEditPage = () => {
    const {email} = useParams([])
    
    const [participantData, setParticipantsData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: ''
    });

    const [apiUrl, setApiUrl] = useState(`https://localhost:7192/api/participant/${email}`)
    
    const getParticipants = async () => {
    const res = await fetch(apiUrl)
    const data = await res.json()
    setParticipantsData(data)
    }
    useEffect(() => {
    getParticipants(email)
    }, [])

    const handleSubmit = async (e) => {
    e.preventDefault();
        try {
            const response = await fetch(apiUrl, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(participantData)
            });

            if (!response.ok) throw new Error("Gick inte att spara läraren");
        } 
        catch (err) {
            alert(`Hoppsan: ${err.message}`);
        }
    };


  return (
    <div className="content-container">
        <h3>Uppdatera deltagare</h3>
        <form onSubmit={handleSubmit} className="course-form">

                <div className="form-group">
                    <label htmlFor="firstName">Förnamn</label>
                    <input type="text" id="firstName" value={participantData.firstName} onChange={(e) => setParticipantsData({...participantData, firstName: e.target.value})} placeholder="Ange deltagarens förnamn" required />
                </div>

                <div className="form-group">
                    <label htmlFor="lastName">Efternamn</label>
                    <input type="text" id="lastName" value={participantData.lastName} onChange={(e) => setParticipantsData({...participantData, lastName: e.target.value})} placeholder="Ange deltagarens efternamn" required />
                </div>

                <div className="form-group">
                    <label htmlFor="email">E-postadress</label>
                    <input type="text" id="email" value={participantData.email} onChange={(e) => setParticipantsData({...participantData, email: e.target.value})} placeholder="Ange deltagarens e-postadress" required />
                </div>

                <div className="form-group">
                    <label htmlFor="phoneNumber">Phone Number</label>
                    <input type="text" id="phoneNumber" value={participantData.phoneNumber} onChange={(e) => setParticipantsData({...participantData, phoneNumber: e.target.value})} placeholder="Ange deltagarens telefonnummer" required />
                </div>

                <button type="submit" className="btn-add">Uppdatera deltagaren</button>
            </form>
        
    </div>
  )
}

export default ParticipantEditPage