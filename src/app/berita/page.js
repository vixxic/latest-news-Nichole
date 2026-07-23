"use client";

import "antd/dist/reset.css";
import { Typography, Button } from "antd";
import Link from "next/link";
const { Title, Paragraph } = Typography;
export default function Berita() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minHeight: "100vh",
        maxWidth: "60vw",
        margin: "0 auto",
      }}
    >
      <Typography>
        <Title>Latest News</Title>
        <Paragraph>
          Tristan Copeland grew up in Shrewsbury being babysat by his older
          cousin, Gary Matthews. Matthews introduced Copeland, then aged 10, to
          the film Alien, as well as the band Talking Heads, which Copeland
          jokes he was too young for. They were both artistic, and began moving
          in the same social circles as they became older.
        </Paragraph>
        <Paragraph>
          However, as the years went by, Matthews was drawn into false
          conspiracy theories about Covid-19 online, and in 2021 age 46, he died
          after contracting the virus.
        </Paragraph>
      </Typography>
      <hr />

      <div style={{ display: "flex", gap: "1vw" }}>
        <Button type="primary">Read More</Button>

        <Link href="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}
