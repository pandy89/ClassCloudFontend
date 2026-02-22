import { useState, useEffect} from 'react'
import { Link } from 'react-router-dom'

const ParticipantListPage = () => {

  const [participant, setParticipant] = useState([])
  const [editingParticipant, setEditingParticipant] = useState(null)

  const [participantData, setParticipantsData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: ''
  });
  
  const getParticipants = async () => {
    const res = await fetch("https://localhost:7192/api/participant")
    const data = await res.json()
    setParticipant(data)
  }
  useEffect(() => {
    getParticipants()
  }, [])

  const API_URL = "https://localhost:7192/api/participant"

  const handleSubmit = async (e) => {
    e.preventDefault();
        try {
            const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(participantData)
            });

            if (!response.ok) throw new Error("Gick inte att spara deltagaren");

            setParticipantsData({ firstName: '', lastName: '', email: '', phoneNumber: '' });
            getParticipants(); 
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
            getParticipants();
        }
        catch (err){
            alert(`Hoppsan: ${err.message}`);
        }
    };

  return (
    <div className="content-container">
        {/* List of Participants */}
        <div className="list-section">
            <h3>Alla deltagare</h3>
            <ul className="data-list">
                {participant.map((participant) => (
                    <li key={participant.id} className="data-list-item">
                        <div className="test">
                            <span className="item-name">{participant.firstName} {participant.lastName}</span>
                            <br />
                            <span className="item-info">{participant.phoneNumber}</span>
                        </div>
                        <div className="item-description test">
                            <p className="item-name">{participant.email}</p>
                        </div>

                        {/* Edit button */}
                        <div>
                            <Link to={`/participant/${participant.email}/edit`}>
                                <button className="btn-edit" onClick={() => setEditingParticipant(participant)} title="Redigera lärare">Redigera deltagare</button>
                            </Link>
                        </div>
                        {/* Delete btn*/}
                        <div>
                            <button className="btn-delete" onClick={() => handleDelete(participant.email)}>Ta bort</button>
                        </div>
                    </li>
                ))}
            </ul>
                
          <div>
              <h3>Lägg till ny deltagare</h3>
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
                        <label htmlFor="email">E-mail</label>
                        <input type="text" id="email" value={participantData.expertise} onChange={(e) => setParticipantsData({...participantData, expertise: e.target.value})} placeholder="Ange deltagarens expertise" required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="phoneNumber">Phone Number</label>
                        <input type="text" id="phoneNumber" value={participantData.phoneNumber} onChange={(e) => setParticipantsData({...participantData, phoneNumber: e.target.value})} placeholder="Ange deltagarens e-postadress" required />
                    </div>

                    <button type="submit" className="btn-add">Lägg till deltagare</button>
                </form>
            </div>
        </div>
      </div> 
  )
}

export default ParticipantListPage