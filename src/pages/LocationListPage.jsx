import { useState, useEffect} from 'react'
import { Link } from 'react-router-dom'

const LocationListPage = () => {

    const [location, setLocation] = useState([])
    const [editingLocation, setEditingLocation] = useState(null)
  
    const [locationData, setLocationsData] = useState({
      name: '',
    });
    
    const getLocations = async () => {
      const res = await fetch("https://localhost:7192/api/location")
      const data = await res.json()
      setLocation(data)
    }
    useEffect(() => {
      getLocations()
    }, [])
  
    const API_URL = "https://localhost:7192/api/location"
  
    const handleSubmit = async (e) => {
      e.preventDefault();
          try {
              const response = await fetch(API_URL, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(locationData)
              });
  
              if (!response.ok) throw new Error("Gick inte att spara platsen");
  
              setLocationsData({ name: '' });
              getLocations(); 
          } 
          catch (err) {
              alert(`Hoppsan: ${err.message}`);
          }
      };
  
    const handleDelete = async (name) =>{
          try{
              const response = await fetch(`${API_URL}/${name}`, {
                  method: 'DELETE',
                  headers: { 'Content-Type': 'application/json' },            
              });
              getLocations();
          }
          catch (err){
              alert(`Hoppsan: ${err.message}`);
          }
      };


  return (
    <div className="content-container">
        {/* List of Locations */}
        <div className="list-section">
            <h3>Alla platser</h3>
            <ul className="data-list">
                {location.map((location) => (
                    <li key={location.id} className="data-list-item">
                        <div className="test">
                            <span className="item-name">{location.name}</span>   
                        </div>                      

                        {/* Edit btn */}
                        <div>
                            <Link to={`/location/${location.name}/edit`}>
                                <button className="btn-edit" onClick={() => setEditingLocation(location)} title="Redigera plats">Redigera plats</button>
                            </Link>
                        </div>
                        {/* Delete btn*/}
                        <div>
                            <button className="btn-delete" onClick={() => handleDelete(location.name)}>Ta bort</button>
                        </div>
                    </li>
                ))}
            </ul>

            <div>
              <h3>Lägg till ny plats</h3>
                <form onSubmit={handleSubmit} className="course-form">

                    <div className="form-group">
                        <label htmlFor="name">Namm</label>
                        <input type="text" id="name" value={locationData.name} onChange={(e) => setLocationsData({...locationData, name: e.target.value})} placeholder="Ange platsens namn" required />
                    </div>

                    <button type="submit" className="btn-add">Lägg till plats</button>
                </form>
            </div>

        </div>
      </div> 
  )
}

export default LocationListPage