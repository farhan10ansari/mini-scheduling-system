import { useSchedule } from './hooks/useSchedule';
import { AssignmentForm } from './components/AssignmentForm';
import { ScheduleTable } from './components/ScheduleTable';

function App() {
  const { 
    employees, 
    jobs, 
    schedule, 
    loading, 
    error, 
    addAssignment, 
    removeAssignment 
  } = useSchedule();

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <header>
          <h1 className="text-3xl font-bold text-gray-900">Shift Scheduler</h1>
          <p className="text-gray-500">Manage employee assignments efficiently</p>
        </header>

        {/* Error Notification */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700 rounded shadow-sm">
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        )}

        {/* Form Component */}
        <AssignmentForm 
          employees={employees}
          jobs={jobs}
          onAssign={addAssignment}
          loading={loading}
        />

        {/* Schedule Display Component */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Current Schedule</h2>
          <ScheduleTable 
            schedule={schedule} 
            onDelete={removeAssignment} 
          />
        </div>

      </div>
    </div>
  );
}

export default App;