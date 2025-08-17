import { Button } from "@/components/ui/button";
import { Upload, Video, History, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const sidebarItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Upload Video",
    href: "/upload",
    icon: Upload,
  },
  {
    title: "Record Video",
    href: "/record",
    icon: Video,
  },
  
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-card border-r min-h-screen p-4">
      <div className="space-y-2">
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Button
              key={`sidebar-${item.href}`}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start",
                isActive && "bg-primary text-primary-foreground"
              )}
              asChild
            >
              <Link to={item.href}>
                <item.icon className="mr-2 h-4 w-4" />
                {item.title}
              </Link>
            </Button>
          );
        })}
      </div>
    </div>
  );
}