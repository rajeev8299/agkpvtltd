import { revalidatePath } from "next/cache";

export function revalidateProjectCatalog(slug?: string) {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/projects/ongoing");
  revalidatePath("/projects/upcoming");
  revalidatePath("/projects/completed");
  revalidatePath("/projects/residential");
  revalidatePath("/projects/commercial");
  revalidatePath("/portfolio");
  revalidatePath("/sitemap.xml");
  if (slug) {
    revalidatePath(`/projects/${slug}`);
  }
}
