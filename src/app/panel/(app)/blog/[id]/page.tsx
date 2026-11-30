import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import type { Post } from "@/lib/types";
import { PostForm } from "../PostForm";

export const metadata: Metadata = { title: "Yazıyı düzenle" };

export default async function Page({ params }: PageProps<"/panel/blog/[id]">) {
  const { supabase } = await requireAdmin();
  const { id } = await params;
  const { data } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  return (
    <div className="pn-page">
      <header className="pn-head"><Link className="pn-back" href="/panel/blog">Blog</Link><h1>Düzenle</h1></header>
      <PostForm p={data as Post} />
    </div>
  );
}
