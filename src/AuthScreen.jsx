import { useState } from "react";
import { useAuth } from "./AuthContext";

export default function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  async function handleSubmit() {
    setError(""); setSuccess(""); setLoading(true);
    try {
      if (mode === "login") {
        await signIn(email, password);
      } else {
        if (!username.trim()) { setError("Username obbligatorio"); setLoading(false); return; }
        await signUp(email, password, username.trim());
        setSuccess("Registrazione completata! Controlla la mail.");
      }
    } catch (e) {
      setError(e.message || "Errore. Riprova.");
    }
    setLoading(false);
  }

  return (
    <div style={{minHeight:"100vh",background:"#07030f",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"sans-serif",padding:"20px"}}>
      <div style={{position:"fixed",inset:0,pointerEvents:"none",background:"radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.25) 0%, transparent 60%)"}} />
      <div style={{width:"100%",maxWidth:400,background:"rgba(18,10,35,0.95)",border:"1px solid rgba(139,92,246,0.2)",borderRadius:24,padding:32,position:"relative",zIndex:10,boxShadow:"0 0 80px rgba(139,92,246,0.15)"}}>
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{fontSize:32,fontWeight:900,letterSpacing:6,background:"linear-gradient(90deg,#a855f7,#22d3ee)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>NEXUS</div>
          <div style={{color:"rgba(255,255,255,0.4)",fontSize:13,marginTop:4}}>{mode==="login" ? "Bentornato" : "Crea il tuo account"}</div>
        </div>
        <div style={{display:"flex",gap:8,marginBottom:24,background:"rgba(255,255,255,0.05)",borderRadius:12,padding:4}}>
          {["login","register"].map(m=>(
            <button key={m} onClick={()=>{setMode(m);setError("");setSuccess("");}}
              style={{flex:1,padding:"8px 0",borderRadius:9,border:"none",cursor:"pointer",fontSize:13,fontWeight:600,background:mode===m?"linear-gradient(135deg,#7b2fff,#a855f7)":"transparent",color:mode===m?"white":"rgba(255,255,255,0.4)"}}>
              {m==="login"?"Accedi":"Registrati"}
            </button>
          ))}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {mode==="register"&&<input placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} style={inp}/>}
          <input placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} style={inp}/>
          <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleSubmit()} style={inp}/>
        </div>
        {error&&<div style={{marginTop:12,padding:"10px 14px",background:"rgba(255,60,60,0.1)",border:"1px solid rgba(255,60,60,0.25)",borderRadius:10,color:"#ff6b6b",fontSize:13}}>{error}</div>}
        {success&&<div style={{marginTop:12,padding:"10px 14px",background:"rgba(0,255,150,0.08)",border:"1px solid rgba(0,255,150,0.2)",borderRadius:10,color:"#00ffb2",fontSize:13}}>{success}</div>}
        <button onClick={handleSubmit} disabled={loading}
          style={{width:"100%",marginTop:20,padding:"13px 0",background:loading?"rgba(123,47,255,0.4)":"linear-gradient(135deg,#7b2fff,#a855f7)",border:"none",borderRadius:14,color:"white",fontSize:15,fontWeight:700,cursor:loading?"not-allowed":"pointer",boxShadow:loading?"none":"0 4px 24px rgba(123,47,255,0.4)"}}>
          {loading?"...":mode==="login"?"Accedi":"Crea Account"}
        </button>
        <div style={{marginTop:16,textAlign:"center",fontSize:11,color:"rgba(255,255,255,0.25)"}}>Crittografia E2E · Zero tracking</div>
      </div>
    </div>
  );
}

const inp={padding:"12px 16px",background:"rgba(255,255,255,0.05)",border:"1px solid rgba(139,92,246,0.2)",borderRadius:12,color:"white",fontSize:14,outline:"none",width:"100%",fontFamily:"sans-serif"};