import { useState } from "react";


function Message(){
    const [count,setCount]=useState(0)
    const [message,setMessage]=useState("")
    const [result,setResult]=useState(null)
    const [load,setLoad]=useState(false)
    const [error,setError]=useState(null)


    function countCharcter(e){
          setCount(e.target.value.length)
          setMessage(e.target.value)
    }

    function clearMessage(){
        setMessage("")
        setCount(0)
        setResult(null)
        setLoad(false)
        setError(null)
    }

    async function analyseMessage(){
        if(!message.trim()){
            alert("Please Enter a Message")
            return;
        }

        setLoad(true)

        try{
            console.log("trying......")
            const response=await fetch("https://scam-analyser.onrender.com/analyse",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    message:message
                })
            });

            if(!response.ok){
                throw new Error("Failed to analyse the message")
            }

            const data=await response.json();
            console.log(data)

            setResult(data)
        }
        catch(error){
            setError(error.message)
        }

        finally{
            setLoad(false)
        }
    }
    return(
        <>
        <div className="outer">
        <div className="container">
        <div className="msg">
          <h2><i className="fa-solid fa-expand"></i> Analyse Your Message</h2>
          <p>Paste the message you received to check its risk level</p>

<div className="msgInp">
<textarea  onChange={(e)=>countCharcter(e)} placeholder="Paste your suspicious message here..." className="text" value={message}/>

</div>
<p>Characters <b>{count}</b></p>

<div className="btn">
    <button className="analyse" onClick={analyseMessage}><i class="fa-solid fa-shield-virus"></i>{load?"Analysing....":"Analyse Message"}</button>
    <button className="clear" onClick={clearMessage}><i class="fa-solid fa-eraser"></i> Clear</button>
</div>
          

        </div>
       
        </div>
        </div>
        {error && <p>{error}</p>}
        {result &&  <div className="analysis">
            <div className="result">
                <div className="header">
                    <h1>
                        Analysis Result
                    </h1>
                    <p>Here's what we found about your message</p>
                </div>
                <div className="discover">

                

                <div>
                    <div className={result.risk_level=="low"?"green":result.risk_level=="medium"?"yellow":"red"}>
                        <h2>Risk Level: <span className={result.risk_level=="low"?"green-res":result.risk_level=="medium"?"yello-res":"red-res"}>{result.risk_level}</span></h2>
                    </div>
                    

                    <div className="warnings">
                        <h2>Warnings</h2>
                        {result.warnings ?   <ul>
                            {
                                result.warnings.map((e,ind)=><li key={ind}>{e}</li>)
                            }

                        </ul> : <p>No warnings</p>}
                       
                    </div>

                    <div className="explanation">
                        <h2>Explanation</h2>
                        <p>{result.explanation}</p>
                    </div>

                    <div className="recommend">
                        <h2>Recommended Action</h2>
                        <p>{result.recommended_action}</p>
                    </div>

                    <div className="again">
                        <button onClick={clearMessage}>Analyse Another Message</button>
                    </div>
                </div>
                </div>
            </div>
            
        </div>}
       
        </>

        
    )
}
export default Message;