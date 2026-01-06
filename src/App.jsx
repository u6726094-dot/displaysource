import { useState } from "react";
import "./App.css";
function App() {
  const [submitted, setSubmitted] = useState(false);
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [hobbies, setHobbies] = useState([]);
  const [role, setRole] = useState("developer");
  const handleHobbyChange = (hobby) => {
    setHobbies((prev) =>
      prev.includes(hobby)
        ? prev.filter((h) => h !== hobby)
        : [...prev, hobby]
    );
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  /* ================= SUBMIT DATA PAGE ================= */
  if (submitted) {
    return (
<div className="container">
<h2>Submit Data</h2>
<p>Username: <span>{username}</span></p>
<p>Firstname: <span>{firstname}</span></p>
<p>Lastname: <span>{lastname}</span></p>
<p>Gender: <span>{gender}</span></p>
<p>Hobbies: <span>{hobbies.join(", ")}</span></p>
<p>Role: <span>{role}</span></p>
<button onClick={() => setSubmitted(false)}>
          Back to form
</button>
</div>
    );
  }
  /* ================= FORM PAGE ================= */
  return (
<form className="container" onSubmit={handleSubmit}>
<div>
<label>Username</label>
<input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
</div>
<div>
<label>Firstname</label>
<input
        type="text"
        value={firstname}
        onChange={(e) => setFirstname(e.target.value)}
      />
</div>
<div>
<label>Lastname</label>
<input
        type="text"
        value={lastname}
        onChange={(e) => setLastname(e.target.value)}
      />
</div>
<div>
<div style={{ marginBottom: 12 }}></div>
<div style={{ fontWeight: 700, marginBottom: 6 }}>Gender</div>
<input
        type="radio"
        name="gender"
        onChange={() => setGender("male")}
      /> Male
<input
        type="radio"
        name="gender"
        onChange={() => setGender("female")}
      /> Female
<input
      type="radio"
      name="gender"
      onChange={() => setGender("other")}
      />other
</div>
<div>
<div style={{ marginBottom: 12 }}></div>
<div style={{ fontWeight: 700, marginBottom: 6 }}>Hobbies</div>
<p>
<input
            type="checkbox"
            onChange={() => handleHobbyChange("music")}
            /> Music
</p>
<p>
<input
            type="checkbox"
            onChange={() => handleHobbyChange("movies")}
            /> Movies
</p>
<p>
<input
            type="checkbox"
            onChange={() => handleHobbyChange("sports")}
            /> Sports
</p>
</div>
<div>
<div style={{ marginBottom: 12 }}></div>
<div style={{ fontWeight: 700, marginBottom: 6 }}>Role</div>
<select value={role} onChange={(e) => setRole(e.target.value)}>
<option value="developer">developer</option>
<option value="admin">admin</option>
<option value="staff">staff</option>
</select>
</div>
<br /><br />
<button type="submit">Submit</button>
</form>
  );
}
export default App;