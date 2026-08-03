import React from "react";
import Head from "next/head";
import Menubar from "./menubar";


interface HeaderProps {
  className?: string; // Accept a className prop for dynamic styling
}

function Header({ className }: HeaderProps) {

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <header className={className || ""}>
        <Menubar  />
      </header>
    </>
  );
}

export default Header;
