"use client";

import "antd/dist/reset.css";
import { Button, Typography } from "antd";

import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Typography.Title>Read Latest News</Typography.Title>
      <hr />
      <Link href="/berita">
        <Button type="primary">Latest News</Button>
      </Link>
    </div>
  );
}
