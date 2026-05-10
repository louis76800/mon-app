import React, { useState } from 'react';


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    alert('Email: ' + email + ', Mot de passe: ' + password);
    event.preventDefault();
  };    

  return (

    <div className="App">
      <header className="App-header">
        {/* Ouverture du formulaire */}
        <form onSubmit={handleSubmit}>
          {/* Champ email */}
          <label>
              email :
            <input type="email" name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <br />
          {/* Champ mot de passe */}
          <label>
            mot de passe :
            <input type="password" name="password" />
          </label>

          <br />
          {/* Bouton d'envoi du formulaire */}
          <input type="submit" value="Envoyer" />
        </form>
      </header>
    </div>  );
};

export default Login;