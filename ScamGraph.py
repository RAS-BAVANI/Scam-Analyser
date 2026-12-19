from typing import TypedDict,Annotated,Literal
from langchain.chat_models import init_chat_model
from langgraph.graph import StateGraph,START,END
from langgraph.checkpoint.memory import MemorySaver
from dotenv import load_dotenv
from pydantic import BaseModel
load_dotenv(override=True)



memory=MemorySaver()

class ScamState(TypedDict):
    message:str
    risk_level:Literal["low","medium","high"]
    warnings:list
    explanation:str
    recommended_action:str


llm = init_chat_model("google_genai:gemini-3.5-flash-lite")




class scamFormat(BaseModel):
        risk_level:Literal["low","medium","high"]
        warnings:list
        explanation:str
        recommended_action:str

llm_structure=llm.with_structured_output(scamFormat)

def scam_analyse(state:ScamState)->ScamState:
    prompt=f""" Analyse the message for scam indicators Message:{state['message']}"""
    result=llm_structure.invoke(prompt)
    state['risk_level']=result.risk_level
    state['warnings']=result.warnings
    state['explanation']=result.explanation
    state['recommended_action']=result.recommended_action
    return state


builder=StateGraph(ScamState)

builder.add_node('scam_analyse',scam_analyse)

builder.add_edge(START,'scam_analyse')
builder.add_edge('scam_analyse',END)

graph=builder.compile()

# state=graph.invoke({"message":"Your bank account will be blocked. Click the provided link immediately."})
# print(state)
