import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
  title: "Fuo Market - Store Dashboard",
  description: "Fuo Market - Store Dashboard",
};

export default function RootAdminLayout({ children }) {
  return (
    <>
      <StoreLayout>{children}</StoreLayout>
    </>
  );
}
