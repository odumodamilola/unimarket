import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
  title: "Fuo Market - Admin",
  description: "Fuo Market - Admin",
};

export default function RootAdminLayout({ children }) {
  return (
    <>
      <AdminLayout>{children}</AdminLayout>
    </>
  );
}
