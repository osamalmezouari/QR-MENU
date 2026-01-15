import { notFound } from "next/navigation";
import React from "react";
import { RestaurantProfileView } from "~/components/RestaurantProfileView";
import { Navbar } from "~/components/Navbar/Navbar";
import { Footer } from "~/pageComponents/LandingPage/molecules/Footer";
import { api } from "~/trpc/server";

export const MenuPage = async ({
  params: { slug },
}: {
  params: { slug: string };
}) => {
  const data = await api.menus.getPublicMenuBySlug
    .query({ slug })
    .catch(() => notFound());

  if (!data.isPublished) {
    notFound();
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen w-full pt-20">
        <RestaurantProfileView menu={data} />
      </main>
      <Footer />
    </>
  );
};
