import { useParams } from "react-router-dom";
import Layout from "../../layout/Layout/Layout";
import { ApplicationDetail } from "@/modules//ApplicationDetail";

const ApplicationDetailPage = () => {
  const { applicationId = "invalid" } = useParams();

  return (
    <Layout>
      <ApplicationDetail applicationId={applicationId} />
    </Layout>
  );
};

export default ApplicationDetailPage;
