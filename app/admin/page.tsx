/* import AdminContent from "@/components/admin/admin-content";
import { Suspense } from "react";

export default async function AdminPage() {
  return (
    <div className="py-20">
      <div className="wrapper">
        <Suspense fallback={<div>Cargando...</div>}>
          <AdminContent />
        </Suspense>
      </div>
    </div>
  );
}*/

import StatsCard from "@/components/admin/stats-card";
import SectionHeader from "@/components/common/section-header";
import { getAllProducts } from "@/lib/products/product-select";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { InboxIcon, ShieldIcon } from "lucide-react";
import { redirect } from "next/navigation";
import AdminProductList from "@/components/admin/admin-product-list";
import EmptyState from "@/components/common/empty-state";

export default async function AdminContent() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const response = await clerkClient();
  const user = await response.users.getUser(userId!);

  //console.log(user);

  const metadata = user.publicMetadata;
  const isAdmin = metadata?.isAdmin ?? false;

  if (!isAdmin) {
    redirect("/");
  }

  const allProducts = await getAllProducts();
  const approvedProducts = allProducts.filter(
    (product) => product.status === "approved",
  );
  const pendingProducts = allProducts.filter(
    (product) => product.status === "pending",
  );
  const rejectedProducts = allProducts.filter(
    (product) => product.status === "rejected",
  );

  return (
    <div className="py-20">
      <div className="wrapper">
        <div className="mb-12">
          <SectionHeader
            title="Product Admin"
            icon={ShieldIcon}
            description="Review and manage submitted products"
          />
        </div>
        <StatsCard
          approved={approvedProducts.length}
          pending={pendingProducts.length}
          rejected={rejectedProducts.length}
          all={allProducts.length}
        />
        <section className="my-12">
          <div className="section-header-with-count">
            <h2 className="text-2xl font-bold">
              Pending Products ({pendingProducts.length})
            </h2>
          </div>
          <div className="space-y-4">
            {pendingProducts.length === 0 && (
              <EmptyState
                message="No pending products to review"
                icon={InboxIcon}
              />
            )}
          </div>
          <AdminProductList products={pendingProducts} />
        </section>

        <section className="my-12">
          <div className="section-header-with-count">
            <h2 className="text-2xl font-bold">
              All Products ({allProducts.length})
            </h2>
          </div>
          <AdminProductList products={allProducts} />
        </section>
      </div>
    </div>
  );
}
