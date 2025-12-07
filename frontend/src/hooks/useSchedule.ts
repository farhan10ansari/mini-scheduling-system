import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { fetchEmployees, fetchJobs, fetchSchedule, assignJob, deleteAssignment } from '../lib/api';
import { type Employee, type Job, type ScheduleItem } from '../lib/types';

export const useSchedule = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [empRes, jobRes, schRes] = await Promise.all([
        fetchEmployees(), fetchJobs(), fetchSchedule()
      ]);
      setEmployees(empRes.data);
      setJobs(jobRes.data);
      setSchedule(schRes.data);
    } catch (err) {
      handleError(err, "Failed to load initial data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const addAssignment = async (empId: string, jobId: string) => {
    setError(null);
    setLoading(true);
    try {
      await assignJob(empId, jobId);
      await loadData(); // Refresh data to get the new ID and updated state
      return true; // Signal success
    } catch (err) {
      handleError(err, "Failed to assign job");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const removeAssignment = async (id: string) => {
    try {
      await deleteAssignment(id);
      setSchedule(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      handleError(err, "Failed to delete assignment");
    }
  };

  // Centralized Error Handling with proper Types
  const handleError = (err: unknown, defaultMsg: string) => {
    console.error(err);
    if (axios.isAxiosError(err)) {
      const apiMessage = err.response?.data?.message;
      setError(apiMessage || defaultMsg);
    } else if (err instanceof Error) {
      setError(err.message);
    } else {
      setError(defaultMsg);
    }
  };

  return {
    employees,
    jobs,
    schedule,
    loading,
    error,
    addAssignment,
    removeAssignment
  };
};
