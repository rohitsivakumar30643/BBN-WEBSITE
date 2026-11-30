import Card from "../../components/common/Card";
import Badge from "../../components/common/Badge";

function StudentDashboard() {
  return (
    <div>
      <div className="page-header">
        <div>
          <p className="page-eyebrow">STUDENT DASHBOARD</p>

          <h1>Welcome to BBN</h1>

          <p className="page-description">
            Manage your events, registrations and club activities.
          </p>
        </div>
      </div>

      <div className="dashboard-grid">
        <Card>
          <p className="stat-label">Upcoming Events</p>
          <h2 className="stat-value">04</h2>
          <Badge variant="info">This Month</Badge>
        </Card>

        <Card>
          <p className="stat-label">Registrations</p>
          <h2 className="stat-value">08</h2>
          <Badge variant="success">Active</Badge>
        </Card>

        <Card>
          <p className="stat-label">Issues</p>
          <h2 className="stat-value">01</h2>
          <Badge variant="warning">Under Review</Badge>
        </Card>
      </div>
    </div>
  );
}

export default StudentDashboard;