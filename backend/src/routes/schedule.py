import uuid
from flask.views import MethodView
from flask_smorest import Blueprint, abort
from lib.schemas import ScheduleSchema, AssignmentArgs
from store import load_json, save_json, validate_assignment

# Blueprint for operational logic
schedule_bp = Blueprint("schedule", __name__, description="Scheduling operations")

@schedule_bp.route("/schedule")
class ScheduleList(MethodView):
    @schedule_bp.response(200, ScheduleSchema(many=True))
    def get(self):
        """Get current schedule with details"""
        schedule = load_json('schedule.json')
        employees = load_json('employees.json')
        jobs = load_json('jobs.json')
        
        # Join data manually since we don't have a DB with foreign keys
        # lookup maps
        employees_map = {e['id']: e for e in employees}
        jobs_map = {j['id']: j for j in jobs}
        
        result = []
        for s in schedule:
            # retrieve data directly from lookup maps
            emp = employees_map.get(s['employeeId'], {})
            job = jobs_map.get(s['jobId'], {})

            result.append({
                **s,
                "employeeName": emp.get("name", "Unknown"),
                "role": emp.get("role", "Unknown"),
                "jobName": job.get("name", "Unknown"),
                "timeSlot": f"{job.get('startTime')} - {job.get('endTime')}"
            })
        return result


@schedule_bp.route("/assign")
class AssignEmployee(MethodView):
    @schedule_bp.arguments(AssignmentArgs)
    @schedule_bp.response(201, ScheduleSchema)
    def post(self, args):
        """Assign an employee to a job"""
        # Business Logic Validation
        is_valid, error_msg = validate_assignment(args['employeeId'], args['jobId'])
        if not is_valid:
            abort(400, message=error_msg)

        schedule = load_json('schedule.json')
        
        # Create Assignment
        new_assignment = {
            "id": str(uuid.uuid4()),  # Using String UUID for safety
            "employeeId": args['employeeId'],
            "jobId": args['jobId']
        }
        
        schedule.append(new_assignment)
        save_json('schedule.json', schedule)
        return new_assignment

@schedule_bp.route("/assign/<string:id>")
class UnassignEmployee(MethodView):
    def delete(self, id):
        """Remove an assignment by ID"""
        schedule = load_json('schedule.json')
        
        # Filter out the assignment
        new_schedule = [s for s in schedule if s['id'] != id]
        
        if len(new_schedule) == len(schedule):
             abort(404, message="Assignment ID not found")

        save_json('schedule.json', new_schedule)
        return {"message": "Deleted successfully"}, 200
