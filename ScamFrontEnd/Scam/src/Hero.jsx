import shield from "./assets/shield.png";

function Hero(){
    return(
        <div className="hero">
        <div>
            <p>✨AI-Powered Message Risk Detection</p>

           <h1>Think Before You <br/>Trust.Detect Scams<br/>Before They Happen.</h1>
           <h3>Paste any suspicious message and discover whether it could be a scam.</h3>
        </div>

        <div className="image">
            <img src={shield}/>
        </div>
           
        </div>
    )
}

export default Hero;