from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = ["http://localhost:5173"]

app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
        )

@app.get("/")
def read_root():
    return {"message": "Server is up and running."}


@app.post("/submit-login")
def login_data(data: dict):
    return {"login-data": data}


# each submit contains object with list of job(s), address, list of scures clicked (only ones that are clicked), date, 2 times (the time window), provided tools (boolean), email (to send confirmation message) 
@app.post("/submit-booking")
def job_details(details: dict):
    return {"job-details": details}

