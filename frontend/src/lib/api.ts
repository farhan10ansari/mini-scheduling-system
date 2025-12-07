import axios from 'axios';
import { type Employee, type Job, type ScheduleItem } from './types';

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:5000' });

// fetch lists of employees
export const fetchEmployees = () => {
    return API.get<Employee[]>('/employees');
}

// fetch lists of jobs
export const fetchJobs = () => {
    return API.get<Job[]>('/jobs');
}

// fetch all scheduled items
export const fetchSchedule = () => {
    return API.get<ScheduleItem[]>('/schedule');
}

// assign a job to an employee
export const assignJob = (employeeId: string, jobId: string) => {
    return API.post('/assign', { employeeId, jobId });
}

// delete an assignment by its ID
export const deleteAssignment = (id: string) => {
    return API.delete(`/assign/${id}`);
}

