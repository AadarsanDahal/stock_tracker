from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import Column, Integer, String, Float
 
base = declarative_base()  # Create a base class for declarative models

class product(base): 

    __tablename__ = "products"  # Define the table name for the product model

    

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    description = Column(String)
    quantity = Column(Integer)
    price = Column(Float)

 

