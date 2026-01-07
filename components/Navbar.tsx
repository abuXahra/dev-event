import Image from "next/image";
import Link from "next/link";
import React from "react";

function Navbar() {
  return (
    <header>
      <nav>
        <Link href={"/"}>
          <Image src={"/icons/logo.png"} alt="logo" height={24} width={24} />

          <p>DevEvent</p>
        </Link>

        <ul>
          <Link href={"/"}>Home</Link>
          <Link href={"Events"}>Events</Link>
          <Link href={""}>Create Event</Link>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
