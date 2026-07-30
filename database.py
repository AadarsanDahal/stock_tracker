from pathlib import Path
import os

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker


def load_dotenv_file() -> None:
	env_path = Path(__file__).with_name(".env")
	if not env_path.exists():
		return

	for raw_line in env_path.read_text(encoding="utf-8").splitlines():
		line = raw_line.strip()
		if not line or line.startswith("#") or "=" not in line:
			continue

		key, value = line.split("=", 1)
		key = key.strip()
		value = value.strip().strip('"').strip("'")
		os.environ.setdefault(key, value)


load_dotenv_file()

db_url = os.getenv("DATABASE_URL")
if not db_url:
	raise RuntimeError("DATABASE_URL is not set. Add it to .env or environment variables.")

engine = create_engine(db_url)
session = sessionmaker(autoflush=False, autocommit=False, bind=engine)


