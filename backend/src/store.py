import json
import os
from datetime import datetime

DATA_DIR = os.path.join(os.path.dirname(__file__), 'data')

def load_json(filename):
    with open(os.path.join(DATA_DIR, filename), 'r') as f:
        return json.load(f)

def save_json(filename, data):
    with open(os.path.join(DATA_DIR, filename), 'w') as f:
        json.dump(data, f, indent=2)

def check_overlap(start1, end1, start2, end2):
    """Returns True if time ranges overlap"""
    fmt = "%H:%M"
    s1 = datetime.strptime(start1, fmt)
    e1 = datetime.strptime(end1, fmt)
    s2 = datetime.strptime(start2, fmt)
    e2 = datetime.strptime(end2, fmt)
    return max(s1, s2) < min(e1, e2)

def validate_assignment(employee_id, job_id):
    # Load data & create lookup maps
    employees_map = {e['id']: e for e in load_json('employees.json')}
    jobs_map = {j['id']: j for j in load_json('jobs.json')}
    schedule = load_json('schedule.json')

    # Validate existence using direct dictionary lookup
    emp = employees_map.get(employee_id)
    job = jobs_map.get(job_id)

    if not emp: return (False, "Employee not found")
    if not job: return (False, "Job not found")
    
    # Check basic availability
    if not emp.get('availability'):
        return (False, "Employee is not available")

    # Check for overlapping assignments
    for assign in schedule:
        # Skip assignments for other people
        if assign['employeeId'] != employee_id:
            continue
            
        # Get details of the *existing* assignment directly
        existing_job = jobs_map.get(assign['jobId'])
        
        # Check overlap
        if existing_job:
            if check_overlap(job['startTime'], job['endTime'], existing_job['startTime'], existing_job['endTime']):
                return (False, f"Time overlap with existing assignment: {existing_job['name']}")

    return (True, None)