from pydantic import BaseModel

class product(BaseModel): 
    id: int | None = None
    name: str
    description: str
    quantity: int
    price: float

 


