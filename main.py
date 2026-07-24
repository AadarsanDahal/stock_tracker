from fastapi import Depends, FastAPI
from models import product
from database import session,engine
import database_models
from database_models import Product 
from sqlalchemy.orm import Session




app = FastAPI() # Create a FastAPI instance


database_models.base.metadata.create_all(bind=engine)  # Create the database tables based on the defined models


#GET : Read
#Post : Create 
#put : Update
#Delete : Delete

products_list = [

product(id=1, name="Product 1", description="Description of Product 1", quantity=10, price=9.99),
product(id=2, name="Product 2", description="Description of Product 2", quantity=5, price=19.99),
product(id=3, name="Product 3", description="Description of Product 3", quantity=15, price=29.99)

] #List to store products


def get_db_session():  #Define a function to get a database session
    db = session()  # Create a new database session
    try:
        yield db  # Yield the session for use in the route handlers
    finally:
        db.close()  # Close the session after use

def init_db(): #Define a function to initialize the database with sample products
    db = session()  


    count = db.query(database_models.Product).count()  # Check the count of products in the database;
    if count == 0:
        for product in products_list:
            db.add(database_models.Product(**product.model_dump()))  # Add each product to the database
        db.commit()
        count += 1
    
    db.commit()


init_db()  # Call the init_db function to initialize the database with sample products



def greet(): #Define a function to return a greeting message
    return "Hello,Welcome to the stock tracker app!"

def products(): #Define a function to return a list of products
    return products_list 

def error_404(): #Define a function to return a 404 error message
    return "Product not found"


@app.get("/")   #GET  / -- home page ma 
def read_root():
    return greet()

@app.get("/Products")  #GET /products -- list all products
def list_products(db:Session =Depends(get_db_session)):  
    db_products = db.query(database_models.Product).all()  
    return db_products


@app.get("/products/{product_id}")  
def get_product_by_id(product_id: int, db:Session =Depends(get_db_session)): #Define a function to get a product by its ID
    db_product = db.query(database_models.Product).filter(database_models.Product.id == product_id).first()  
    return db_product if db_product else error_404()  # Return the product if found, otherwise return a 404 error message


@app.get("/products/by-name/{product_name}")  #GET /products/by-name/{product_name} -- get a product by its name
def get_product_by_name(product_name: str, db:Session =Depends(get_db_session)):
    db_product =db.query(database_models.Product).filter(database_models.Product.name == product_name).first() 
    return db_product if db_product else error_404()  



@app.post("/products")  #POST /products -- create a new product
def create_product(product: product ,db:Session =Depends(get_db_session)):
    db.add(database_models.Product(**product.model_dump()))
    db.commit()
    return product


#updating a product
@app.put("/products/{product_id}")  #PUT /products/{product_id} -- update a product by its ID
def update_product(product_id: int, updated_product: product):
    for i in range(len(products_list)):
        if products_list[i].id == product_id:
            products_list[i] = updated_product
            return updated_product
    return error_404()


#delete a procudt 
@app.delete("/products/{product_id}")  #DELETE /products/{product_id} -- delete a product by its ID
def delete_product(product_id: int):
    for i in range (len(products_list)):
        if products_list[i].id == product_id:
            deleted_product = products_list.pop(i)
            return deleted_product
    return error_404()



