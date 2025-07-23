'use client';
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import apiClient from "@/lib/api-client";
import { UserProfile } from "@/lib/types";

export function ManageRoleButton({ user, onRoleChange }: { user: UserProfile, onRoleChange: () => void }) {
    const { toast } = useToast();

    const handleChangeRole = async (newRole: 'resident' | 'admin' | 'security') => {
        try {
            await apiClient.patch(`/api/profiles/${user.id}`, { role: newRole });
            toast({ title: "Role Updated", description: `${user.fullName}'s role has been changed to ${newRole}.` });
            onRoleChange();
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };
    
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild><Button size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onClick={() => handleChangeRole('admin')}>Make Admin</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleChangeRole('security')}>Make Security</DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleChangeRole('resident')}>Make Resident</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
