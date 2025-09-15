import json
import psycopg2
from shared.config import DB_CONFIG
from shared.logger import logger
from datetime import datetime

def get_db_connection():
    try:
        conn = psycopg2.connect(**DB_CONFIG)
        logger.info("Connection established")
        return conn
    except Exception as e:
        logger.error(f"Database connection failed: {e}")
        raise Exception("Database connection error")
    
def create_application(application_name: str, user_id: str):
    query = """
    INSERT INTO applications (user_id, application_name)
    VALUES (%s, %s)
    RETURNING application_id;
    """

    try:
        conn = get_db_connection()
        with conn.cursor() as cursor:
            cursor.execute(query, (user_id, application_name,))
            application_id = cursor.fetchone()[0]
            conn.commit()
            return application_id
    except Exception as e:
        raise RuntimeError(f"Database query failed: {str(e)}")
    finally:
        if conn:
            conn.close()

def set_application_submitted(application_id: str):
    query = """
    UPDATE applications
    SET status = 'submitted', submitted_at = CURRENT_TIMESTAMP
    WHERE application_id = %s
    """
    try:
        conn = get_db_connection()
        with conn.cursor() as cursor:
            cursor.execute(query, (application_id, ))
            conn.commit()
    except Exception as e:
        raise RuntimeError(f"Database query failed: {str(e)}")
    finally:
        if conn:
            conn.close()

def set_application_cancelled(application_id: str):
    query = """
    UPDATE applications
    SET status = 'cancelled', cancelled_at = CURRENT_TIMESTAMP
    WHERE application_id = %s
    """
    try:
        conn = get_db_connection()
        with conn.cursor() as cursor:
            cursor.execute(query, (application_id, ))
            conn.commit()
    except Exception as e:
        raise RuntimeError(f"Database query failed: {str(e)}")
    finally:
        if conn:
            conn.close()

def update_application_step_number(application_id: str, step_number: int):
    query = """
    UPDATE applications
    SET current_step = %s
    WHERE application_id = %s
    """
    try:
        conn = get_db_connection()
        with conn.cursor() as cursor:
            cursor.execute(query, (step_number, application_id, ))
            conn.commit()
    except Exception as e:
        raise RuntimeError(f"Database query failed: {str(e)}")
    finally:
        if conn:
            conn.close()

def fetch_application_metadata_list(user_id: str):
    """
    Query application metadata from the database.
    Returns:
        List[Dict]: A list of application metadata dictionaries.
    """
    query = """
    SELECT
        application_id,
        application_name,
        status,
        current_step,
        created_at,
        updated_at,
        submitted_at,
        cancelled_at
    FROM applications
    WHERE applications.user_id = %s
    ORDER BY created_at DESC;
    """
    try:
        conn = get_db_connection()
        with conn.cursor() as cursor:
            cursor.execute(query, (user_id,))
            applications = cursor.fetchall()
            application_list = [
                {
                    "id": str(row[0]),
                    "application_name": row[1],
                    "status": row[2],
                    "current_step": row[3],
                    "created_at": str(row[4]),
                    "updated_at": str(row[5]),
                    "submitted_at": str(row[6]),
                    "cancelled_at": str(row[7])
                }
                for row in applications
            ]
            return application_list
    except Exception as e:
        raise RuntimeError(f"Database query failed: {str(e)}")
    finally:
        if conn:
            conn.close()

def fetch_application_data(application_id: str):
    query = """
        SELECT
            application_id,
            user_id,
            application_name,
            status,
            current_step,
            created_at,
            updated_at,
            submitted_at,
            cancelled_at
        FROM applications
        WHERE application_id = %s;
        """
    try:
        conn = get_db_connection()
        with conn.cursor() as cursor:
            cursor.execute(query, (application_id,))
            application = cursor.fetchone()
            application_data = {
                    "id": str(application[0]),
                    "user_id": application[1],
                    "application_name": application[2],
                    "status": application[3],
                    "current_step": application[4],
                    "created_at": str(application[5]),
                    "updated_at": str(application[6]),
                    "submitted_at": str(application[7]),
                    "cancelled_at": str(application[8])
                }
            return application_data
    except Exception as e:
        raise RuntimeError(f"Database query failed: {str(e)}")
    finally:
        if conn:
            conn.close()

# Function to fetch step data for the given application_id
def fetch_step_data(application_id: str):
    try:
        conn = get_db_connection()
        with conn.cursor() as cursor:
            query = """
                SELECT step_id, step_number, data, completed, updated_at
                FROM step_data
                WHERE application_id = %s
                ORDER BY step_number;
            """
            cursor.execute(query, (application_id,))
            steps = cursor.fetchall()
            steps_data = [
                {
                    "id": str(row[0]),
                    "step_number":  row[1],
                    "data": row[2],
                    "completed": row[3],
                    "updated_at": str(row[4])
                }
                for row in steps
            ]
        conn.close()
        return steps_data
    except Exception as e:
        logger.error(f"Error fetching step data: {e}")
        return []

def update_step_data(application_id, step_number, step_data):
    try:
        conn = get_db_connection()
        with conn.cursor() as cursor:
            # Check if step data already exists for this application and step
            cursor.execute("""
                SELECT step_id FROM step_data WHERE application_id = %s AND step_number = %s;
            """, (application_id, step_number))
            existing_step = cursor.fetchone()

            # If step data exists, update it, otherwise insert a new record
            if existing_step:
                # Update existing step data
                cursor.execute("""
                    UPDATE step_data
                    SET data = %s, completed = TRUE, updated_at = %s
                    WHERE step_id = %s;
                """, (json.dumps(step_data), datetime.now(), existing_step[0]))
                conn.commit()
                return
            else:
                # Insert new step data
                cursor.execute("""
                    INSERT INTO step_data (application_id, step_number, data, completed, updated_at)
                    VALUES (%s, %s, %s, TRUE, %s);
                """, (application_id, step_number, json.dumps(step_data), datetime.now()))
                conn.commit()
                return
            
    except Exception as e:
        raise RuntimeError(f"Database query failed: {str(e)}")
    finally:
        if conn:
            conn.close()