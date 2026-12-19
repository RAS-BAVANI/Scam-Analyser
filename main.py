from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from ScamGraph import graph


app=FastAPI()




app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

class ScamRequest(BaseModel):
    message:str

@app.post("/analyse")
def analyse(data:ScamRequest):

    result=graph.invoke({
        "message":data.message
    })

    return result