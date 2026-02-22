import { useState, useEffect }  from 'react';
import { useParams } from 'react-router-dom';

const LocationEditPage = () => {
    const {name} = useParams([])
    
    const [locationData, setLocationsData] = useState({
    name: '',
    });

    const [apiUrl, setApiUrl] = useState(`https://localhost:7192/api/location/${name}`)
    
    const getLocations = async () => {
    const res = await fetch(apiUrl)
    const data = await res.json()
    setLocationsData(data)
    }
    useEffect(() => {
    getLocations(name)
    }, [])

    const handleSubmit = async (e) => {
    e.preventDefault();
        try {
            const response = await fetch(apiUrl, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(locationData)
            });

            if (!response.ok) throw new Error("Gick inte att spara platsen");
        } 
        catch (err) {
            alert(`Hoppsan: ${err.message}`);
        }
    };

  return (
    <div className="content-container">
        <h3>Uppdatera platsen</h3>
        <form onSubmit={handleSubmit} className="course-form">

                <div className="form-group">
                        <label htmlFor="name">Namm</label>
                        <input type="text" id="name" value={locationData.name} onChange={(e) => setLocationsData({...locationData, name: e.target.value})} placeholder="Ange platsens namn" required />
                    </div>

                    <button type="submit" className="btn-add">Uppdatera plats</button>
            </form>
    </div>
  )
}

export default LocationEditPage