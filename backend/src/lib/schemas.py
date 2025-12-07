from marshmallow import Schema, fields

class EmployeeSchema(Schema):
    id = fields.Str()
    name = fields.Str()
    role = fields.Str()
    availability = fields.Bool()


class JobSchema(Schema):
    id = fields.Str()
    name = fields.Str()
    startTime = fields.Str()
    endTime = fields.Str()

class ScheduleSchema(Schema):
    id = fields.Str()
    employeeId = fields.Str(required=True)
    jobId = fields.Str(required=True)
    employeeName = fields.Str()
    role = fields.Str()
    jobName = fields.Str()
    timeSlot = fields.Str()


class AssignmentArgs(Schema):
    employeeId = fields.Str(required=True)
    jobId = fields.Str(required=True)
