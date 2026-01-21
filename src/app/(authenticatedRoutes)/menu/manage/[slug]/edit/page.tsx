import { redirect } from "next/navigation";

export default function EditPage({ params }: { params: { slug: string } }) {
  redirect(`/menu/manage/${params.slug}/restaurant?tab=settings`);
}
