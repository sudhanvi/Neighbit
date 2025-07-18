import { ComplaintForm } from "@/components/complaints/complaint-form";
import { ComplaintsTable } from "@/components/complaints/complaints-table";

export default function ComplaintsPage() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
                <ComplaintForm />
            </div>
            <div className="lg:col-span-2">
                <ComplaintsTable />
            </div>
        </div>
    );
}
