import { useState } from "react"
import "./App.css"

function App(){
  const [hisob, setHisob] = useState("")
  const [odamlar, setOdamlar] = useState("")
  const [foiz, setFoiz] = useState(0)

  let xizmatHaqi = 0
  let jami = 0

  if(odamlar > 0){
    xizmatHaqi = (hisob * foiz) / odamlar
    jami = (hisob / odamlar) + xizmatHaqi
  }

  function resetQil(){
    setHisob("")
    setOdamlar("")
    setFoiz(0)
  }

  return(
    <div className="box">
      <h1>SPLI <br/> TTER</h1>
      <div className="card">
        <div className="chap">
          <label>Hisob</label>
          <input 
            type="number" 
            value={hisob} 
            onChange={e=>setHisob(Number(e.target.value))} 
          />

          <label>Foiz tanla</label>
          <div className="foizlar">
            <button onClick={()=>setFoiz(0.05)}>5%</button>
            <button onClick={()=>setFoiz(0.1)}>10%</button>
            <button onClick={()=>setFoiz(0.15)}>15%</button>
            <button onClick={()=>setFoiz(0.25)}>25%</button>
            <button onClick={()=>setFoiz(0.5)}>50%</button>
            <input 
              type="number" 
              onChange={e=>setFoiz(Number(e.target.value)/100)} 
              placeholder="Custom"
            />
          </div>

          <label>Odamlar soni {odamlar===0 && <span style={{color:"red"}}>Nol bo‘lmaydi</span>}</label>
          <input 
            type="number" 
            value={odamlar} 
            onChange={e=>setOdamlar(Number(e.target.value))}
          />
        </div>

        <div className="ong">
          <p>Xizmat haqi / odam</p>
          <h2>${xizmatHaqi.toFixed(2)}</h2>
          <p>Jami / odam</p>
          <h2>${jami.toFixed(2)}</h2>
          <button onClick={resetQil}>RESET</button>
        </div>
      </div>
    </div>
  )
}
export default App
