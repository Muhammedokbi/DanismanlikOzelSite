import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { PostForm } from "../PostForm";

export const metadata: Metadata = { title: "Yeni yazı" };

export default async function Page() {
  await requireAdmin();
  return (
    <div className="pn-page">
      <header className="pn-head"><Link className="pn-back" href="/panel/blog">Blog</Link><h1>Yeni yazı</h1></header>
      <PostForm />
    </div>
  );
}
