import { WelcomeCard } from '@/components/dashboard/welcome-card';
import { QuickActionsCard } from '@/components/dashboard/quick-actions-card';
import { RecentComplaintsCard } from '@/components/dashboard/recent-complaints-card';
import { NoticesCard } from '@/components/dashboard/notices-card';

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-6">
            <WelcomeCard />
            <QuickActionsCard />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RecentComplaintsCard />
                <NoticesCard />
            </div>
        </div>
    );
}
