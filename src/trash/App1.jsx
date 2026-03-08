import { useState } from 'react';
import Button from './components/Button';
import './components/components-styles.css';


function App() {

  const [isLoggedIn,setIsLoggedIn] = useState(false)

  return (
    <>
      <Button text="Click me" action={() => alert('Click me')}/>
      <Button text="please dont Click me" action={() => alert('Please Dont Click me')}/>

      <br></br>

      
    


     {
        
       /* isLoggedin && <Button text="Cerrar sesión" 
        action={() => 
          {alert("Cerrando Sesión")
          ,setIsLoggedIn(false)} }/>
        
        }

        {
        !isLoggedin && <Button text="Iniciar sesión"
             action={() =>  
          {alert("iniciando Sesión")
          ,setIsLoggedIn(true)} } />*/

      }
    

      {isLoggedIn ? (
        <Button
          text="Cerrar sesion"
          action={() => {
            alert("Cerrando sesion");
            setIsLoggedIn(false);
          }}
          type="primary"
        />
      ) : (
        <Button
          text="Inciar sesion"
          action={() => {
            alert("Iniciando sesion");
            setIsLoggedIn(true);
          }}
          type="primary"
        />
      )}

      {
        isLoggedIn && (
          <>
            <h1>Bienvenido</h1>
            <Button
              text="Hola"
            />
          </>
        )
      }

    </>
  )
}

export default App
