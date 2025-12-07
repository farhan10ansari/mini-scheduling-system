import { useState, useMemo } from 'react';
import { type Employee, type Job } from '../lib/types';
import { EMPLOYEE_ROLES, AVAILABILITY_STATUSES } from '../lib/constants';

interface Props {
  employees: Employee[];
  jobs: Job[];
  onAssign: (empId: string, jobId: string) => Promise<boolean>;
  loading: boolean;
}

export const AssignmentForm = ({ employees, jobs, onAssign, loading }: Props) => {
  const [selectedEmp, setSelectedEmp] = useState<string>("");
  const [selectedJob, setSelectedJob] = useState<string>("");

  // Filter State
  const [roleFilter, setRoleFilter] = useState("All");
  const [availFilter, setAvailFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // Filtering Logic
  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesRole = roleFilter === "All" || emp.role === roleFilter;
      const matchesAvail = availFilter === "All"
        ? true
        : availFilter === "Available" ? emp.availability : !emp.availability;
      
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesRole && matchesAvail && matchesSearch;
    });
  }, [employees, roleFilter, availFilter, searchTerm]);

  const handleSubmit = async () => {
    if (!selectedEmp || !selectedJob) return;
    const success = await onAssign(selectedEmp, selectedJob);
    if (success) {
      setSelectedEmp("");
      setSelectedJob("");
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow space-y-6 border border-gray-200">
      <h2 className="text-xl font-semibold text-gray-800">New Assignment</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* -- Employee Section -- */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">1. Select Employee</label>

          {/* Filter Controls */}
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text" 
              placeholder="Search..."
              className="flex-1 border border-gray-300 p-2 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)}
            />
            
            <select 
              className="border border-gray-300 p-2 rounded text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              value={roleFilter} 
              onChange={e => setRoleFilter(e.target.value)}
            >
              {EMPLOYEE_ROLES.map(role => (
                <option key={role} value={role}>{role === "All" ? "All Roles" : role}</option>
              ))}
            </select>

            <select 
              className="border border-gray-300 p-2 rounded text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              value={availFilter} 
              onChange={e => setAvailFilter(e.target.value)}
            >
              {AVAILABILITY_STATUSES.map(status => (
                <option key={status.value} value={status.value}>{status.label}</option>
              ))}
            </select>
          </div>

          {/* Main Employee Dropdown */}
          <select
            className="w-full border border-gray-300 p-2.5 rounded-md focus:ring-2 focus:ring-blue-500 bg-white cursor-pointer"
            value={selectedEmp} 
            onChange={e => setSelectedEmp(e.target.value)}
          >
            <option value="">-- Choose Employee --</option>
            {filteredEmployees.map(emp => (
              <option
                key={emp.id}
                value={emp.id}
                // disabled={!emp.availability} 
                className={!emp.availability ? "text-gray-400 bg-gray-50" : ""}
              >
                {emp.name} ({emp.role}) {!emp.availability ? "- Unavailable" : ""}
              </option>
            ))}
          </select>
          
          <p className="text-xs text-gray-500">
            Showing {filteredEmployees.length} employee{filteredEmployees.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* -- Job Section -- */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-700">2. Select Job</label>
          <select
            className="w-full border border-gray-300 p-2.5 rounded-md focus:ring-2 focus:ring-blue-500 bg-white cursor-pointer"
            value={selectedJob} 
            onChange={e => setSelectedJob(e.target.value)}
          >
            <option value="">-- Choose Job --</option>
            {jobs.map(job => (
              <option key={job.id} value={job.id}>
                {job.name} ({job.startTime} - {job.endTime})
              </option>
            ))}
          </select>

          <div className="pt-5">
            <button
              onClick={handleSubmit}
              disabled={!selectedEmp || !selectedJob || loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors shadow-sm font-medium cursor-pointer"
            >
              {loading ? 'Assigning...' : 'Assign Employee'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
