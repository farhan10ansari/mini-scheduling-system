from flask.views import MethodView
from flask_smorest import Blueprint
from lib.schemas import EmployeeSchema, JobSchema
from store import load_json

# Blueprint for static reference data
reference_bp = Blueprint("reference", __name__, description="Static data retrieval")

@reference_bp.route("/employees")
class EmployeeList(MethodView):
    @reference_bp.response(200, EmployeeSchema(many=True))
    def get(self):
        """Get list of all employees"""
        return load_json('employees.json')

@reference_bp.route("/jobs")
class JobList(MethodView):
    @reference_bp.response(200, JobSchema(many=True))
    def get(self):
        """Get list of all available jobs"""
        return load_json('jobs.json')
