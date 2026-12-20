import PageHeader from "../../components/ui/PageHeader";
import DataTable, { type Column } from "../../components/ui/DataTable";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import EmptyState from "../../components/ui/EmptyState";
import { useCustomerNotifications } from "../../features/customerportal/useCustomerPortal";
import type { CustomerNotification } from "../../features/customerportal/useCustomerPortal";

export default function CustomerNotificationsPage() {
  const { items, loading, error, refetch } = useCustomerNotifications();

  const columns: Column<CustomerNotification>[] = [
    {
      key: "title",
      header: "Notification",
      render: (n) => (
        <div>
          <div className="font-medium">{n.title}</div>
          <div className="text-xs text-gray-500">{n.message}</div>
        </div>
      ),
    },
    {
      key: "isRead",
      header: "Status",
      render: (n) => (
        <Badge variant={n.isRead ? "success" : "warning"}>
          {n.isRead ? "Read" : "Unread"}
        </Badge>
      ),
    },
    {
      key: "createdAt",
      header: "Date",
      render: (n) => new Date(n.createdAt).toLocaleString(),
    },
  ];

  return (
    <div className="sp-page">
      <PageHeader
        title="Notifications"
        subtitle="Your order and loyalty updates"
      />
      {!loading && error ? (
        <EmptyState
          title="Could not load notifications"
          description={error}
          action={<Button onClick={refetch}>Retry</Button>}
        />
      ) : (
        <DataTable
          columns={columns}
          data={items}
          rowKey={(n) => n.id}
          loading={loading}
          emptyTitle="No notifications"
          emptyDescription="Updates about your orders and loyalty points appear here."
        />
      )}
    </div>
  );
}
