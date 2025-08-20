import DashboardLayout from "../../Layout";
import EditDashboardPage from "@/components/templates/EditDashboardPage";
function EditPage({ params }) {
  return (
    <DashboardLayout>
      <EditDashboardPage params={params} />
    </DashboardLayout>
  );
}

export default EditPage;
