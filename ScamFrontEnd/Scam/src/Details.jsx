

function Details(){
    return(
        <div className="wrapper">
            <div className="inner">
            <h2>How it Works</h2>
            <p>Three simple steps to evaluate suspicious texts,emails or chat messages.</p>
            <div className="outer">
                <div className="cardOuter">
                    <div className="card">
                        <div className="icons">
                             <i class="fa-solid fa-paste"></i>
                        </div>
                        <h3>1.Paste your message</h3>
                        <p>Copy any questionable SMS,email or social message into the analyse box above.</p>
                    </div>
                    <div className="card">
                        <div className="icons">
                            <i class="fa-solid fa-magnifying-glass-chart"></i>
                        </div>
                        <h3>2.Analyse the message</h3>
                        <p>Our detector scans for phishing links,urgency  tactics,OTP requests,and fake rewards.</p>

                    </div>
                    <div className="card">
                        <div className="icons">
                            <i class="fa-solid fa-user-shield"></i>
                        </div>
                        <h3>3.View risk level & actions</h3>
                        <p>Review the risk indicator,specific warnings detected,and practical next steps.</p>
                    </div>

                </div>
                
            </div>
             <p className="info"><i class="fa-solid fa-circle-exclamation"></i>This tool provides an indicate risk assessment.It cannot guarantee that a message is safe or fraudulent.</p>
            </div>

        </div>
    )
}

export default Details