import { useState } from 'react';
import { type ScheduleItem } from '../lib/types';
import { ConfirmationDialog } from './ConfirmationDialog'; // Make sure this is imported

interface Props {
  schedule: ScheduleItem[];
  onDelete: (id: string) => void;
}

export const ScheduleTable = ({ schedule, onDelete }: Props) => {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleDeleteClick = (id: string) => {
    setSelectedId(id);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirm = () => {
    if (selectedId) {
      onDelete(selectedId); // Call the prop function
    }
    setIsDeleteDialogOpen(false);
    setSelectedId(null);
  };

  const handleCancel = () => {
    setIsDeleteDialogOpen(false);
    setSelectedId(null);
  };

  return (
    <>
      <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Job</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time Slot</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {schedule.map((item) => (
              <tr key={item.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.employeeName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.role}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.jobName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.timeSlot}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={() => handleDeleteClick(item.id)}
                    className="text-red-600 hover:text-red-900 cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {schedule.length === 0 && (
              <tr><td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">No active assignments</td></tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Render Dialog here */}
      <ConfirmationDialog
        isOpen={isDeleteDialogOpen}
        title="Delete Assignment"
        message="Are you sure you want to delete this assignment? This action cannot be undone."
        onConfirm={handleConfirm}
        onCancel={handleCancel}
      />
    </>
  );
};
