export interface Employee {
  id: string;
  name: string;
  role: string;
  availability: boolean;
}

export interface Job {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
}

export interface ScheduleItem {
  id: string;
  employeeId: string;
  jobId: string;
  employeeName: string;
  role: string;
  jobName: string;
  timeSlot: string;
}
