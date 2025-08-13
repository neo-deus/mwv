import TaskList from "../tasklist/TaskList";
import { Button } from "../ui/button";
import { Share, Plus } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="min-h-screen w-full flex flex-col bg-[#E5EBF7]">
      <div className="w-full bg-white border-b border-red-800 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">
            MWV Todo Dashboard
          </h1>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <Share className="w-4 h-4" />
              Share
            </Button>
            <Button
              size="sm"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="w-4 h-4" />
              Create
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 py-8 ">
        <TaskList />
      </div>
      
    </div>
  );
};

export default Dashboard;
