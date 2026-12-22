import { useSelector } from "react-redux";

function ElectromartDashboard({ devices = [], deviceLabel = "devices" }) {
  const currentUser = useSelector((state) => state.user.currentUser);
  const isAdmin = currentUser?.role === "admin";
  const visibleDevices = isAdmin
    ? devices
    : devices.filter(
        (device) => device.sellerEmail === currentUser?.email,
      );

  return (
    <main className="admin-page" style={{ padding: "2rem" }}>
      <section style={{ maxWidth: "960px", margin: "0 auto" }}>
        <p className="section-eyebrow">Role-specific dashboard</p>
        <h1>{isAdmin ? "Admin dashboard" : "Seller dashboard"}</h1>
        <p>
          {isAdmin
            ? `You can see all ${deviceLabel}.`
            : `You can see only ${deviceLabel} added by your account.`}
        </p>
        <div className="admin-table-panel" style={{ padding: "1.25rem" }}>
          <strong style={{ fontSize: "2rem" }}>{visibleDevices.length}</strong>
          <div>{deviceLabel} visible to this account</div>
        </div>
      </section>
    </main>
  );
}

export default ElectromartDashboard;
