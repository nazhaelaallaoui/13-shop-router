import axios from 'axios';
import { useEffect, useState } from 'react';

function DetailUser() {
  const [users, setUsers] = useState({});
  const [id, setId] = useState(1);
  const [address, setAddress] = useState();

  useEffect(() => {
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        setAddress(res.data.address);
        setUsers(res.data);
      })
      .catch(() => setUsers({}));
  }, [id]);

  return (
    <div>
      <h3>Liste des utilisateurs avec Axios</h3>
      <div className="container mt-4">
        <label>
          Donner l'ID :
          <input type='text' value={id} onChange={(u) => setId(u.target.value)} />
        </label>
        <br/>
        {users && address && users.id ? (
          <div key={users.id} className="p-3 m-4 rounded"
               style={{ backgroundColor: "#ffdb8dff", maxWidth: "400px"}}>
            <p className="mb-1"><strong>Nom:</strong> {users.name} ({users.username})</p>
            <p className="mb-1"><strong>Email:</strong> {users.email}</p>
            <p className="mb-1"><strong>Téléphone:</strong> {users.phone}</p>
            <p className="mb-1"><strong>Site web:</strong> {users.website}</p>
            <p className="mb-0">
              <strong>Rue:</strong> {address.street}<br/>
              <strong>Ville:</strong> {address.city}<br/>
              <strong>Zipcode:</strong> {address.zipcode}
            </p>
          </div>
        ) : 'Choisir un ID valide !!!!!'}
      </div>
    </div>
  );
}

export default DetailUser;
