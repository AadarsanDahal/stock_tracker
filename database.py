from sqlalchemy.orm import sessionmaker
from sqlalchemy import create_engine

db_url = "postgresql://postgres:Aadarsan123%21%40%23@localhost:5432/mydatabase"  # Replace with your actual database URL"
engine = create_engine(db_url)
session = sessionmaker(autoflush=False, autocommit=False, bind=engine)


