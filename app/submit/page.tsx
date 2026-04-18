import SectionHeader from "@/components/common/section-header";
import ProductSubmitForm from "@/components/products/product-submit-form";
import { SparkleIcon } from "lucide-react";


export default function SubmitPage() {
  return (
    <section className="py-20">
      <div className="wrapper">
        <div className="mb-2">
          <SectionHeader
            title="Submit Your Product"
            icon={SparkleIcon}
            description="Share your creation with the community. Your submission will be received before going live."
            />
        </div>
        <div className="max-w-2xl mx-auto">
          <ProductSubmitForm />
        </div>
      </div>
    </section>
  );
}